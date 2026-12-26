---
name: ui-check
description: Verify a UI change in oaksoeaung before calling it done. Runs the linters, then screenshots each changed route in Chrome at 320, 840, and 1200px in light and dark, runs axe, checks for sideways page scroll, and lists the tab order. Use after any change to a template, a stylesheet, or the theme, when adding a page or component, and whenever the user asks to check, verify, or review how a screen looks or behaves.
---

# UI check

A UI change is not done until it has been looked at. This skill is the look: a mechanical pass that a script runs, then a judgment pass that you do on the screenshots and in Chrome.

The rules being checked live in `docs/design-system/`. This file only says how to check them. Do not restate or change a rule here.

## 1. Lint and build

```
npm run lint
npx ng build --configuration development
```

Lint runs ESLint on `src/**/*.ts` and `src/**/*.html`, then Stylelint on `src/**/*.{css,scss}`. The build type-checks the templates and compiles the Sass, which lint does not: a template that reads a missing property or a stylesheet that does not compile fails only here. Both must pass before anything is looked at, because a failed build leaves the dev server showing the old page.

- Fix the code. Each message names the rule and the file in `docs/design-system/` behind it.
- Do not add a disable comment. The project has no comments.
- When a rule is wrong for one file, add a file-scoped override in `eslint.config.js` or `stylelint.config.mjs` and record it in `docs/design-system/implementation-guidelines.md`, section 12. Tell the user you did.

## 2. Start the app

The script needs the dev server. Use the one already running on `http://localhost:4200`, or start it with the `angular-cli` MCP server (`devserver_start` with port 4200, then `devserver_wait_for_build`). After every edit, call `devserver_wait_for_build` before checking again.

## 3. Run the script

Pass the route of the page being worked on, without the leading slash. Check that page only. When a change to the shell, the theme, or a shared component could affect other pages, do not run them all: name them in the report as not checked, and run them only if the user asks.

```
node .claude/skills/ui-check/scripts/ui-check.mjs components/data-table
node .claude/skills/ui-check/scripts/ui-check.mjs components/data-table --full
```

| Flag | Effect |
| --- | --- |
| none | 320, 840, and 1200px, each in light and dark |
| `--full` | All five window classes (320, 600, 840, 1200, 1600px) in light and dark, plus `prefers-contrast: more` and forced colors at the widest. Use it for a new page, a new component, and any change to the shell or the theme. |
| `--widths 320,600` | Those widths only |
| `--base <url>` | Another address than `http://localhost:4200` |

It drives the installed Chrome headless, and for each route and pass it:

- saves a full-page screenshot to `tmp/ui-check/<route>--<width>-<scheme>.png` (the folder is ignored by git),
- fails if the page scrolls sideways, and names the elements past the edge,
- notes regions that scroll sideways inside themselves, which is allowed for a table and wrong for almost anything else,
- runs axe with the WCAG 2.0, 2.1, and 2.2 A and AA rules and the best-practice rules,
- collects console errors,
- lists the tab order at the widest width, and flags a stop with no name or no size.

Exit code 0 is a pass, 1 is a failure, 2 means it could not run. Fix every failure and run it again. Do not report a failing run as done, and do not hide a failure by clipping or removing what it found.

## 4. Look at the screenshots

Open the images with the Read tool. Always open 320 light, 320 dark, and the widest light. Open the others when the layout changes between them.

The script cannot see any of this. Look for it:

- **Compact first.** At 320px nothing is cut off, overlapped, or squeezed until it wraps badly: a code or a number broken across lines, a label reduced to one letter, a control pushed under another.
- **Alignment.** Things that belong together share an edge. Numbers line up with their headings. Icons sit on the text's center line.
- **Spacing.** The space around a group is larger than the space inside it. No two neighbors touch. No gap that looks accidental.
- **Hierarchy.** One thing reads first. There is one primary action. Headings step down in clear levels.
- **Wide windows.** Content does not just stretch at 1200 and 1600px. Lines stay readable, and fields and buttons keep a sensible width.
- **Dark.** Every surface, border, and badge is still distinguishable, and nothing glows or disappears.
- **Content.** The screen was seen with realistic data: a long name, a large number, no rows, many rows.

## 5. Use it in Chrome

Screenshots show a resting page. States need a hand on the controls. Open the route in Chrome with the Claude in Chrome extension. Never use the IDE browser. If the extension is not connected, say this pass was not done and ask the user to reconnect it.

- Complete the screen's task with the keyboard alone. Tab forward and back, and operate every control.
- Every stop shows a focus indicator. Focus is never hidden behind a bar or an overlay.
- A menu, select, or dialog takes focus when it opens, closes with Escape, and returns focus to what opened it.
- Hover, pressed, selected, disabled, and error states exist and look deliberate.
- Empty, loading, and error states: trigger each one that the screen has.

## 6. Run the checklist

Run the sections of `docs/design-system/design-review-checklist.md` that the change touches, and always sections 1 and 2. For a small change, its quick version is the minimum.

## 7. Report

Tell the user, in plain words:

- what you checked and the result, as a short table of routes, widths, and schemes,
- what you found and fixed,
- what you found and left, with the reason, when the fix is a design decision that is theirs,
- what you did not check. Name it. A check that was skipped is never implied to have passed.
