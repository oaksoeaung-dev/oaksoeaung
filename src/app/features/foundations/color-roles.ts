import { ColorGroup, ColorRole, ColorSwatchSpec, StateLayer } from './models/color-role.model';

function mat(name: string): ColorRole {
  return { name, token: `--mat-sys-${name}` };
}

function oem(name: string): ColorRole {
  return { name, token: `--oem-sys-${name}` };
}

function pair(
  fill: ColorRole,
  content: ColorRole,
  usage: string,
  areas: string[] = [],
): ColorSwatchSpec {
  return { title: fill.name, fill, content, listed: ['fill', 'content'], usage, areas };
}

function surface(fill: ColorRole, usage: string, areas: string[] = []): ColorSwatchSpec {
  return { title: fill.name, fill, content: mat('on-surface'), listed: ['fill'], usage, areas };
}

function text(
  content: ColorRole,
  title: string,
  usage: string,
  areas: string[] = [],
  fill = mat('surface'),
): ColorSwatchSpec {
  return { title, fill, content, listed: ['content'], usage, areas };
}

function line(border: ColorRole, usage: string, areas: string[] = []): ColorSwatchSpec {
  return { title: border.name, fill: mat('surface'), border, listed: ['border'], usage, areas };
}

function solid(fill: ColorRole, usage: string, areas: string[] = []): ColorSwatchSpec {
  return { title: fill.name, fill, listed: ['fill'], usage, areas };
}

export const COLOR_GROUPS: ColorGroup[] = [
  {
    title: 'Accent',
    description:
      'The colors that draw attention. Emphasis runs from primary, for the one key action, to secondary, to tertiary. Error is the only accent with a fixed meaning.',
    swatches: [
      pair(
        mat('primary'),
        mat('on-primary'),
        'The most prominent elements: the key action and active states.',
        ['Filled button', 'Checked checkbox', 'Logo tile', 'Default badge'],
      ),
      pair(
        mat('primary-container'),
        mat('on-primary-container'),
        'A standout fill against the surface for a key component.',
        ['Floating action button', 'Account avatar'],
      ),
      pair(mat('secondary'), mat('on-secondary'), 'Less prominent fills, text, and icons.', [
        'Focus ring',
        'Focused field',
      ]),
      pair(
        mat('secondary-container'),
        mat('on-secondary-container'),
        'Recessive components and the selected state of an item.',
        ['Tonal button'],
      ),
      pair(
        mat('tertiary'),
        mat('on-tertiary'),
        'A complementary accent that needs attention without urgency.',
      ),
      pair(
        mat('tertiary-container'),
        mat('on-tertiary-container'),
        'A contrasting container that draws attention to one element.',
      ),
      pair(
        mat('error'),
        mat('on-error'),
        'An error that needs attention: fills, icons, and text.',
        ['Field in error', 'Error toast', 'Sidebar item count'],
      ),
      pair(
        mat('error-container'),
        mat('on-error-container'),
        'A less urgent error fill, such as a box that holds an error message.',
      ),
    ],
  },
  {
    title: 'Status',
    description:
      'Colors with a meaning of their own, added by this project in the same four-role shape as the accents. The strong pair is for a small, high-emphasis sign. The container pair is for labels and banners. A status color always comes with text or an icon.',
    swatches: [
      pair(oem('success'), oem('on-success'), 'A strong sign that something succeeded.', [
        'Success toast',
      ]),
      pair(
        oem('success-container'),
        oem('on-success-container'),
        'A soft fill for a positive status.',
        ['Success badge'],
      ),
      pair(oem('warning'), oem('on-warning'), 'A strong sign that something needs attention.', [
        'Warning toast',
      ]),
      pair(
        oem('warning-container'),
        oem('on-warning-container'),
        'A soft fill for a status that needs attention.',
        ['Warning badge'],
      ),
      pair(oem('info'), oem('on-info'), 'A strong sign of neutral information.', ['Info toast']),
      pair(
        oem('info-container'),
        oem('on-info-container'),
        'A soft fill for a status that only informs.',
        ['Info badge'],
      ),
    ],
  },
  {
    title: 'Selection',
    description:
      'The chosen item in a list. It is the secondary container mixed into the surface beneath it, so it is softer than a tonal button and still reads as chosen.',
    swatches: [
      pair(
        oem('selected-container'),
        oem('on-selected-container'),
        'The chosen item among its neighbours.',
        ['Selected option', 'Active sidebar item'],
      ),
    ],
  },
  {
    title: 'Surfaces',
    description:
      'Backgrounds and large, low-emphasis areas. The five container roles create hierarchy and let containers nest: a surface that sits on another takes a different role, so the two read as separate.',
    swatches: [
      surface(mat('surface'), 'The default background.', [
        'Page',
        'Sidebar',
        'Top bar',
        'Table',
        'Outlined card',
        'Dialog',
        'Menu and select, in light',
        'Toast, in light',
      ]),
      surface(
        mat('surface-container-lowest'),
        'The lowest-emphasis container. In light it equals surface, so it cannot separate one from the other.',
      ),
      surface(mat('surface-container-low'), 'A low-emphasis container.', [
        'Elevated card',
        'Table header',
      ]),
      surface(mat('surface-container'), 'The default container.', [
        'Menu and select, in dark',
        'Toast, in dark',
        'Secondary badge',
      ]),
      surface(mat('surface-container-high'), 'A higher-emphasis container.', ['Date picker']),
      surface(mat('surface-container-highest'), 'The highest-emphasis container.', ['Filled card']),
      pair(
        mat('inverse-surface'),
        mat('inverse-on-surface'),
        'A fill that contrasts with the surface around it.',
        ['Tooltip', 'Snackbar'],
      ),
      text(
        mat('inverse-primary'),
        'inverse-primary',
        'An action, such as a text button, on the inverse surface.',
        ['Snackbar action', 'Loading bar'],
        mat('inverse-surface'),
      ),
    ],
  },
  {
    title: 'Text and icons',
    description:
      'What goes on a surface or a surface container. Nothing else is used for text there, except primary for emphasis and links, and error for errors.',
    swatches: [
      text(mat('on-surface'), 'on-surface', 'Default text and icons.', [
        'Body text',
        'Headings',
        'Icons',
      ]),
      text(mat('on-surface-variant'), 'on-surface-variant', 'Lower-emphasis text and icons.', [
        'Supporting text',
        'Sidebar group label',
        'Field hint',
      ]),
      text(
        mat('primary'),
        'primary, as text',
        'Emphasis and links on a surface. A link is also underlined.',
        ['Link', 'Text button'],
      ),
      text(mat('error'), 'error, as text', 'Error text and icons on a surface.', [
        'Field error message',
      ]),
    ],
  },
  {
    title: 'Outlines',
    description:
      'Two strengths of line. Use outline where the boundary must be seen, and outline-variant for decoration.',
    swatches: [
      line(
        mat('outline'),
        'An important boundary. It has at least 3:1 contrast against the surface.',
        ['Field on hover', 'Scrollbar thumb on hover'],
      ),
      line(
        mat('outline-variant'),
        'Dividers, and borders around content that is readable by itself. Never the only edge of a control.',
        ['Divider', 'Outlined card', 'Table row', 'Sidebar edge'],
      ),
    ],
  },
  {
    title: 'Overlays',
    description: 'Colors that sit over the interface and are never a surface themselves.',
    swatches: [
      solid(mat('scrim'), 'The shade behind a modal surface, applied at 32% opacity.', [
        'Phone menu',
        'Dialog',
      ]),
      solid(mat('shadow'), 'The color of elevation shadows.', ['Menu', 'Toast', 'Elevated card']),
    ],
  },
];

export const RESERVED_GROUP: ColorGroup = {
  title: 'Reserved',
  description:
    'These roles are in the theme and no part of the product uses them. A fixed role keeps the same tone in light and dark, which makes contrast hard to guarantee. Use one only after the decision is recorded in the design system.',
  swatches: [
    pair(mat('primary-fixed'), mat('on-primary-fixed'), 'A primary fill that does not change.'),
    pair(
      mat('primary-fixed-dim'),
      mat('on-primary-fixed-variant'),
      'A stronger fixed primary, with its lower-emphasis content.',
    ),
    pair(
      mat('secondary-fixed'),
      mat('on-secondary-fixed'),
      'A secondary fill that does not change.',
    ),
    pair(
      mat('secondary-fixed-dim'),
      mat('on-secondary-fixed-variant'),
      'A stronger fixed secondary, with its lower-emphasis content.',
    ),
    pair(mat('tertiary-fixed'), mat('on-tertiary-fixed'), 'A tertiary fill that does not change.'),
    pair(
      mat('tertiary-fixed-dim'),
      mat('on-tertiary-fixed-variant'),
      'A stronger fixed tertiary, with its lower-emphasis content.',
    ),
    surface(mat('surface-dim'), 'The dimmest surface in both themes.'),
    surface(mat('surface-bright'), 'The brightest surface in both themes.'),
  ],
};

export const STATE_LAYERS: StateLayer[] = [
  { name: 'Hover', utility: 'bg-on-surface/hover', token: '--mat-sys-hover-state-layer-opacity' },
  { name: 'Focus', utility: 'bg-on-surface/focus', token: '--mat-sys-focus-state-layer-opacity' },
  {
    name: 'Pressed',
    utility: 'bg-on-surface/pressed',
    token: '--mat-sys-pressed-state-layer-opacity',
  },
  {
    name: 'Dragged',
    utility: 'bg-on-surface/dragged',
    token: '--mat-sys-dragged-state-layer-opacity',
  },
];
