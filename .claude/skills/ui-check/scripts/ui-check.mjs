import { mkdir, readdir, rm } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { parseArgs } from 'node:util';
import { AxeBuilder } from '@axe-core/playwright';
import { chromium } from 'playwright-core';

const QUICK_WIDTHS = [320, 840, 1200];
const FULL_WIDTHS = [320, 600, 840, 1200, 1600];
const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const VIEWPORT_HEIGHT = 800;
const MAX_TAB_STOPS = 60;

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    base: { type: 'string', default: 'http://localhost:4200' },
    out: { type: 'string', default: 'tmp/ui-check' },
    widths: { type: 'string' },
    full: { type: 'boolean', default: false },
  },
});

if (positionals.length === 0) {
  console.error(
    'Usage: node ui-check.mjs <route> [<route> ...] [--full] [--widths 320,840] [--base <url>] [--out <dir>]',
  );
  process.exit(2);
}

const mangled = positionals.find((route) => /^[a-z]:[\\/]/i.test(route));
if (mangled) {
  console.error(
    `"${mangled}" is a file path, not a route. The shell rewrote the leading slash. Pass the route without it: components/button`,
  );
  process.exit(2);
}

const routes = positionals.map((route) => `/${route.replace(/^\/+/, '')}`);

const widths = values.widths
  ? values.widths.split(',').map(Number)
  : values.full
    ? FULL_WIDTHS
    : QUICK_WIDTHS;

const passes = [];
for (const scheme of ['light', 'dark']) {
  for (const width of widths) {
    passes.push({ label: `${width} ${scheme}`, width, context: { colorScheme: scheme } });
  }
}
if (values.full) {
  const width = Math.max(...widths);
  passes.push({ label: `${width} more-contrast`, width, context: { contrast: 'more' } });
  passes.push({ label: `${width} forced-colors`, width, context: { forcedColors: 'active' } });
}

try {
  await fetch(values.base);
} catch {
  console.error(`The app is not reachable at ${values.base}. Start the dev server first.`);
  process.exit(2);
}

let browser;
try {
  browser = await chromium.launch({ channel: 'chrome', headless: true });
} catch (error) {
  console.error(`Could not start Chrome: ${error.message.split('\n')[0]}`);
  process.exit(2);
}

await mkdir(values.out, { recursive: true });

function slug(route) {
  return route.replace(/^\/+|\/+$/g, '').replace(/[^a-z0-9]+/gi, '-') || 'root';
}

async function clearShots(prefix) {
  for (const file of await readdir(values.out)) {
    if (file.startsWith(`${prefix}--`)) {
      await rm(join(values.out, file));
    }
  }
}

async function settle(page) {
  await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => undefined);
  await page.evaluate(() => document.fonts.ready);
}

function findSidewaysScroll() {
  const describe = (element) => {
    const id = element.id ? `#${element.id}` : '';
    const classes = [...element.classList]
      .slice(0, 3)
      .map((name) => `.${name}`)
      .join('');
    return `${element.tagName.toLowerCase()}${id}${classes}`;
  };
  const root = document.documentElement;
  const page = root.scrollWidth > root.clientWidth + 1;
  const regions = [];
  for (const element of document.body.querySelectorAll('*')) {
    if (element.scrollWidth <= element.clientWidth + 1) {
      continue;
    }
    const overflow = getComputedStyle(element).overflowX;
    if (overflow === 'auto' || overflow === 'scroll') {
      regions.push(describe(element));
    }
  }
  const beyond = [];
  if (page) {
    for (const element of document.body.querySelectorAll('*')) {
      if (element.getBoundingClientRect().right > root.clientWidth + 1 && beyond.length < 5) {
        beyond.push(describe(element));
      }
    }
  }
  return { page, regions, beyond };
}

function describeFocus() {
  const element = document.activeElement;
  if (!element || element === document.body) {
    return null;
  }
  const visibleText = (node) => {
    const copy = node.cloneNode(true);
    for (const hidden of copy.querySelectorAll('[aria-hidden="true"]')) {
      hidden.remove();
    }
    return copy.textContent;
  };
  const labelledBy = element.getAttribute('aria-labelledby');
  const labelText = labelledBy
    ? labelledBy
        .split(/\s+/)
        .map((id) => document.getElementById(id)?.textContent ?? '')
        .join(' ')
    : '';
  const name =
    element.getAttribute('aria-label') ||
    labelText ||
    element.labels?.[0]?.textContent ||
    visibleText(element) ||
    element.getAttribute('placeholder') ||
    '';
  const rect = element.getBoundingClientRect();
  return {
    role: element.getAttribute('role') || element.tagName.toLowerCase(),
    name: name.replace(/\s+/g, ' ').trim().slice(0, 40),
    key: `${element.tagName}|${Math.round(rect.x)}|${Math.round(rect.y)}|${name.trim().slice(0, 40)}`,
    visible: rect.width > 0 && rect.height > 0,
  };
}

