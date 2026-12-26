# Design Tokens

The token architecture: the layers, the naming rules, every system token, the project's extension tokens, component tokens, and the rules for adding a token.

Source labels are defined in the [README](./README.md#source-labels). Angular Material facts in this file were verified by compiling the theme with version 22.3.5.

Related: [theming.md](./theming.md) for how values are assigned and changed, [implementation-guidelines.md](./implementation-guidelines.md) for how tokens are used in code.

---

## 1. What a design token is

**[M3]** A design token is a named design decision: a code-like name and a value. The value is a color, a typeface, a measurement, or another token. A token is used in place of a hard-coded value, so its name and its uses stay the same when its value changes.

**Why tokens exist.**

- **One source of truth.** A value is decided once. Design and code refer to it by the same name.
- **Change without rework.** A new brand color, a dark theme, or a denser layout changes token values, not components.
- **Meaning.** `--mat-sys-on-surface-variant` says what a color is for. `#44474e` does not.

**When to use a token.** For every color, type style, corner, shadow, spacing step, duration, easing curve, and state opacity.

**When not to.** M3: not every choice is a token. A value that belongs to exactly one place and has no reason to change with the theme, such as the width of a specific illustration, is a plain value. M3 also notes tokens are less useful if an app's values will not change for years, which is not the case here.

---

## 2. Token layers

### 2.1 The three classes [M3]

| Class | Prefix | Holds | Changes with context? |
| --- | --- | --- | --- |
| **Reference** | `md.ref` | Every available option: the tones of each palette, the typefaces, the weights | No |
| **System** | `md.sys` | Decisions and roles: color roles, type styles, shape steps, elevation levels. This is where theming happens. | Yes. A system token points to different reference tokens in different contexts. |
| **Component** | `md.comp` | The properties of a component's parts: container, label, icon, and their states | Through the system tokens they point to |

Tokens chain. A component token points to a system token, which points to a reference token, which holds a value:

```
md.comp.fab.primary.container.color
        → md.sys.color.primary-container
                → md.ref.palette.primary90
                        → #EADDFF
```

Rules M3 states: a system token should point to a reference token and not to a static value whenever possible. A component token should point to a system or reference token, never to a hard-coded value.

**Contexts [M3]** are the conditions that change a token's value: light or dark theme, contrast level, device form factor, density, and right-to-left layout.

M3 describes component tokens as in development.

### 2.2 The architecture in this project

| Layer | Where it lives | Prefix | Owner |
| --- | --- | --- | --- |
| Reference | Sass: the palette maps and the `typography` configuration passed to `mat.theme`. Compile time only. | none | [AM] |
| System | CSS custom properties emitted by `mat.theme` | `--mat-sys-` | [AM] |
| System, extended | CSS custom properties for foundations Angular Material does not cover | `--oem-sys-` | [Project] |
| Component, library | CSS custom properties set through `mat.<component>-overrides` | `--mat-<component>-` | [AM] |
| Component, custom | CSS custom properties of components this project builds | `--oem-<component>-` | [Project] |
| Aliases | Utility classes mapped onto system tokens | Tailwind's theme namespaces | [Project] |

Rules that hold the layers together:

- A layer reads only from the layer above it. A component style reads system tokens, or its own component tokens. It never reads a palette tone.
- A system token holds a value or refers to a reference value. A component token refers to a system token.
- An alias holds no value of its own. It always points to a system token.
- **`--mat-*` belongs to Angular Material. `--oem-*` belongs to this project.** The project never invents a name under `--mat-`, so an official token can always be told from an extension, and a future Angular Material release cannot collide with a project name.

---

## 3. Naming conventions

### 3.1 How an M3 token name is read [M3]

Parts are separated by periods and go from general to specific: the system (`md`), the class (`ref`, `sys`, `comp`), then the purpose.

| Token | Reads as |
| --- | --- |
| `md.ref.palette.secondary90` | Material, reference, palette, secondary at tone 90 |
| `md.sys.color.primary` | Material, system, color, the primary role |
| `md.sys.typescale.body-large` | Material, system, type scale, body large |
| `md.sys.shape.corner.medium` | Material, system, shape, medium corner |
| `md.comp.fab.primary.container.color` | Material, component, FAB, primary style, container, color |

### 3.2 How Angular Material names system tokens [AM]

Angular Material turns an M3 system token into a CSS custom property with one rule: **replace `md.sys.<category>.` with `--mat-sys-`, and join what remains with hyphens.** The category word is dropped.

| M3 token | Angular Material token |
| --- | --- |
| `md.sys.color.primary` | `--mat-sys-primary` |
| `md.sys.color.on-surface-variant` | `--mat-sys-on-surface-variant` |
| `md.sys.typescale.body-large` | `--mat-sys-body-large` |
| `md.sys.shape.corner.medium` | `--mat-sys-corner-medium` |
| `md.sys.shape.corner.large.top` | `--mat-sys-corner-large-top` |
| `md.sys.elevation.level1` | `--mat-sys-level1` |
| `md.sys.state.hover.state-layer-opacity` | `--mat-sys-hover-state-layer-opacity` |

Differences in what the token holds:

| Token | M3 | Angular Material |
| --- | --- | --- |
| Elevation level | A distance in dp | A complete `box-shadow` value |
| Type style | A composite of five properties | A `font` shorthand, plus five part tokens with the suffixes `-font`, `-size`, `-line-height`, `-weight`, `-tracking` |
| Corner full | "Fully rounded" | `9999px` |
| Color role | One value per context | `light-dark(<light>, <dark>)` |

### 3.3 How Angular Material names component tokens [AM]

```
--mat-<component>-[<variant>-][<state>-]<part>-<property>
```

| Token | Component | Variant | State | Part | Property |
| --- | --- | --- | --- | --- | --- |
| `--mat-card-elevated-container-color` | card | elevated | | container | color |
| `--mat-button-filled-label-text-color` | button | filled | | label-text | color |
| `--mat-button-filled-disabled-container-color` | button | filled | disabled | container | color |
| `--mat-button-filled-hover-state-layer-opacity` | button | filled | hover | state-layer | opacity |
| `--mat-form-field-outlined-error-focus-outline-color` | form-field | outlined | error, focus | outline | color |
| `--mat-card-title-text-size` | card | | | title-text | size |
| `--mat-dialog-container-shape` | dialog | | | container | shape |

These follow M3's component tokens (`md.comp.elevated-card.container.color`) with the variant moved after the component name.

### 3.4 Naming rules for project tokens [Project]

**System extensions.** The prefix is `--oem-sys-`.

1. If M3 defines the token, the name is M3's token with `md.sys.<category>.` removed and the rest joined with hyphens. This is the same rule Angular Material applies, so an extension reads like its neighbors.

   | M3 token | Project token |
   | --- | --- |
   | `md.sys.motion.duration.short1` | `--oem-sys-duration-short1` |
   | `md.sys.motion.easing.emphasized.decelerate` | `--oem-sys-easing-emphasized-decelerate` |
   | `md.sys.measurement.space200` | `--oem-sys-space200` |
   | `md.sys.state.focus-indicator.thickness` | `--oem-sys-focus-indicator-thickness` |
   | `md.sys.shape.corner.large-increased` | `--oem-sys-corner-large-increased` |

2. If M3 does not define it, the name is `--oem-sys-<group>-<name>`, with the group word first: `--oem-sys-layout-margin`, `--oem-sys-disabled-content-opacity`.
3. A color extension follows the role grammar: `<name>`, `on-<name>`, `<name>-container`, `on-<name>-container`.

**Component tokens.** The prefix is `--oem-<component>-`, and the rest follows Angular Material's grammar in section 3.3, with the same vocabulary:

| Slot | Vocabulary |
| --- | --- |
| Variant | The component's own variant names: `filled`, `outlined`, `elevated`, `compact` |
| State | `hover`, `focus`, `pressed`, `dragged`, `disabled`, `selected`, `error` |
| Part | `container`, `label-text`, `headline`, `supporting-text`, `icon`, `leading-icon`, `trailing-icon`, `outline`, `divider`, `state-layer`, `indicator`, `handle`, `track` |
| Property | `color`, `shape`, `elevation`, `height`, `width`, `size`, `opacity`, `outline-width`, `horizontal-padding`, `vertical-padding`, `spacing`, and for text `font`, `size`, `line-height`, `weight`, `tracking` |

General rules:

- Lowercase, hyphen-separated, in English.
- A name says what the token is for, never what its value is. `--oem-sys-success-container`, not `--oem-sys-green-100`. `--oem-data-table-header-container-color`, not `--oem-data-table-gray`.
- No abbreviations beyond those Angular Material uses.
- No name under `--mat-`.
- No second naming system. Do not add `--color-*`, `--spacing-*`, `--app-*`, or `$variables` that duplicate tokens. The utility aliases in [implementation-guidelines.md](./implementation-guidelines.md#3-utility-classes-and-aliases) are the one exception, and they hold no values.

---

## 4. System tokens

Everything `mat.theme` emits: 165 tokens. **[AM]**

### 4.1 Color: 49 roles and 2 internal tones

Each is `light-dark(<light>, <dark>)`. Meanings are in [color-system.md](./color-system.md#4-color-roles).

| Group | Tokens |
| --- | --- |
| Primary | `--mat-sys-primary`, `--mat-sys-on-primary`, `--mat-sys-primary-container`, `--mat-sys-on-primary-container`, `--mat-sys-primary-fixed`, `--mat-sys-primary-fixed-dim`, `--mat-sys-on-primary-fixed`, `--mat-sys-on-primary-fixed-variant`, `--mat-sys-inverse-primary` |
| Secondary | `--mat-sys-secondary`, `--mat-sys-on-secondary`, `--mat-sys-secondary-container`, `--mat-sys-on-secondary-container`, `--mat-sys-secondary-fixed`, `--mat-sys-secondary-fixed-dim`, `--mat-sys-on-secondary-fixed`, `--mat-sys-on-secondary-fixed-variant` |
| Tertiary | `--mat-sys-tertiary`, `--mat-sys-on-tertiary`, `--mat-sys-tertiary-container`, `--mat-sys-on-tertiary-container`, `--mat-sys-tertiary-fixed`, `--mat-sys-tertiary-fixed-dim`, `--mat-sys-on-tertiary-fixed`, `--mat-sys-on-tertiary-fixed-variant` |
| Error | `--mat-sys-error`, `--mat-sys-on-error`, `--mat-sys-error-container`, `--mat-sys-on-error-container` |
| Surface | `--mat-sys-surface`, `--mat-sys-on-surface`, `--mat-sys-on-surface-variant`, `--mat-sys-surface-dim`, `--mat-sys-surface-bright`, `--mat-sys-surface-container-lowest`, `--mat-sys-surface-container-low`, `--mat-sys-surface-container`, `--mat-sys-surface-container-high`, `--mat-sys-surface-container-highest`, `--mat-sys-inverse-surface`, `--mat-sys-inverse-on-surface` |
| Outline | `--mat-sys-outline`, `--mat-sys-outline-variant` |
| Other | `--mat-sys-scrim`, `--mat-sys-shadow` |
| Legacy or deprecated in M3, do not use | `--mat-sys-background`, `--mat-sys-on-background`, `--mat-sys-surface-variant`, `--mat-sys-surface-tint` |
| Internal tones, do not use | `--mat-sys-neutral10`, `--mat-sys-neutral-variant20` |

### 4.2 Typography: 92

Fifteen styles, each with six tokens, plus two prominent weights. Values are in [typography.md](./typography.md#3-the-type-scale).

| Styles | Token pattern |
| --- | --- |
| `display-large`, `display-medium`, `display-small`, `headline-large`, `headline-medium`, `headline-small`, `title-large`, `title-medium`, `title-small`, `body-large`, `body-medium`, `body-small`, `label-large`, `label-medium`, `label-small` | `--mat-sys-<style>` (the `font` shorthand), `--mat-sys-<style>-font`, `--mat-sys-<style>-size`, `--mat-sys-<style>-line-height`, `--mat-sys-<style>-weight`, `--mat-sys-<style>-tracking` |
| Prominent weights | `--mat-sys-label-large-weight-prominent`, `--mat-sys-label-medium-weight-prominent` |

### 4.3 Shape: 12

| Token | Value |
| --- | --- |
| `--mat-sys-corner-none` | `0` |
| `--mat-sys-corner-extra-small` | `4px` |
| `--mat-sys-corner-small` | `8px` |
| `--mat-sys-corner-medium` | `12px` |
| `--mat-sys-corner-large` | `16px` |
| `--mat-sys-corner-extra-large` | `28px` |
| `--mat-sys-corner-full` | `9999px` |
| `--mat-sys-corner-extra-small-top` | `4px 4px 0 0` |
| `--mat-sys-corner-large-top` | `16px 16px 0 0` |
| `--mat-sys-corner-large-start` | `16px 0 0 16px` |
| `--mat-sys-corner-large-end` | `0 16px 16px 0` |
| `--mat-sys-corner-extra-large-top` | `28px 28px 0 0` |

Usage is in [shape-system.md](./shape-system.md).

### 4.4 Elevation: 6

`--mat-sys-level0` to `--mat-sys-level5`. Each holds a `box-shadow`. See [elevation-and-depth.md](./elevation-and-depth.md#42-shadow-tokens-am).

### 4.5 State: 4

| Token | Value |
| --- | --- |
| `--mat-sys-hover-state-layer-opacity` | `0.08` |
| `--mat-sys-focus-state-layer-opacity` | `0.12` |
| `--mat-sys-pressed-state-layer-opacity` | `0.12` |
| `--mat-sys-dragged-state-layer-opacity` | `0.16` |

See [interaction-and-motion.md](./interaction-and-motion.md#3-state-layers).

### 4.6 What Angular Material does not emit

| Foundation | Status in Angular Material 22.3.5 |
| --- | --- |
| Motion (duration, easing) | Values exist in its Sass source. No CSS variables are emitted. |
| Spacing | None. M3 itself marks spacing tokens as unavailable on the web. |
| Breakpoints | None. The CDK's `Breakpoints` constants are Material 2 values and do not match M3. |
| Focus indicator | Configuration of `mat.strong-focus-indicators`, not system tokens |
| Disabled opacities | Written into each component as 38% and 12% |
| Corner steps added by M3 Expressive | None |
| Emphasized type styles | Only the two prominent label weights |
| Semantic colors beyond error | None |
| Reference tokens as CSS variables | None, apart from the two internal tones |

---

## 5. Project extension tokens

**[Project]** These fill the gaps in section 4.6. They are declared once, on `html`, beside the theme. Each takes an M3 value where M3 has one.

### 5.1 Defined tokens

```css
html {
  /* Motion: easing (M3 values) */
  --oem-sys-easing-standard: cubic-bezier(0.2, 0, 0, 1);
  --oem-sys-easing-standard-decelerate: cubic-bezier(0, 0, 0, 1);
  --oem-sys-easing-standard-accelerate: cubic-bezier(0.3, 0, 1, 1);
  --oem-sys-easing-emphasized: var(--oem-sys-easing-standard);
  --oem-sys-easing-emphasized-decelerate: cubic-bezier(0.05, 0.7, 0.1, 1);
  --oem-sys-easing-emphasized-accelerate: cubic-bezier(0.3, 0, 0.8, 0.15);
  --oem-sys-easing-linear: cubic-bezier(0, 0, 1, 1);

  /* Motion: duration (M3 values) */
  --oem-sys-duration-short1: 50ms;
  --oem-sys-duration-short2: 100ms;
  --oem-sys-duration-short3: 150ms;
  --oem-sys-duration-short4: 200ms;
  --oem-sys-duration-medium1: 250ms;
  --oem-sys-duration-medium2: 300ms;
  --oem-sys-duration-medium3: 350ms;
  --oem-sys-duration-medium4: 400ms;
  --oem-sys-duration-long1: 450ms;
  --oem-sys-duration-long2: 500ms;
  --oem-sys-duration-long3: 550ms;
  --oem-sys-duration-long4: 600ms;
  --oem-sys-duration-extra-long1: 700ms;
  --oem-sys-duration-extra-long2: 800ms;
  --oem-sys-duration-extra-long3: 900ms;
  --oem-sys-duration-extra-long4: 1000ms;

  /* Spacing (M3 scale, in rem) */
  --oem-sys-space0: 0;
  --oem-sys-space25: 0.125rem;
  --oem-sys-space50: 0.25rem;
  --oem-sys-space75: 0.375rem;
  --oem-sys-space100: 0.5rem;
  --oem-sys-space125: 0.625rem;
  --oem-sys-space150: 0.75rem;
  --oem-sys-space175: 0.875rem;
  --oem-sys-space200: 1rem;
  --oem-sys-space250: 1.25rem;
  --oem-sys-space300: 1.5rem;
  --oem-sys-space350: 1.75rem;
  --oem-sys-space400: 2rem;
  --oem-sys-space450: 2.25rem;
  --oem-sys-space500: 2.5rem;
  --oem-sys-space600: 3rem;
  --oem-sys-space700: 3.5rem;
  --oem-sys-space800: 4rem;
  --oem-sys-space900: 4.5rem;

  /* Focus indicator (M3 values) */
  --oem-sys-focus-indicator-thickness: 3px;
  --oem-sys-focus-indicator-outer-offset: 2px;
  --oem-sys-focus-indicator-inner-offset: -3px;
  --oem-sys-focus-indicator-color: var(--mat-sys-secondary);

  /* Disabled state (Angular Material values) */
  --oem-sys-disabled-content-opacity: 0.38;
  --oem-sys-disabled-container-opacity: 0.12;

  /* Layout (M3 margins and pane widths; the gutter is a project value) */
  --oem-sys-layout-margin: var(--oem-sys-space200);
  --oem-sys-layout-gutter: var(--oem-sys-space200);
  --oem-sys-layout-pane-spacer: var(--oem-sys-space300);
  --oem-sys-layout-pane-fixed-width: 360px;

  /* Field text on iOS, where a smaller field makes Safari zoom the page */
  --oem-sys-touch-field-text-size: 1rem;

  /* Typeface */
  --oem-sys-typeface-mono: ui-monospace, 'Roboto Mono', monospace;

  /* Selection and options (project values) */
  --oem-sys-selected-container: light-dark(
    color-mix(in srgb, var(--mat-sys-secondary-container) 25%, transparent),
    color-mix(in srgb, var(--mat-sys-secondary-container) 40%, transparent)
  );
  --oem-sys-on-selected-container: var(--mat-sys-on-secondary-container);
  --oem-sys-option-hover-color: light-dark(
    color-mix(in srgb, var(--mat-sys-on-surface) 6%, transparent),
    color-mix(in srgb, var(--mat-sys-on-surface) 10%, transparent)
  );
  --oem-sys-option-focus-color: light-dark(
    color-mix(in srgb, var(--mat-sys-on-surface) 10%, transparent),
    color-mix(in srgb, var(--mat-sys-on-surface) 14%, transparent)
  );
}
```

The comments in this block label the groups for readers of this document. The layout tokens change at breakpoints, as shown in [responsive-layout.md](./responsive-layout.md#11-tokens-and-examples).

| Group | Count | Specified in |
| --- | --- | --- |
| Easing | 7 | [interaction-and-motion.md](./interaction-and-motion.md#72-easing-tokens) |
| Duration | 16 | [interaction-and-motion.md](./interaction-and-motion.md#73-duration-tokens) |
| Spacing | 19 | [spacing-and-density.md](./spacing-and-density.md#2-the-spacing-scale) |
| Focus indicator | 4 | [interaction-and-motion.md](./interaction-and-motion.md#5-focus-indicator) |
| Disabled state | 2 | [interaction-and-motion.md](./interaction-and-motion.md#4-disabled-elements) |
| Layout | 4 | [responsive-layout.md](./responsive-layout.md#6-grid-margins-and-content-width) |
| Typeface | 1 | [typography.md](./typography.md#23-in-this-project-project) |
| Selection and options | 4 | [color-system.md](./color-system.md#93-selection-and-option-colors-project) |
| **Total** | **57** | |

The total was written as 52 before 2026-12-25, one short of the 53 its rows added up to. The 12 semantic colors are counted in [color-system.md](./color-system.md#92-in-this-project-project), which makes 69 extension tokens in all.

### 5.2 Reserved names

Names agreed in advance for tokens that are not defined yet. Do not use them until they are defined and this file is updated. The semantic colors `--oem-sys-success`, `--oem-sys-warning`, and `--oem-sys-info`, each with its `on-`, `-container`, and `on-…-container` roles, were on this list and are now defined: see [color-system.md](./color-system.md#92-in-this-project-project). Their utilities are `bg-success-container`, `text-on-success-container`, and the same pattern for the other roles.

| Names | For | Blocked on |
| --- | --- | --- |
| `--oem-sys-chart-*` | Categorical chart colors | A charting requirement |
| `--oem-sys-corner-large-increased`, `--oem-sys-corner-extra-large-increased`, `--oem-sys-corner-extra-extra-large` | M3 Expressive corner steps (20px, 32px, 48px) | A design that needs them |
| `--oem-sys-spring-<speed>-<type>-easing`, `--oem-sys-spring-<speed>-<type>-duration` | M3 motion physics | Adopting motion physics. See [interaction-and-motion.md](./interaction-and-motion.md#10-motion-physics-recorded-for-later-m3). |
| `--oem-sys-z-*` | Shared stacking values | A need shared by more than one component |

### 5.3 Breakpoints are not tokens

A CSS custom property cannot be used in a media query condition. The four breakpoint values are constants defined once in the styling setup. See [responsive-layout.md](./responsive-layout.md#22-breakpoint-values-in-css-project).

---

## 6. Component tokens

### 6.1 Angular Material components [AM]

Each component reads its tokens with a system token as the fallback:

```css
background-color: var(--mat-card-elevated-container-color, var(--mat-sys-surface-container-low));
border-radius: var(--mat-card-elevated-container-shape, var(--mat-sys-corner-medium));
```

A component token does not exist until something sets it. Until then the component follows the system token, and therefore the theme.

Set them only through the `overrides` mixins, which check the names. Rules are in [theming.md](./theming.md#72-component-token-overrides-am). The tokens each component accepts are listed on its Styling tab at material.angular.dev.

### 6.2 Custom components [Project]

A component built in this project uses the same pattern: its own token first, a system token as the fallback.

```css
.stat-card {
  background: var(--oem-stat-card-container-color, var(--mat-sys-surface-container-low));
  color: var(--oem-stat-card-label-text-color, var(--mat-sys-on-surface));
  border-radius: var(--oem-stat-card-container-shape, var(--mat-sys-corner-medium));
  padding: var(--oem-stat-card-container-padding, var(--oem-sys-space200));
}

.stat-card__value {
  font: var(--mat-sys-headline-small);
  letter-spacing: var(--mat-sys-headline-small-tracking);
}
```

A context restyles it by setting the token, without touching the component:

```css
.dashboard--highlight {
  --oem-stat-card-container-color: var(--mat-sys-primary-container);
  --oem-stat-card-label-text-color: var(--mat-sys-on-primary-container);
}
```

When a custom component gets a token:

| Give it a component token | Use the system token directly |
| --- | --- |
| A property that a parent, a variant, or a theme region needs to change | A property that is always the same |
| A property that differs between the component's variants or states | Text styles that simply follow the type scale |
| A value with no system token, such as a fixed height, that appears more than once in the component | A one-off value |

Rules:

- The fallback is always a system token (`--mat-sys-*` or `--oem-sys-*`), never a literal, unless no system token can express it, as with a height.
- Do not declare component tokens with default values at the root. The default lives in the fallback, where it is read. This is how Angular Material works, and it keeps the root free of hundreds of declarations.
- A token that sets a color has a partner for the content on it. If `container-color` can change, so can `label-text-color`, and they are changed together.
- Component tokens are part of the component's public interface. List them in [component-guidelines.md](./component-guidelines.md) under the component, and do not rename them casually.
- A component never reads another component's tokens.

---

## 7. Theme mapping

How one token gets different values in different contexts.

| Context | Mechanism | Detail |
| --- | --- | --- |
| Light and dark | `light-dark()` in every color token, selected by `color-scheme` | [theming.md](./theming.md#4-light-and-dark-themes) |
| Contrast | `mat.theme-overrides` inside `@media (prefers-contrast: more)` | [theming.md](./theming.md#5-contrast-levels) |
| Density | Component density tokens emitted by `mat.theme` or the density mixins, scoped to a selector | [spacing-and-density.md](./spacing-and-density.md#6-density) |
| Breakpoint | Layout extension tokens redefined inside media queries | [responsive-layout.md](./responsive-layout.md#11-tokens-and-examples) |
| Region | `mat.theme` or `mat.theme-overrides` under a selector. Custom properties inherit, so every descendant follows. | [theming.md](./theming.md#8-several-themes-in-one-application) |
| Right-to-left | Logical properties in component styles. No token changes. | [responsive-layout.md](./responsive-layout.md#9-right-to-left-layouts) |
| Runtime | Inline custom properties on `html`, written by one service | [theming.md](./theming.md#9-dynamic-theming-and-runtime-customization) |

The role-to-tone mapping that produces the light and dark values is in [color-system.md](./color-system.md#5-how-roles-map-to-tones).

Rules:

- A token keeps its name in every context. There is no `--mat-sys-primary-dark` and no `--oem-sys-space200-compact`. The same name resolves to a different value.
- Extension color tokens use `light-dark()` like the official ones.
- A component never checks the context itself. It reads tokens, and the tokens already hold the right value.

---

## 8. Rules for adding tokens

Adding a token is a design-system change. Do it deliberately.

### 8.1 Before adding

1. **Look for an existing token.** Check section 4 and section 5. Most "missing" tokens are an existing one under a name that describes the purpose differently.
2. **Check whether the need is real.** One component in one place is not a system need. Use a component token, or a plain value if nothing will ever change it.
3. **Check Material 3.** If M3 defines the token, use M3's name and value (section 3.4, rule 1).
4. **Check Angular Material.** If a newer version emits it under `--mat-sys-`, use that and remove the extension.

### 8.2 Choosing the layer

| The value is | Layer |
| --- | --- |
| A raw option that system tokens choose from, needed at runtime by more than one system token | A reference value. In practice this means regenerating a palette, not adding a variable. `--oem-ref-*` is permitted only in this case and none exists today. |
| A decision used by several components, with a purpose that has a name | System extension, `--oem-sys-*` |
| A property of one component | Component token, `--oem-<component>-*` |
| Used once and never themed | Not a token |

### 8.3 Adding it

1. Name it by the rules in section 3.4.
2. Give it a value that refers upward: a system token refers to a reference value or holds an M3 value, and a component token refers to a system token.
3. For a color, define the full four-role set, give every role a light and a dark value with `light-dark()`, decide its high-contrast value, and check contrast for each pair.
4. Declare a system extension in the one place extension tokens are declared.
5. Document it in the same change: add it to section 5.1 of this file and to the foundation file it belongs to, with its label and its reason.
6. Add its utility alias if utilities are used for that foundation.

A token that is in the code and not in this documentation does not exist as far as the design system is concerned, and may be removed.

### 8.4 Changing or removing a token

- Changing a value changes every use. Check the foundation file's rules still hold (a spacing step is still a multiple of the base, a shape scale still ascends).
- Renaming is a breaking change. Update every use and the documentation in one change.
- Remove a token when nothing uses it. Unused tokens become traps.
- Never change an Angular Material token's meaning by setting it to something unrelated to its role.

---

## 9. Rules for avoiding duplicate tokens

A duplicate is two tokens for the same decision. They drift apart, and then nobody knows which is right.

- **One decision, one token.** If two tokens would always hold the same value for the same reason, they are one token.
- **Same value is not the same decision.** `--oem-sys-layout-margin` and `--oem-sys-space200` are both 16px in a compact window. They are different decisions: one is "the page margin", which changes at a breakpoint, and the other is a step on a scale. The first refers to the second. That is correct, and it is not duplication.
- **Do not mirror `--mat-sys-*` under another name.** No `--oem-sys-primary` that equals `--mat-sys-primary`. Use the official token.
- **Do not create a scale beside a scale.** No second spacing scale, no second set of radii, no "small, medium, large" shadows next to the levels.
- **Do not create a token per use.** `--oem-sys-card-gap`, `--oem-sys-form-gap`, and `--oem-sys-list-gap` that all mean "the default gap between siblings" are one token, and it already exists as a spacing step.
- **Aliases are not tokens.** A utility alias points to a token. Never give an alias its own value, and never read an alias from a component stylesheet in place of the token.
- **No Sass variables or TypeScript constants that copy token values.** Code that needs a token's value reads the custom property.
- **Search before adding.** Search the styles for the value you are about to tokenize. If it already has a name, use it.

---

## 10. Runtime customization

Every token is a CSS custom property, so every token can change while the application runs. The strategy, the rules, and the one place allowed to write tokens at runtime are in [theming.md](./theming.md#9-dynamic-theming-and-runtime-customization).

In summary:

- Mode changes set `color-scheme`. No token changes.
- Brand or scheme changes set the color role tokens on `html`, all of them together.
- Scoped changes set tokens on a container, and everything inside inherits.
- Removing a runtime value returns to the compiled theme.

Reading a token in script, when a canvas or a chart library needs a color:

```ts
const primary = getComputedStyle(document.documentElement).getPropertyValue('--mat-sys-primary');
```

This returns the `light-dark()` expression, not a resolved color. To get the color in use, read a computed `color` from an element styled with the token.

---

## Not verified

- **Component tokens in M3** are described by M3 as in development. The Angular Material component token names in this file are from version 22.3.5 and can change between major versions.
- **CSS naming.** M3 does not define how its tokens map to CSS custom properties. The mapping in section 3.2 is Angular Material's.
- **Motion tokens in Angular Material.** Its public Sass index forwards a `system-level-motion` mixin name, but no such mixin exists in 22.3.5 and no motion variables are emitted. This may change.
- **Extension token values in rem.** M3 gives spacing in dp. See [spacing-and-density.md](./spacing-and-density.md#22-spacing-tokens-in-this-project-project) for the unit decision.

## References

- Design tokens overview: https://m3.material.io/foundations/design-tokens/overview
- How to use tokens: https://m3.material.io/foundations/design-tokens/how-to-use-tokens
- Angular Material, Theming: https://material.angular.dev/guide/theming
- Angular Material, Theming your components: https://material.angular.dev/guide/theming-your-components
- Angular Material source, system tokens: https://github.com/angular/components/tree/main/src/material/core/tokens
