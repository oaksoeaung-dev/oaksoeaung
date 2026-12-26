# Implementation Guidelines

How the design system is applied in code: where the theme lives, how tokens and utilities are used, the CSS conventions, how components are styled, how responsiveness is implemented, what not to do, and the automated checks.

This is the one file in the design system that is specific to the project's stack: Angular 22, Angular Material 22, and Tailwind CSS 4. The foundations themselves are framework-independent.

Source labels are defined in the [README](./README.md#source-labels). Everything here is **[Project]** unless marked.

---

## 1. How to apply the design system

### 1.1 The working order

1. **Read first.** Open the foundation files for what you are about to build ([README](./README.md#before-ui-work)).
2. **Choose the component** with [component-guidelines.md](./component-guidelines.md#3-choosing-a-component). Use a native element or an Angular Material component before building one.
3. **Lay out the compact window first**, then add larger breakpoints ([responsive-layout.md](./responsive-layout.md)).
4. **Style with tokens only.** Every color, type style, radius, shadow, spacing step, duration, and curve comes from a token or from a utility that aliases one.
5. **Add every state**: hover, focus, pressed, disabled, and selected, error, loading, empty where they apply.
6. **Check accessibility** as you go, not at the end ([accessibility.md](./accessibility.md#12-testing)).
7. **Run the checks**: `npm run lint` ([section 12](#12-automated-checks)), then the checklist ([design-review-checklist.md](./design-review-checklist.md)).
8. **Record decisions.** A new token, an Angular Material override, a density exception, or a deviation is written into the relevant file in the same change.

### 1.2 What exists today

As of 2026-12-24 the theme structure in section 2 is in place: the color theme, the extension tokens, the Tailwind aliases, and the document defaults. The repository contains:

| File | State |
| --- | --- |
| `src/theme/material/material-theme.scss` | The `html` rule: `color-scheme: light dark`, `mat.theme` with the generated brand palettes, Roboto, density -5, the compact type scale passed to `mat.theme-overrides`, and the high-contrast overrides under `prefers-contrast: more` |
| `src/theme/material/_theme-colors.scss` | Generated brand palettes and the high-contrast mixin, used by the theme |
| `src/theme/base/document.css` | `html` and `body` defaults |
| `src/theme/base/scrollbar.css`, `selection.css` | The global scrollbar and text selection styles |
| `src/styles.css` | Imports Tailwind, then the extension tokens and the alias files |
| `src/theme/system/extensions.css` | The 70 `--osa-sys-*` extension tokens: the 54 foundation tokens, the 12 semantic colors, and the 4 selection and option colors |
| `src/theme/patterns/scroll-hint.css` | The `scroll-hint-end` utility for a region that scrolls sideways |
| `src/theme/tokens/*.css` | The Tailwind aliases. Tailwind's default colors, type sizes, weights, radii, shadows, easings, and breakpoints are removed. |
| `src/index.html` | Declares `color-scheme` support in a meta tag. Loads Roboto at 400, 500, 700. No icon font. |
| `src/app/core/layout/` | The sidebar, the project's primary navigation component, the skip link, the page title strategy, and the "Page not found" page behind the wildcard route |

Strong focus indicators are enabled in `material-theme.scss`, with the focus indicator tokens. No setup task remains.

---

## 2. Where things live

```
src/
  styles.css                      imports Tailwind, then system/, tokens/, base/
  theme/
    material/
      material-theme.scss         the html rule: color-scheme, mat.theme, the type scale, high-contrast overrides
      _theme-colors.scss          generated palettes and high-contrast mixin (do not edit by hand)
      components/
        _button.scss              app-wide mat.<component>-overrides, one file per component
    system/
      extensions.css              the --osa-sys-* extension tokens
    tokens/
      colors.css                  Tailwind aliases, one file per foundation
      typography.css
      shape.css
      elevation.css
      states.css
      motion.css
      spacing.css
      breakpoints.css
    base/
      document.css                html and body defaults, in @layer base
      scrollbar.css               the global scrollbar
      selection.css               text selection colors
    vendor/
      hot-toast.css               a third-party component themed from system tokens, one file per library
    patterns/
      skeleton.scss               the loading skeleton, drawn on the elements of any component
```

| Location | Holds | Never holds |
| --- | --- | --- |
| `theme/material/` | The Angular Material theme in Sass. The only place `mat.theme`, `mat.theme-overrides`, and app-wide `mat.<component>-overrides` are called. | Page or component styles |
| `theme/system/` | Declarations of `--osa-sys-*` tokens | Selectors other than `html`, the breakpoint media queries that redefine layout tokens, and the `prefers-contrast` query that redefines semantic colors |
| `theme/tokens/` | Tailwind `@theme` blocks that alias system tokens | Values. An alias always points to a token. The breakpoint file is the single exception. |
| `theme/base/` | Element defaults: `html`, `body`, the scrollbar, text selection | Component styles |
| `theme/vendor/` | The theme of a third-party component: its own custom properties set from system tokens, and the few rules its properties cannot express | Literal values where a token exists, and styles for the project's own components |
| `theme/patterns/` | A pattern that restyles the elements of other components under one hook, which no component stylesheet can do. One file per pattern. Today only the skeleton, scoped to `.skeleton[aria-busy='true']`. | Styles that belong to one component, and anything not scoped to the pattern's hook |
| A component's own stylesheet | That component's styles and its `--osa-<component>-*` tokens | System token declarations, other components' styles |
| `src/styles.css` | Imports only | Rules or variables |

`angular.json` loads a third-party library's own stylesheet first (today `@ngxpert/hot-toast/styles.css`), then `src/theme/material/material-theme.scss`, then `src/theme/patterns/skeleton.scss`, then `src/styles.css`. A change to that list needs the dev server restarted.

`theme/material/components/` holds one file per Angular Material component that has app-wide overrides. `material-theme.scss` loads each with `@use`. Today: `_button.scss`, `_card.scss`, `_checkbox.scss`, `_dialog.scss`, `_fab.scss`, `_form-field.scss`, `_icon-button.scss`, `_menu.scss`, `_paginator.scss`, `_radio.scss`, `_select.scss`, `_stepper.scss`, `_tabs.scss`, and `_table.scss`.

Application code under `src/app` follows the folder structure in `CLAUDE.md`: `core`, `features`, and `shared`. Two places matter to the design system:

| Location | Holds |
| --- | --- |
| `src/app/core/layout/` | The application shell: top bar with breadcrumb and account menu, sidebar, and main area |
| `src/app/shared/utils/breakpoints.utils.ts` | The four breakpoint queries for use in TypeScript |
| `src/app/shared/components/select/` | `app-select`, its four template directives in `directives/`, and their context types in `models/select.model.ts` |
| `src/app/shared/utils/mock.utils.ts` | `MOCK_DELAY_MS`, the one wait added to every answer of a mock API, so loading states can be seen. Set it to 0 to turn the wait off. |
| `src/app/shared/utils/option.utils.ts`, `focus.utils.ts` | Reading, filtering, and grouping a list of options, and telling when Tab leaves a container |

---

## 3. Utility classes and aliases

### 3.1 The principle

Tailwind's default theme is removed and replaced by aliases of the system tokens. After that, a utility class can only produce a design-system value: `bg-blue-500`, `text-lg`, `rounded-2xl`, `shadow-md`, and `md:` do not exist, and `bg-primary`, `text-body-md`, `rounded-md`, `shadow-1`, and `expanded:` do.

An alias is a second name for a token. It holds no value of its own. See [design-tokens.md](./design-tokens.md#9-rules-for-avoiding-duplicate-tokens).

### 3.2 The aliases

Each file clears Tailwind's namespace with `initial`, then maps it. `@theme inline` is required wherever an alias refers to another variable.

```css
@theme inline {
  --color-*: initial;
  --color-primary: var(--mat-sys-primary);
  --color-on-primary: var(--mat-sys-on-primary);
  --color-primary-container: var(--mat-sys-primary-container);
  --color-on-primary-container: var(--mat-sys-on-primary-container);
  --color-surface: var(--mat-sys-surface);
  --color-on-surface: var(--mat-sys-on-surface);
  --color-on-surface-variant: var(--mat-sys-on-surface-variant);
  --color-surface-container: var(--mat-sys-surface-container);
  --color-outline: var(--mat-sys-outline);
  --color-outline-variant: var(--mat-sys-outline-variant);
}
```

The example shows part of the color file. `src/theme/tokens/colors.css` maps every color role in [design-tokens.md](./design-tokens.md#41-color-49-roles-and-2-internal-tones) except the legacy roles (`background`, `on-background`, `surface-variant`, `surface-tint`) and the two internal tones, which have no utility because they are not to be used.

| Foundation | Tailwind namespace | Alias pattern | Utilities |
| --- | --- | --- | --- |
| Color | `--color-*` | `--color-<role>: var(--mat-sys-<role>)` | `bg-primary`, `text-on-surface-variant`, `border-outline-variant` |
| Type style | `--text-*` | `--text-body-md: var(--mat-sys-body-medium-size)` with `--line-height`, `--letter-spacing`, and `--font-weight` companions | `text-display-lg` to `text-label-sm` |
| Font family | `--font-*` | `--font-plain`, `--font-brand`, `--font-mono` | `font-plain`, `font-brand`, `font-mono` |
| Font weight | `--font-weight-*` | `--font-weight-regular`, `-medium`, `-bold`, from the type tokens | `font-regular`, `font-medium`, `font-bold` |
| Corner | `--radius-*` | `--radius-md: var(--mat-sys-corner-medium)` | `rounded-none`, `rounded-xs`, `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-full`. One-sided: `rounded-t-xl`, `rounded-s-lg`, `rounded-e-lg`, which are logical and mirror in right-to-left. |
| Elevation | `--shadow-*` | `--shadow-1: var(--mat-sys-level1)` | `shadow-1` to `shadow-5` |
| State opacity | `--opacity-*` | `--opacity-hover: calc(var(--mat-sys-hover-state-layer-opacity) * 100%)` | `bg-on-surface/hover`, `/focus`, `/pressed`, `/dragged` |
| Disabled opacity | `--opacity-*` | `--opacity-disabled-content`, `--opacity-disabled-container`, from the disabled extension tokens | `text-on-surface/disabled-content`, `bg-on-surface/disabled-container` |
| Easing | `--ease-*` | `--ease-standard: var(--osa-sys-easing-standard)` | `ease-standard`, `ease-standard-decelerate`, `ease-standard-accelerate`, `ease-emphasized`, `ease-emphasized-decelerate`, `ease-emphasized-accelerate`, `ease-linear` |
| Spacing | `--spacing` | `--spacing: var(--osa-sys-space50)`, so one step is 4px | `p-4`, `gap-2`, `ms-6` |
| Breakpoint | `--breakpoint-*` | Literal rem values (section 6) | `medium:`, `expanded:`, `large:`, `extra-large:` |

One utility is the project's own. `max-h-page`, declared in `src/theme/tokens/spacing.css`, is the height of the window less the top bar (`space600`) and the page's two block margins (`--osa-sys-layout-margin`): the room a page has before it scrolls. Its use is under [Tables](./component-guidelines.md#tables). Change it together with the top bar's height in `src/app/core/layout/components/app-shell/app-shell.scss`.

The size suffixes follow Angular Material's own utility classes: `lg`, `md`, `sm` for type, and `xs` to `xl` for corners.

The type utilities set size, line height, tracking, and weight together. Tailwind's separate `leading-*` and `tracking-*` scales are removed, so they cannot be changed apart from the style. A scrim is `bg-scrim/32`.

Tailwind namespaces that are not design-system foundations keep their defaults: container sizes (`max-w-md`, `@md:`), aspect ratios, blur, and the built-in animations. Do not use the built-in animations (`animate-spin`, `animate-ping`, `animate-pulse`, `animate-bounce`): their timings are not tokens.

### 3.3 Spacing steps

Tailwind's numeric scale steps in units of `--spacing`. With one step at 4px, each spacing token is one numeric step.

| Token | Step | Token | Step | Token | Step |
| --- | --- | --- | --- | --- | --- |
| `space0` | `0` | `space150` | `3` | `space450` | `9` |
| `space25` | `0.5` | `space175` | `3.5` | `space500` | `10` |
| `space50` | `1` | `space200` | `4` | `space600` | `12` |
| `space75` | `1.5` | `space250` | `5` | `space700` | `14` |
| `space100` | `2` | `space300` | `6` | `space800` | `16` |
| `space125` | `2.5` | `space400` | `8` | `space900` | `18` |
| | | `space350` | `7` | | |

- Padding, margin, gap, and inset utilities use only these steps. `p-7`, `gap-11`, and `p-px` are not spacing tokens.
- Width, height, and size utilities may use any numeric step: `size-6` for a 24px target, `h-7` for a 28px control.

### 3.4 Durations

Tailwind's duration utility takes a number. Only the token values are allowed: `duration-50`, `100`, `150`, `200`, `250`, `300`, `350`, `400`, `450`, `500`, `550`, `600`, `700`, `800`, `900`, `1000`. A bare `transition` utility uses `--osa-sys-duration-short4` and `--osa-sys-easing-standard` by default.

### 3.5 Utilities or a stylesheet?

| Use utilities in the template | Use the component's stylesheet |
| --- | --- |
| Layout: flex, grid, gap, padding, alignment, sizing | State layers and anything using pseudo-elements |
| A color pair, a type style, a corner, a shadow | Component tokens with fallbacks |
| Responsive changes of layout | Container queries with non-trivial rules |
| One-off arrangement of a page | A reusable component with variants and states |
| | Angular Material `overrides` mixins |

Rules:

- **No arbitrary values** for a foundation: no `bg-[#1a2b3c]`, `text-[13px]`, `rounded-[10px]`, `p-[18px]`, `shadow-[...]`, `duration-[275ms]`. If a value is missing, the token is missing ([design-tokens.md](./design-tokens.md#8-rules-for-adding-tokens)).
- Arbitrary values are acceptable for dimensions that are not foundations, such as a grid template or a `max-w-[60ch]` line length.
- **No `dark:` variants.** Tokens switch by themselves.
- **No `max-*` breakpoint variants.** Mobile first.
- Do not combine utilities and a stylesheet rule for the same property on the same element.
- When the same long class list appears in three places, it is a component. Extract the component, not an `@apply` rule.

---

## 4. Token usage

| Need | In a stylesheet | As a utility |
| --- | --- | --- |
| A fill and its content | `background: var(--mat-sys-primary-container); color: var(--mat-sys-on-primary-container);` | `bg-primary-container text-on-primary-container` |
| A type style | `font: var(--mat-sys-title-medium); letter-spacing: var(--mat-sys-title-medium-tracking);` | `text-title-md` |
| A corner | `border-radius: var(--mat-sys-corner-medium);` | `rounded-md` |
| A shadow | `box-shadow: var(--mat-sys-level2);` | `shadow-2` |
| Spacing | `gap: var(--osa-sys-space200);` | `gap-4` |
| A hover state layer | See [interaction-and-motion.md](./interaction-and-motion.md#33-drawing-a-state-layer-project) | `hover:bg-on-surface/hover` on an element with no fill |
| A transition | `transition: opacity var(--osa-sys-duration-short4) var(--osa-sys-easing-standard);` | `transition-opacity duration-200 ease-standard` |
| Disabled content | `color-mix()` of `on-surface` with the disabled opacity token. See [interaction-and-motion.md](./interaction-and-motion.md#4-disabled-elements). | `text-on-surface/disabled-content`, `bg-on-surface/disabled-container` |

Rules:

1. **Tokens, not values.** No hex, `rgb()`, `hsl()`, or named color. No px font size. No literal radius, shadow, duration, or `cubic-bezier()`.
2. **Read tokens with `var()`.** Do not copy a token's value into a Sass variable or a TypeScript constant.
3. **Pair colors.** Set `background` and `color` together, from the same role pair.
4. **Apply a type style whole.** `font` and `letter-spacing` together, never size alone.
5. **Opacity through `color-mix()`,** not the `opacity` property, unless the whole element including its children should fade.
6. **Do not set `--mat-*` by hand.** Use the mixins ([theming.md](./theming.md#7-theme-overrides)).
7. **Literals that are allowed:** `0`, `1px` for hairline borders and outlines, `100%`, `auto`, `currentColor`, `transparent`, `inherit`, grid track definitions, `aspect-ratio`, and dimensions that are documented in a component's specification, such as a 48px target.
8. Prefer what CSS already provides over a new variable: `currentColor` for an icon, `inherit` for a child, `em` for a size relative to the text.

---

## 5. CSS conventions

### 5.1 The cascade

- **Layers.** Tailwind defines the order `theme`, `base`, `components`, `utilities`. Element defaults go in `@layer base`. Utilities then always win over base styles without specificity tricks.
- **Angular Material's styles are unlayered**, so they win over layered styles. Change an Angular Material component through its tokens, never by out-specifying it.
- **Low specificity.** One class per selector where possible. No ids, no `!important`, no selector chains that mirror the DOM.
- **No global reset on `*`.** Reset specific elements.
- **Exclude instead of overriding.** `button:hover:not(:disabled)` states the intent and does not depend on rule order. Reserve overrides for real specialization (a variant of a component).
- Use `:where()` to keep a default at zero specificity so it stays easy to override.

### 5.2 Properties

- **Logical properties and values** for anything that should mirror in a right-to-left layout: `margin-inline-start`, `padding-block`, `inset-inline-end`, `border-start-start-radius`, `text-align: start`. Use a physical property only when the thing must not mirror.
- **`gap`** for space between siblings, on the parent. No sibling margins.
- **`min-block-size`** and padding for anything that holds text. No fixed heights.
- **`rem`** for type and spacing (through tokens), **`px`** only for hairlines, outlines, and specified dimensions, **`ch`** for line length, **`%`, `fr`, `minmax()`** for layout.
- **`outline`** for focus indicators, never `box-shadow`.
- **`aspect-ratio`** to reserve space for media.
- **Transitions name their properties.** No `transition: all`.
- **Animate `opacity` and `transform`** where possible.

### 5.3 Modern CSS that the system relies on

| Feature | Used for | Note |
| --- | --- | --- |
| Custom properties | Every token | |
| `light-dark()` and `color-scheme` | Light and dark values in one token | Widely available since 2024. Fallback in [theming.md](./theming.md#43-browser-support). |
| `color-mix()` | State layers, disabled colors, scrims | |
| Container queries | Components that adapt to their pane | |
| Cascade layers | Predictable priority | |
| `:focus-visible` | Keyboard-only focus rings | |
| `:has()` | Styling a parent by its child's state, in place of a class toggled in script | |
| `prefers-reduced-motion`, `prefers-contrast`, `forced-colors`, `hover` media features | User preferences and input capability | |
| CSS nesting | Keeping a component's states and media queries beside its base rule | |

### 5.4 Naming

- Classes in custom stylesheets are lowercase and hyphenated, and name the component and its part: `stat-card`, `stat-card__value`. Angular's style encapsulation already scopes them, so names stay short.
- Do not give a class the name of a Tailwind utility (`outline`, `border`, `flex`, `hidden`, `shadow`). Utilities are global, so the utility's declarations apply to the element as well as the component's own.
- State is expressed by a real attribute or pseudo-class where one exists (`:disabled`, `[aria-selected='true']`, `[aria-current='page']`, `:focus-visible`), not by a parallel class. The style then cannot disagree with what assistive technology is told.
- Custom property names follow [design-tokens.md](./design-tokens.md#34-naming-rules-for-project-tokens-project).

### 5.5 Comments

Code in this project carries no comments, including stylesheets and templates. A value that needs explaining belongs in a token with a clear name, and a decision that needs explaining belongs in this documentation.

---

## 6. Responsive implementation

### 6.1 Breakpoints

The four values are defined once, as Tailwind breakpoints, and used through the variants.

```css
@theme {
  --breakpoint-*: initial;
  --breakpoint-medium: 37.5rem;
  --breakpoint-expanded: 52.5rem;
  --breakpoint-large: 75rem;
  --breakpoint-extra-large: 100rem;
}
```

| Breakpoint | Variant | Media query in a stylesheet |
| --- | --- | --- |
| Compact | none | none |
| Medium | `medium:` | `@media (min-width: 37.5rem)` |
| Expanded | `expanded:` | `@media (min-width: 52.5rem)` |
| Large | `large:` | `@media (min-width: 75rem)` |
| Extra-large | `extra-large:` | `@media (min-width: 100rem)` |

A stylesheet that needs a breakpoint writes one of these four queries exactly. No other width appears in a media query.

### 6.2 Rules

- **Mobile first.** Unprefixed styles are the compact layout. Larger breakpoints add to it: `grid-cols-1 expanded:grid-cols-2`.
- **No `max-width` queries** and no desktop-first overrides.
- **Media queries for the page scaffold, container queries for components.** A component placed in a 360px pane must look right whatever the window size.

```html
<section class="@container">
  <div class="grid gap-4 @md:grid-cols-2">…</div>
</section>
```

- Container query thresholds belong to the component, are written in rem, and are not system breakpoints.
- **Prefer intrinsic layout** to breakpoints: `flex-wrap`, `grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr))`, `minmax(0, 1fr)`, `clamp()` for widths.
- **DOM order is the compact reading order.** Reposition with grid or flex placement. Do not use `order` to move interactive elements.
- **No horizontal page scroll** at 320px.
- **Hide with care.** `display: none` removes content from everyone. If content is hidden at one size, it is reachable another way at that size.

### 6.3 Breakpoints in TypeScript

**[AM]** The CDK's `Breakpoints` constants (`XSmall`, `Small`, `Medium`, `Large`, `XLarge`, `Handset`, `Tablet`, `Web`) are Material 2 ranges: 600, 960, 1280, 1920. They do not match M3's breakpoints. **Do not use them.**

When logic must know the window size (to render a different navigation component, for example), use `BreakpointObserver` with the project's own queries, and turn the result into a signal:

```ts
import { BreakpointObserver } from '@angular/cdk/layout';
import { inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

const EXPANDED = '(min-width: 52.5rem)';

export function injectIsExpanded() {
  return toSignal(
    inject(BreakpointObserver)
      .observe(EXPANDED)
      .pipe(map((state) => state.matches)),
    { initialValue: false },
  );
}
```

- The four query strings live in `src/app/shared/utils/breakpoints.utils.ts` and nowhere else.
- Prefer CSS. Use script only when the DOM itself must differ, not to toggle a class that a media query could apply.
- The initial value is the compact layout, so the first render is the mobile one.

---

## 7. Component styling rules

### 7.1 Angular Material components

- **Use the component as provided.** Configure it through its inputs and its tokens.
- **Restyle through tokens only**: `mat.<component>-overrides`, under `:root` for the whole application (one file per component in `theme/material/components/`) or under `:host` in a feature component's stylesheet for that subtree.
- **Override values are system tokens.**
- **Never** target `.mat-mdc-*` or `.mdc-*` classes, use `::ng-deep`, set `ViewEncapsulation.None` to reach inside a component, or write `--mat-*` properties by hand.
- **Utilities on an Angular Material component only place and size its host**: margin, width, flex and grid placement. Not its colors, type, or shape.
- **Do not use the `color` input** (`color="primary"`). It has no effect in M3 themes **[AM]**.
- **Density** is `-5` in the root theme. Do not set density on individual components to make them smaller. A touch-first region raises it with the component density mixins ([spacing-and-density.md](./spacing-and-density.md#64-compact-and-comfortable)).
- Set a component's project-wide default configuration once through its injection token (for example `MAT_FORM_FIELD_DEFAULT_OPTIONS`), not on every instance.

```scss
@use '@angular/material' as mat;

:host {
  @include mat.list-overrides(
    (
      list-item-container-shape: var(--mat-sys-corner-small),
      active-indicator-shape: var(--mat-sys-corner-small),
    )
  );
}
```

### 7.2 Custom components

- Built on the foundations: color roles, type styles, spacing steps, shape steps, levels, state layers, motion tokens.
- **Match the nearest Angular Material component** in shape, surface role, type, and state behavior, so the two sit together.
- **Expose component tokens** (`--osa-<component>-*`) for what a parent may need to change, each with a system token fallback ([design-tokens.md](./design-tokens.md#62-custom-components-project)).
- **No outer margin.** The host fills the space its parent gives it.
- **All states**: hover, focus-visible, pressed, disabled, and those that apply of selected, error, loading.
- **Use the CDK** for behavior: overlay, focus trap, listbox, menu, drag and drop, live announcer. Do not hand-write focus management or positioning.
- The host is styled with `:host` and the `host` object of the component decorator, with class and attribute bindings.

### 7.3 Angular specifics

These restate the project's engineering rules where they touch styling.

- Bind classes with `[class.name]` or `[class]`, and styles with `[style.property]`. Do not use `ngClass` or `ngStyle`.
- Do not use inline `style` attributes or `[style]` bindings for foundation values. A dynamic value that must be set from script (a progress percentage, a measured size) is passed as a custom property: `[style.--osa-progress-value]="value()"`, and read in the stylesheet.
- Host bindings go in the `host` object, not in `@HostBinding`.
- Static images use `NgOptimizedImage`, with `width` and `height`.
- Component styles are encapsulated. Global styles are limited to the theme files.

---

## 8. Theme and document setup

```html
<html lang="en">
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light dark" />
  </head>
</html>
```

- **`<meta name="color-scheme">`** tells the browser which schemes the page supports before the stylesheet loads, which avoids a white flash in dark mode.
- **`color-scheme: light dark` on `html`**, in the theme file. It is set on the root so the page canvas, scrollbars, and native controls follow it.
- **Do not disable zoom.** No `maximum-scale` and no `user-scalable=no` in the viewport tag.
- **`lang`** is set on `html`.
- **Fonts**: Roboto at 400, 500, and 700, loaded with `display=swap`.
- **`body`** takes `surface`, `on-surface`, and body medium, from `theme/base/document.css`:

```css
@layer base {
  html,
  body {
    block-size: 100%;
  }

  body {
    margin: 0;
    background-color: var(--mat-sys-surface);
    color: var(--mat-sys-on-surface);
    font: var(--mat-sys-body-medium);
    letter-spacing: var(--mat-sys-body-medium-tracking);
  }
}
```

Theme switching, contrast, and runtime colors are in [theming.md](./theming.md).

---

## 9. Accessibility in code

The rules are in [accessibility.md](./accessibility.md). The habits that implement them:

- Start from the semantic element. Add ARIA only for what HTML cannot express.
- Every `img` has `alt`. Every icon-only button has a name. Every field has a `label`.
- Focus styles use `:focus-visible` and the focus indicator tokens.
- State is carried by attributes (`aria-expanded`, `aria-selected`, `aria-current`, `aria-invalid`, `disabled`), and styles select on those attributes.
- Reduced motion is handled next to each animation, by nesting the media query in the rule. Do not use a global rule that zeroes every duration: it makes some animations more abrupt and can stop code that waits for an animation to end.

```css
.drawer {
  transition: opacity var(--osa-sys-duration-short4) var(--osa-sys-easing-standard);

  @media (prefers-reduced-motion: no-preference) {
    transition:
      opacity var(--osa-sys-duration-short4) var(--osa-sys-easing-standard),
      translate var(--osa-sys-duration-medium4) var(--osa-sys-easing-emphasized-decelerate);
  }
}
```

- Surfaces that rely on tone or shadow carry a transparent 1px border for forced-colors mode.
- Targets are at least 24px, with 8px between small ones. A smaller visual gets a larger hit area.
- Run axe on every screen. It must report no violations.

---

## 10. Anti-patterns

| Anti-pattern | Why it is wrong | Do instead |
| --- | --- | --- |
| `color: #1a73e8` | Ignores the scheme, the mode, and the contrast level | A color role |
| `bg-blue-500`, `text-lg`, `rounded-2xl`, `shadow-md` | Tailwind defaults, outside the design system | The aliased utilities |
| `bg-[#fafafa]`, `p-[18px]`, `text-[13px]` | An arbitrary value where a token exists | The token, or add one properly |
| `dark:bg-…`, `@media (prefers-color-scheme: dark)` for colors | A second, parallel theme | `light-dark()` through tokens |
| `text-on-primary` on `bg-surface` | Breaks the pairing rule and contrast | The fill's own `on-` role |
| `font-size: 14px` | Skips the type scale and the user's font size | A type style |
| `margin-top` on children to space a stack | Spacing owned by the wrong element | `gap` on the parent |
| `margin-left`, `padding-right`, `left` | Does not mirror in right-to-left | Logical properties |
| `height: 40px` on a text container | Clips enlarged text | `min-block-size` and padding |
| `box-shadow: 0 2px 4px rgba(0,0,0,.2)` | A hand-made elevation | A level token |
| `z-index: 9999` | Fights the overlay container | The CDK overlay, or a local stacking context |
| `transition: all .3s ease` | Unnamed properties, non-token timing | Named properties with tokens |
| `outline: none` | Removes the focus indicator | The focus indicator tokens |
| `opacity: .38` for a disabled element with children | Fades everything, including nested content | `color-mix()` on the colors |
| `::ng-deep .mat-mdc-button { … }` | Private DOM that changes between versions | `mat.button-overrides` |
| `--mat-button-filled-container-color: red` written by hand | Unvalidated, and scattered | The `overrides` mixin |
| `color="primary"` on an Angular Material component | A Material 2 input with no effect | Tokens |
| `mat.define-theme`, `mat.m2-*`, `mat.button-theme($theme)` | Superseded theming APIs | `mat.theme` and `overrides` |
| `<div (click)="…">` | Not focusable, no role, no keyboard | `<button>` |
| `Breakpoints.Small` from the CDK | Material 2 breakpoints | The project's four queries |
| `max-expanded:hidden`, `@media (max-width: …)` | Desktop first | Mobile first |
| A new breakpoint, radius, or spacing value for one screen | Erodes the scales | Flexible layout, or a documented token |
| `--osa-sys-primary: var(--mat-sys-primary)` | A duplicate token | The official token |
| A token declared in the code and not in the docs | Nobody else knows it exists | Document it in the same change |
| `@apply` to build component classes from utilities | Hides the design system behind a private vocabulary | A component, or a stylesheet with tokens |
| `::-webkit-scrollbar` or `::selection` in a component | Global elements styled in two places | `theme/base/scrollbar.css` and `selection.css` |
| Icon-only button without a name | Invisible to screen readers | `aria-label` and a tooltip |
| Hover-only reveal of an action | Unreachable by touch and keyboard | Also on focus, and a persistent alternative |

---

## 11. Worked example

A status tile, built as a custom component because no Angular Material component fits.

Decisions, from the foundations:

| Aspect | Decision | From |
| --- | --- | --- |
| Surface | `surface-container-low` on a `surface` page | [elevation-and-depth.md](./elevation-and-depth.md#32-choosing-a-surface-role-project) |
| Shape | `corner-medium`, like a card | [shape-system.md](./shape-system.md#33-choosing-a-step-for-a-custom-element-project) |
| Elevation | None. Tone separates it. | [elevation-and-depth.md](./elevation-and-depth.md#44-rules-project) |
| Padding | `space200` | [spacing-and-density.md](./spacing-and-density.md#23-choosing-a-step-project) |
| Label | Title small, `on-surface-variant` | [typography.md](./typography.md#42-usage-in-this-project-project) |
| Value | Headline small at the emphasized weight, tabular figures | [typography.md](./typography.md#5-emphasized-styles) |
| States | It is a link, so hover, focus, and pressed | [interaction-and-motion.md](./interaction-and-motion.md) |

```ts
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-status-tile',
  imports: [RouterLink],
  templateUrl: './status-tile.html',
  styleUrl: './status-tile.css',
})
export class StatusTile {
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly link = input.required<string>();
}
```

```html
<a class="status-tile" [routerLink]="link()">
  <span class="status-tile__label">{{ label() }}</span>
  <span class="status-tile__value">{{ value() }}</span>
</a>
```

```css
:host {
  display: block;
}

.status-tile {
  position: relative;
  display: grid;
  gap: var(--osa-sys-space50);
  min-block-size: 36px;
  padding: var(--osa-status-tile-container-padding, var(--osa-sys-space200));
  border: 1px solid transparent;
  border-radius: var(--osa-status-tile-container-shape, var(--mat-sys-corner-medium));
  background: var(--osa-status-tile-container-color, var(--mat-sys-surface-container-low));
  color: var(--osa-status-tile-label-text-color, var(--mat-sys-on-surface));
  text-decoration: none;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: currentColor;
    opacity: 0;
    pointer-events: none;
    transition: opacity var(--osa-sys-duration-short2) var(--osa-sys-easing-standard);
  }

  @media (hover: hover) {
    &:hover::before {
      opacity: var(--mat-sys-hover-state-layer-opacity);
    }
  }

  &:focus-visible {
    outline: var(--osa-sys-focus-indicator-thickness) solid var(--osa-sys-focus-indicator-color);
    outline-offset: var(--osa-sys-focus-indicator-outer-offset);

    &::before {
      opacity: var(--mat-sys-focus-state-layer-opacity);
    }
  }

  &:active::before {
    opacity: var(--mat-sys-pressed-state-layer-opacity);
  }
}

.status-tile__label {
  font: var(--mat-sys-title-small);
  letter-spacing: var(--mat-sys-title-small-tracking);
  color: var(--mat-sys-on-surface-variant);
}

.status-tile__value {
  font: var(--mat-sys-headline-small);
  letter-spacing: var(--mat-sys-headline-small-tracking);
  font-weight: var(--mat-sys-label-large-weight);
  font-variant-numeric: tabular-nums;
}
```

What this shows: no literal color, size, radius, duration, or curve. A link element for navigation. A state layer in the content color. A focus ring from the tokens. A minimum target. Component tokens with system fallbacks. A transparent border for forced-colors mode. No outer margin. Text that can wrap and grow.

A parent places it, and may restyle it through its tokens:

```html
<div class="grid gap-4 medium:grid-cols-2 large:grid-cols-4">
  <app-status-tile label="Open orders" value="128" link="/orders" />
</div>
```

---

## 12. Automated checks

Lint runs on every change. It is a tool for the rules in this documentation. It adds no rule of its own.

### 12.1 Lint

`npm run lint` runs ESLint on `src/**/*.ts` and `src/**/*.html` (`eslint.config.js`), then Stylelint on `src/**/*.{css,scss}` (`stylelint.config.mjs`). It must pass before a change is finished.

Lint does not type-check templates or compile Sass. `npx ng build --configuration development` does, and it is run with the lint: a template that reads a property that does not exist, or a stylesheet that does not compile, fails there and nowhere earlier.

| Checked in | What fails |
| --- | --- |
| Stylesheets | A hex, named, or functional color. A px, rem, or em value for a font, letter spacing, line height, margin, padding, gap, or corner. A `box-shadow` that is not a level token. A transition or animation with `all`, a literal duration, or a literal easing. `outline: none`. A `z-index` of 1000 or more. Physical left and right properties and values. A hand-written `--mat-*` property. `!important`, id selectors, and `@apply`. |
| Stylesheets, selectors | `.mat-mdc-*` and `.mdc-*` classes, `::ng-deep`, and scrollbar or `::selection` styles outside `src/theme/base/` |
| Stylesheets, media queries | `max-width`, `prefers-color-scheme`, range notation, and a `min-width` that is not one of the four breakpoints |
| Templates and `host` classes | An arbitrary value for a foundation (`bg-[…]`, `p-[…]`, `text-[…]`). `dark:` variants. `max-*` and arbitrary breakpoint variants. Tailwind's built-in animations. Physical utilities (`ml-`, `pr-`, `left-`, `text-left`). A padding, margin, gap, or inset step outside section 3.3. A duration outside section 3.4. |
| Templates | The accessibility rules of `angular-eslint`: alternative text, labels, focusable and keyboard-operable handlers, valid ARIA. Also `mat-label`, the `color` input, inline styles, `ngClass`, `ngStyle`, a positive `tabindex`, and `img` without `ngSrc`. |
| TypeScript | The engineering rules in `CLAUDE.md` that a linter can see: inline `template` and `styles`, `standalone: true`, an explicit change detection strategy, `@HostBinding` and `@HostListener`, decorator inputs and outputs, `any`, `CommonModule`, `ViewEncapsulation.None`, and the CDK's `Breakpoints` |

Rules:

- **Fix the code, not the check.** No disable comments. The project has no comments.
- **An exception is a file-scoped override** in the config file, recorded in the table below with its reason.
- **A new mechanical rule in this documentation gets a lint rule in the same change**, when a linter can express it.

Exceptions recorded so far:

| File | Rule turned off | Reason |
| --- | --- | --- |
| `src/theme/material/_theme-colors.scss` | All of Stylelint | Generated by `ng generate @angular/material:theme-color` |
| `src/theme/material/components/*.scss` | The ban on `.mat-mdc-*` and `.mdc-*` selectors | The app-wide restyling in these files reaches parts of Angular Material components that have no token, such as a Hugeicons icon inside a button or a field. The ban stands everywhere else, so this folder is the only place such a selector can appear. |
| `src/theme/base/*.css` | The ban on scrollbar and `::selection` selectors | These files are where those styles live |
| `src/theme/vendor/*.css` | The ban on `!important` | A library that sets a style inline can only be overridden with it. Used once, to remove the stack scale hot-toast sets on each toast. |
| `src/theme/system/*.css` | The ban on hex colors | The semantic color tokens are declared here, and a token has to hold a value somewhere |
| `sidebar-nav.scss` | `outline: none` | The tree node is the focus stop, and its indicator is drawn on the row inside it |
| `sidebar-nav.html`, `labeled-field.html` | Click handlers need a key handler and a focusable element | The tree node handles the keyboard for its row. The label only forwards a pointer click to its field. |
| `src/app/core/theme/utils/material-theme-color/material-theme-color.utils.ts` | Unused variables, inferrable types, `prefer-const`, and an error thrown without its cause | The file is Angular Material's `theme-color` schematic, copied unchanged so the runtime scheme comes from the same code as the compiled one. It also keeps its license header and comments, the one exception to the rule that code has no comments. Do not format or edit it. |
| `features/component-deep-dive/directives/image-tooltip.ts` | The `app` prefix on a directive selector | The Selectors page teaches selector forms. This directive matches every `img` that has an `alt`, with the selector `img[alt]`, so it has no attribute of its own to prefix. |
| `features/component-deep-dive/components/accordion-toggler/accordion-toggler.ts` | A component selector must be an element | The Content projection page teaches a component placed on another element. Its selector is the attribute `appAccordionToggler`, which keeps the prefix. |

What lint cannot see, and a review must:

- Values inside a `mat.<component>-overrides` map or any other mixin argument.
- A Tailwind default that no longer exists (`bg-blue-500`, `text-lg`). It produces no style and no error.
- Whether a fill is paired with its own `on-` role, and whether the role suits the job.
- Anything about how the screen looks or behaves.

---

## References

- Angular Material, Theming: https://material.angular.dev/guide/theming
- Angular Material, Theming your components: https://material.angular.dev/guide/theming-your-components
- Angular CDK, Layout: https://material.angular.dev/cdk/layout/overview
- Tailwind CSS, Theme variables: https://tailwindcss.com/docs/theme
- Tailwind CSS, Responsive design and container queries: https://tailwindcss.com/docs/responsive-design
- MDN, CSS logical properties: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values
- MDN, Container queries: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries
- MDN, `prefers-reduced-motion`: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- MDN, `forced-colors`: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors
