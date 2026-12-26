const docs = 'docs/design-system';

const privateMaterialSelectors = [
  [/\.mat-mdc-/, /\.mdc-/],
  {
    message: `Do not select Angular Material's private classes. Use the mat.<component>-overrides mixins (${docs}/theming.md, section 7).`,
  },
];

const disallowedValues = {
  '/^(transition|animation)/': [
    '/(?<![\\w-])all(?![\\w-])/',
    '/(?<![\\w-])(?!0m?s\\b)\\d*\\.?\\d+m?s\\b/',
    '/cubic-bezier|(?<![\\w-])ease(-in|-out|-in-out)?(?![\\w-])/',
  ],
  outline: ['none', '0'],
  'z-index': ['/^\\d{4,}$/'],
  'text-align': ['left', 'right'],
  float: ['left', 'right'],
  clear: ['left', 'right'],
};

const disallowedValuesMessage = {
  message: (property, value) =>
    `"${property}: ${value}" breaks a rule in ${docs}/implementation-guidelines.md, section 10. Name the transitioned properties, take durations and easings from tokens, keep the focus outline, stay below z-index 1000, and use start and end.`,
};

export default {
  ignoreFiles: ['src/theme/material/_theme-colors.scss'],
  rules: {
    'color-no-hex': [true, { message: `Use a color role token (${docs}/color-system.md).` }],
    'color-named': ['never', { message: `Use a color role token (${docs}/color-system.md).` }],
    'function-disallowed-list': [
      ['rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch'],
      { message: `Use a color role token (${docs}/color-system.md).` },
    ],
    'declaration-property-unit-disallowed-list': [
      {
        '/^font(-size)?$/': ['px', 'rem', 'em'],
        '/^(letter-spacing|line-height)$/': ['px', 'rem', 'em'],
        '/^(margin|padding)/': ['px', 'rem', 'em'],
        '/^((row|column)-)?gap$/': ['px', 'rem', 'em'],
        '/radius$/': ['px', 'rem', 'em'],
      },
      {
        message: `Use a token: a type style, a spacing step, or a corner step (${docs}/design-tokens.md).`,
      },
    ],
    'declaration-property-value-allowed-list': [
      { 'box-shadow': ['/^var\\(--mat-sys-level[0-5]\\)$/', 'none', 'inherit'] },
      { message: `Use an elevation level token (${docs}/elevation-and-depth.md).` },
    ],
    'declaration-property-value-disallowed-list': [disallowedValues, disallowedValuesMessage],
    'property-disallowed-list': [
      [
        '/^(margin|padding)-(left|right)$/',
        '/^border-(left|right)/',
        '/^border-(top|bottom)-(left|right)-radius$/',
        'left',
        'right',
        '/^--mat-/',
      ],
      {
        message: `Use the logical property so the layout mirrors in right-to-left, and do not write --mat-* by hand (${docs}/implementation-guidelines.md, sections 4 and 5.2).`,
      },
    ],
    'selector-disallowed-list': privateMaterialSelectors,
    'selector-pseudo-element-disallowed-list': [
      ['ng-deep', '/^-webkit-scrollbar/', 'selection'],
      {
        message: `No ::ng-deep. Scrollbar and selection styles live only in src/theme/base/ (${docs}/implementation-guidelines.md).`,
      },
    ],
    'selector-max-id': [0, { message: 'No id selectors. Keep specificity low.' }],
    'declaration-no-important': [
      true,
      { message: 'No !important. Change the token or lower the specificity.' },
    ],
    'at-rule-disallowed-list': [
      ['apply'],
      { message: 'No @apply. Extract a component, or write the rule with tokens.' },
    ],
    'media-feature-range-notation': 'prefix',
    'media-feature-name-disallowed-list': [
      ['max-width', 'max-inline-size', 'prefers-color-scheme'],
      {
        message: `Mobile first, and no second set of colors for dark (${docs}/responsive-layout.md, ${docs}/theming.md).`,
      },
    ],
    'media-feature-name-value-allowed-list': [
      { 'min-width': ['37.5rem', '52.5rem', '75rem', '100rem'] },
      { message: `Only the four system breakpoints (${docs}/responsive-layout.md).` },
    ],
  },
  overrides: [
    {
      files: ['**/*.scss'],
      customSyntax: 'postcss-scss',
    },
    {
      files: ['src/theme/system/**/*.css'],
      rules: {
        'color-no-hex': null,
      },
    },
    {
      files: ['src/theme/vendor/**/*.css'],
      rules: {
        'declaration-no-important': null,
      },
    },
    {
      files: ['src/theme/base/**/*.css'],
      rules: {
        'selector-pseudo-element-disallowed-list': [['ng-deep']],
      },
    },
    {
      files: ['src/theme/material/components/**/*.scss'],
      rules: {
        'selector-disallowed-list': null,
      },
    },
    {
      files: ['src/app/core/layout/components/sidebar-nav/sidebar-nav.scss'],
      rules: {
        'declaration-property-value-disallowed-list': [
          { ...disallowedValues, outline: [] },
          disallowedValuesMessage,
        ],
      },
    },
  ],
};
