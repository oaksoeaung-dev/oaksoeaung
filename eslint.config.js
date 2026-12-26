// @ts-check
const eslint = require('@eslint/js');
const { defineConfig } = require('eslint/config');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');

const SPACING_STEPS = '0|0\\.5|1|1\\.5|2|2\\.5|3|3\\.5|4|5|6|8|9|10|12|14|16|18';
const DURATION_STEPS = '50|100|150|200|250|300|350|400|450|500|550|600|700|800|900|1000';
const START = '(?:^|[\\s:])';
const END = '(?:\\s|$)';

const classRules = [
  {
    pattern: `${START}-?(?:bg|text|font|leading|tracking|rounded(?:-[a-z]{1,2})?|shadow|[mp][xysetblr]?|gap(?:-[xy])?|space-[xy]|duration|delay|ease|border(?:-[xysetblr])?|outline|ring|fill|stroke)-\\[`,
    message:
      'No arbitrary value for a foundation. Use the aliased utility, or add a token by docs/design-system/design-tokens.md.',
  },
  {
    pattern: `${START}dark:`,
    message: 'No dark: variants. Color roles switch by themselves (docs/design-system/theming.md).',
  },
  {
    pattern: `${START}(?:max-(?:medium|expanded|large|extra-large)|(?:min|max)-\\[[^\\]\\s]*\\]):`,
    message:
      'Mobile first, with the four system breakpoints only: medium:, expanded:, large:, extra-large: (docs/design-system/responsive-layout.md).',
  },
  {
    pattern: `${START}animate-(?:spin|ping|pulse|bounce)${END}`,
    message:
      'Tailwind built-in animations do not use motion tokens (docs/design-system/interaction-and-motion.md).',
  },
  {
    pattern: `${START}-?(?:[mp][lr]|scroll-[mp][lr]|left|right|border-[lr]|rounded-[lr]|rounded-[tb][lr])(?:-|${END})|${START}(?:text|float|clear)-(?:left|right)${END}`,
    message:
      'Use logical utilities so the layout mirrors in right-to-left: ms-, me-, ps-, pe-, start-, end-, border-s, border-e, rounded-s, rounded-e, text-start, text-end.',
  },
  {
    pattern: `${START}-?(?:[mp][xysetblr]?|gap(?:-[xy])?|space-[xy]|inset(?:-[xyse])?|top|bottom|start|end)-(?!(?:${SPACING_STEPS})${END})(?:\\d[\\d.]*|px)${END}`,
    message:
      'Not a spacing token. Padding, margin, gap, and inset use the steps in docs/design-system/implementation-guidelines.md, section 3.3.',
  },
  {
    pattern: `${START}duration-(?!(?:${DURATION_STEPS})${END})\\d+${END}`,
    message:
      'Not a duration token. Use a value from docs/design-system/implementation-guidelines.md, section 3.4.',
  },
];

const templateClassRestrictions = classRules.map(({ pattern, message }) => ({
  selector: `TextAttribute[name="class"][value=/${pattern}/]`,
  message,
}));

const hostClassRestrictions = classRules.map(({ pattern, message }) => ({
  selector: `Decorator Property[key.name="host"] Property[key.name="class"] > Literal[value=/${pattern}/]`,
  message,
}));

module.exports = defineConfig([
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.stylistic,
      angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'app',
          style: 'kebab-case',
        },
      ],
      '@angular-eslint/component-max-inline-declarations': [
        'error',
        { template: 0, styles: 0, animations: 0 },
      ],
      '@angular-eslint/prefer-host-metadata-property': 'error',
      '@angular-eslint/prefer-on-push-component-change-detection': [
        'error',
        { allowExplicitOnPush: false },
      ],
      '@angular-eslint/prefer-output-emitter-ref': 'error',
      '@angular-eslint/prefer-service-decorator': 'error',
      '@angular-eslint/prefer-signal-model': 'error',
      '@angular-eslint/prefer-signals': 'error',
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@angular/common',
              importNames: [
                'CommonModule',
                'NgClass',
                'NgStyle',
                'NgIf',
                'NgFor',
                'NgForOf',
                'NgSwitch',
              ],
              message:
                'Import only the directives and pipes the template uses. Use class and style bindings and native control flow.',
            },
            {
              name: '@angular/cdk/layout',
              importNames: ['Breakpoints'],
              message:
                'The CDK constants are Material 2 ranges. Use src/app/shared/utils/breakpoints.utils.ts.',
            },
          ],
        },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: 'Decorator Property[key.name="standalone"][value.value=true]',
          message: 'Standalone is the default. Do not set it.',
        },
        {
          selector: 'MemberExpression[object.name="ViewEncapsulation"][property.name="None"]',
          message:
            'Do not turn off style encapsulation to reach inside a component. Use the overrides mixins (docs/design-system/theming.md).',
        },
        ...hostClassRestrictions,
      ],
    },
  },
  {
    files: ['**/*.html'],
    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility],
    rules: {
      '@angular-eslint/template/no-inline-styles': ['error', { allowBindToStyle: 'dynamic' }],
      '@angular-eslint/template/no-positive-tabindex': 'error',
      '@angular-eslint/template/prefer-class-binding': 'error',
      '@angular-eslint/template/prefer-ngsrc': 'error',
      '@angular-eslint/template/prefer-style-binding': 'error',
      'no-restricted-syntax': [
        'error',
        {
          selector: 'Element[name="mat-label"]',
          message:
            'No mat-label. Put the field in app-labeled-field (docs/design-system/component-guidelines.md).',
        },
        {
          selector: 'TextAttribute[name="color"][value=/^(?:primary|accent|warn)$/]',
          message: 'The color input has no effect in Material 3 themes. Use tokens.',
        },
        ...templateClassRestrictions,
      ],
    },
  },
  {
    files: [
      'src/app/core/layout/components/sidebar-nav/sidebar-nav.html',
      'src/app/shared/components/labeled-field/labeled-field.html',
    ],
    rules: {
      '@angular-eslint/template/click-events-have-key-events': 'off',
      '@angular-eslint/template/interactive-supports-focus': 'off',
    },
  },
  {
    files: ['src/app/core/theme/utils/material-theme-color/material-theme-color.utils.ts'],
    rules: {
      '@typescript-eslint/no-inferrable-types': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      'prefer-const': 'off',
      'preserve-caught-error': 'off',
    },
  },
  {
    files: ['src/app/features/component-deep-dive/directives/image-tooltip.ts'],
    rules: {
      '@angular-eslint/directive-selector': 'off',
    },
  },
  {
    files: [
      'src/app/features/component-deep-dive/components/accordion-toggler/accordion-toggler.ts',
    ],
    rules: {
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase',
        },
      ],
    },
  },
]);