async function tabOrder(page) {
  const stops = [];
  for (let index = 0; index < MAX_TAB_STOPS; index++) {
    await page.keyboard.press('Tab');
    const stop = await page.evaluate(describeFocus);
    if (!stop || stop.key === stops[0]?.key) {
      break;
    }
    stops.push(stop);
  }
  return stops;
}

let problems = 0;

for (const route of routes) {
  const prefix = slug(route);
  await clearShots(prefix);
  const violations = new Map();
  const consoleErrors = new Set();
  let stops = [];

  console.log(`\n${route}`);

  for (const pass of passes) {
    const context = await browser.newContext({
      viewport: { width: pass.width, height: VIEWPORT_HEIGHT },
      ...pass.context,
    });
    const page = await context.newPage();
    page.on('console', (message) => {
      if (message.type() === 'error') {
        consoleErrors.add(message.text().split('\n')[0]);
      }
    });
    page.on('pageerror', (error) => consoleErrors.add(error.message.split('\n')[0]));

    await page.goto(new URL(route, values.base).href, { waitUntil: 'load' });
    await settle(page);

    const scroll = await page.evaluate(findSidewaysScroll);
    const axe = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
    const found = axe.violations.filter((violation) => !violation.tags.includes('experimental'));
    for (const violation of found) {
      const entry = violations.get(violation.id) ?? {
        impact: violation.impact,
        help: violation.help,
        passes: [],
        targets: new Set(),
      };
      entry.passes.push(pass.label);
      for (const node of violation.nodes) {
        entry.targets.add(node.target.join(' '));
      }
      violations.set(violation.id, entry);
    }

    const file = join(values.out, `${prefix}--${pass.label.replace(' ', '-')}.png`);
    await page.screenshot({ path: file, fullPage: true, animations: 'disabled' });

    const notes = [];
    if (scroll.page) {
      problems++;
      notes.push(`PAGE SCROLLS SIDEWAYS (past the edge: ${scroll.beyond.join(', ')})`);
    }
    if (scroll.regions.length > 0) {
      notes.push(`scrolls inside itself: ${scroll.regions.join(', ')}`);
    }
    if (found.length > 0) {
      notes.push(`axe: ${found.length}`);
    }
    console.log(
      `  ${pass.label.padEnd(20)} ${relative('.', file)}${notes.length ? `  ${notes.join(' | ')}` : ''}`,
    );

    if (
      pass === passes.at(-1) ||
      (pass.width === Math.max(...widths) && pass.label.endsWith('light'))
    ) {
      if (stops.length === 0) {
        stops = await tabOrder(page);
      }
    }
    await context.close();
  }

  if (violations.size > 0) {
    console.log('  axe violations:');
    for (const [id, entry] of violations) {
      problems++;
      console.log(`    ${id} (${entry.impact}): ${entry.help}`);
      console.log(`      in: ${entry.passes.join(', ')}`);
      for (const target of [...entry.targets].slice(0, 5)) {
        console.log(`      at: ${target}`);
      }
      if (entry.targets.size > 5) {
        console.log(`      and ${entry.targets.size - 5} more`);
      }
    }
  } else {
    console.log('  axe: no violations');
  }

  if (consoleErrors.size > 0) {
    console.log('  console errors:');
    for (const message of consoleErrors) {
      problems++;
      console.log(`    ${message}`);
    }
  }

  console.log(
    `  tab order at ${Math.max(...widths)}px (${stops.length} stops${stops.length === MAX_TAB_STOPS ? ', cut off' : ''}):`,
  );
  stops.forEach((stop, index) => {
    const flags = [stop.name ? '' : 'NO NAME', stop.visible ? '' : 'NOT VISIBLE'].filter(Boolean);
    if (flags.length > 0) {
      problems++;
    }
    console.log(
      `    ${String(index + 1).padStart(2)}. ${stop.role} "${stop.name}"${flags.length ? `  ${flags.join(', ')}` : ''}`,
    );
  });
}

await browser.close();

console.log(
  problems === 0 ? '\nPASS: no mechanical problems found.' : `\nFAIL: ${problems} problem(s).`,
);
process.exit(problems === 0 ? 0 : 1);
