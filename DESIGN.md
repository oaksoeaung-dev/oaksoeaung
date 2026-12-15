---
version: alpha
name: Oaksoeaung
description: A Material Design 3 system built on Angular Material tokens and a Tailwind theme mapped onto them.
colors:
  primary: "#4f5c90"
  on-primary: "#ffffff"
  primary-container: "#dde1ff"
  on-primary-container: "#374477"
  secondary: "#365e9e"
  on-secondary: "#ffffff"
  secondary-container: "#d7e3ff"
  on-secondary-container: "#184684"
  tertiary: "#295fa2"
  on-tertiary: "#ffffff"
  tertiary-container: "#d5e3ff"
  on-tertiary-container: "#004788"
  error: "#bf0031"
  on-error: "#ffffff"
  error-container: "#ffdad9"
  on-error-container: "#920023"
  surface: "#f9f9ff"
  on-surface: "#171c25"
  on-surface-variant: "#43474a"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#f0f3ff"
  surface-container: "#eaeefb"
  surface-container-high: "#e4e8f5"
  surface-container-highest: "#dee2ef"
  inverse-surface: "#2c313a"
  inverse-on-surface: "#ecf0fd"
  inverse-primary: "#b7c4ff"
  outline: "#73787a"
  outline-variant: "#c3c7ca"
  scrim: "#000000"
  shadow: "#000000"
typography:
  display-lg:
    fontFamily: Roboto
    fontSize: 57px
    fontWeight: 400
    lineHeight: 64px
    letterSpacing: -0.25px
  display-md:
    fontFamily: Roboto
    fontSize: 45px
    fontWeight: 400
    lineHeight: 52px
    letterSpacing: 0px
  display-sm:
    fontFamily: Roboto
    fontSize: 36px
    fontWeight: 400
    lineHeight: 44px
    letterSpacing: 0px
  headline-lg:
    fontFamily: Roboto
    fontSize: 32px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: 0px
  headline-md:
    fontFamily: Roboto
    fontSize: 28px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0px
  headline-sm:
    fontFamily: Roboto
    fontSize: 24px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: Roboto
    fontSize: 22px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: Roboto
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0.15px
  title-sm:
    fontFamily: Roboto
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: Roboto
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.5px
  body-md:
    fontFamily: Roboto
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.25px
  body-sm:
    fontFamily: Roboto
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.4px
  label-lg:
    fontFamily: Roboto
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: Roboto
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
  label-sm:
    fontFamily: Roboto
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
rounded:
  none: 0px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 28px
  full: 9999px
spacing:
  space0: 0px
  space25: 2px
  space50: 4px
  space75: 6px
  space100: 8px
  space125: 10px
  space150: 12px
  space175: 14px
  space200: 16px
  space250: 20px
  space300: 24px
  space400: 32px
  space450: 36px
  space500: 40px
  space600: 48px
  space700: 56px
  space800: 64px
  space900: 72px
motion:
  standard:
    duration: 300ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  standard-enter:
    duration: 250ms
    timingFunction: cubic-bezier(0, 0, 0, 1)
  standard-exit:
    duration: 200ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
  emphasized:
    duration: 500ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  emphasized-enter:
    duration: 400ms
    timingFunction: cubic-bezier(0.05, 0.7, 0.1, 1)
  emphasized-exit:
    duration: 200ms
    timingFunction: cubic-bezier(0.3, 0, 0.8, 0.15)
components:
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  navigation:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.label-md}"
  navigation-item:
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    height: 32px
  navigation-item-selected:
    backgroundColor: "{colors.secondary-container}"
    textColor: "{colors.on-secondary-container}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    height: 32px
  button-filled:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.sm}"
    height: 32px
  button-tonal:
    backgroundColor: "{colors.secondary-container}"
    textColor: "{colors.on-secondary-container}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.sm}"
    height: 32px
  fab:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.on-primary-container}"
    rounded: "{rounded.lg}"
  badge:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
  card:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
  dialog:
    backgroundColor: "{colors.surface-container-high}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.xl}"
  menu:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 4px
  menu-item:
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xs}"
    height: 32px
  snackbar:
    backgroundColor: "{colors.inverse-surface}"
    textColor: "{colors.inverse-on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xs}"
  tooltip:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.xs}"
  error-message:
    backgroundColor: "{colors.error-container}"
    textColor: "{colors.on-error-container}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xs}"
---

# Oaksoeaung Design System

## Overview

The UI follows Material Design 3 (M3), as described at https://m3.material.io/styles. Angular Material supplies the components and the M3 tokens (`--mat-sys-*`). Tailwind supplies the utility classes, and its theme is mapped onto those tokens.

How to read this file:

- The front matter records the value each token resolves to in the light scheme. It is a reference. Do NOT copy a hex color, a pixel size, or a curve from it into code.
- Code uses the class names given in the sections below. A token named `primary-container` in the front matter is `bg-primary-container` in a template.
- This file describes the theme as it exists in `src/theme/`. It does not ask for new theme variables. If a design needs something this file does not list, ask first.

How the theme is built:

- Tailwind's default theme is replaced in `src/theme/` by the M3 tokens that the Angular Material theme defines. Tailwind's own palette, type scale, radii, shadows, easings, and breakpoints do not exist in this project. Classes such as `bg-blue-500`, `text-white`, `text-lg`, `font-semibold`, `rounded-2xl`, `shadow-md`, and `md:flex` produce nothing.
- Style in templates with Tailwind utilities. Color, type, radius, shadow, easing, and breakpoint utilities take only the M3 names listed below.
- Do NOT use arbitrary values for color, typography, corner radius, spacing, or shadow, such as a hex color or a pixel font size in square brackets. Do NOT hard-code them in component styles either.
- The theme is one file per concern in `src/theme/`, in three folders:
  - `material/` holds the Angular Material theme in Sass: `material-theme.scss`, the entry that `angular.json` loads, the generated palettes in `_theme-colors.scss`, the shadow levels in `_elevation.scss`, and one file per Angular Material component in `components/`.
  - `tokens/` maps Tailwind's theme onto the M3 tokens, one CSS file per concern: `colors.css`, `states.css`, `typography.css`, `shape.css`, `elevation.css`, `motion.css`, `breakpoints.css`.
  - `base/` holds global element styles in `@layer base`: `document.css` for `html` and `body`, `scrollbar.css`, and `selection.css`.
- `src/styles.css` only imports Tailwind and the `tokens/` and `base/` files. Do NOT put theme variables or styles in `src/styles.css`.
- Do NOT add a value to a file in `src/theme/` unless it is an M3 token or an M3 value, and ask before adding one.
- Tokens switch between light and dark by themselves. Do NOT use `dark:` variants.
- The scheme comes from CSS `color-scheme`, which the theme reads through `light-dark()`. `html` defaults to `light dark`, which follows the system. `ThemeStore` (`core/theme/store/theme-store.ts`) sets it to `light`, `dark`, or back to `light dark` from the user's choice and remembers that choice in `localStorage` under `theme-mode`. An inline script in `src/index.html` applies a saved `light` or `dark` before the app loads, so the page never flashes the wrong scheme. It must use the same key as `ThemeStore`. The `ThemeSwitcher` in the app shell header is one `mat-icon-button` that shows the icon of the current mode and opens a compact menu of Light, Dark, and System. It takes the header's 32px icon button size, like the sidebar toggle, and its visually hidden text names the current mode. The menu is built with `@angular/cdk/menu` (`cdkMenu`, `cdkMenuGroup`, `cdkMenuItemRadio`) instead of `mat-menu`, because `mat-menu` fixes items at 48px and renders its panel in an overlay that a component's `:host` overrides cannot reach. It follows the Menu and Menu item rows of the custom elements table, opens 4px below the top bar, and fades and scales in from `scale-95` with `ease-standard-decelerate duration-250`, still under `motion-reduce`. Do NOT set `color-scheme` anywhere else.
- The user can replace the six seed colors at runtime. `ThemeCustomizer`, the palette icon button beside the `ThemeSwitcher`, opens a lazy-loaded `ThemeCustomizerDialog` with one native color input per seed. Each row is a 48px `label` holding the name, the hex value in `text-body-sm text-on-surface-variant`, and an `h-8 w-12 rounded-sm` swatch with an `outline` border. Save runs `core/theme/utils/theme-generator.utils.ts`, which passes the seeds to `core/theme/utils/material-theme-color/material-theme-color.utils.ts` and keeps only the color variables from the CSS it returns. That file is an unmodified copy of Angular Material's `theme-color` schematic (https://github.com/angular/components/blob/main/src/material/schematics/ng-generate/theme-color/index.ts). Do NOT edit or reformat it, and keep its comments and license header. `ThemeStore` sets the resulting `--mat-sys-*` colors on `html`. Nothing else may set them at runtime. The store remembers them in `localStorage` under `theme-color-scheme`, and the script in `src/index.html` applies them before the app loads, so it must use the same key. Saving the default seeds removes the overrides and returns to the compiled theme. The defaults in `core/theme/utils/theme-colors.utils.ts` must match the seed colors in `_theme-colors.scss`.

References:

- Styles: https://m3.material.io/styles
- Color roles: https://m3.material.io/styles/color/roles
- Type scale: https://m3.material.io/styles/typography/type-scale-tokens
- Applying type: https://m3.material.io/styles/typography/applying-type
- Spacing: https://m3.material.io/styles/spacing/overview
- Spacing tokens: https://m3.material.io/styles/spacing/tokens
- Breakpoints: https://m3.material.io/foundations/layout/breakpoints/overview
- Elevation: https://m3.material.io/styles/elevation/applying-elevation
- Elevation levels: https://m3.material.io/styles/elevation/tokens
- Shape: https://m3.material.io/styles/shape/corner-radius-scale
- Motion easing and duration: https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
- Motion springs: https://m3.material.io/styles/motion/overview/specs
- States: https://m3.material.io/foundations/interaction/states/state-layers
- Angular Material theming: https://material.angular.dev/guide/theming
- Tailwind theme: https://tailwindcss.com/docs/theme

## Colors

The scheme is generated from six seed colors: primary `#162456`, secondary `#3b63a3`, tertiary `#6e9ee5`, neutral `#eef2ff`, neutral variant `#f6fafd`, error `#ec003f`. The palettes live in `src/theme/material/_theme-colors.scss`. Each role also has a dark value there, and the role switches by itself.

Apply colors only in the pairs below. A fill and the content on it are a matched pair, and mixing pairs breaks contrast.

| Fill | Text and icons on it | Use for |
| --- | --- | --- |
| `bg-primary` | `text-on-primary` | The most prominent components: high-emphasis buttons and active states |
| `bg-primary-container` | `text-on-primary-container` | A standout fill against the surface for key components, such as a floating action button |
| `bg-secondary` | `text-on-secondary` | Less prominent components that need no immediate attention |
| `bg-secondary-container` | `text-on-secondary-container` | Recessive components: tonal buttons, filter chips, the selected state of a navigation item |
| `bg-tertiary` | `text-on-tertiary` | Small accents that need special emphasis without urgency, such as a badge |
| `bg-tertiary-container` | `text-on-tertiary-container` | A contrasting container that draws attention to one element, such as an input field |
| `bg-error` | `text-on-error` | Error states that must grab attention |
| `bg-error-container` | `text-on-error-container` | An error fill against the surface, such as a box holding error text |
| `bg-surface` | `text-on-surface` | The default background |
| `bg-surface-container-lowest`, `-low`, `bg-surface-container`, `-high`, `-highest` | `text-on-surface` | Containers such as cards, sheets, dialogs, and navigation areas. `bg-surface-container` is the default. The other four add hierarchy and nesting |
| `bg-inverse-surface` | `text-inverse-on-surface` | Elements that must contrast with the surrounding UI, such as a snackbar |

- Do NOT put an `on-` color on any fill other than its own. `text-on-primary` goes only on `bg-primary`.
- `container` roles are fills. Do NOT use a container color for text or icons.
- Primary is for the most important actions. Secondary is for elements that need less emphasis. Tertiary is for small accents that need special emphasis without urgency, such as a badge.
- Every role works with every color utility: `bg-`, `text-`, `border-`, `fill-`, `stroke-`, `outline-`, `ring-`, `decoration-`.
- On `surface` and every surface container, main text and icons are `text-on-surface`. Lower-emphasis text and icons are `text-on-surface-variant`.
- The usual page uses `surface` for the body area and `surface-container` for the navigation area. A region keeps the same color roles at every breakpoint.
- Overlapping areas and components use different surface roles so they read as separate.
- `text-primary` is for high-emphasis text and icons on a surface. `text-error` is for error text and icons.
- A link on a surface uses the primary color and is underlined.
- On `inverse-surface`, actionable text such as a text button uses `text-inverse-primary`.
- `border-outline` is for important boundaries. `mat-form-field` is the exception: its outline uses `outline-variant` at rest. Do NOT use it for dividers or for a component that holds several elements, such as a card.
- `border-outline-variant` is for dividers, decorative lines, and card borders. Do NOT use it as the only boundary of an interactive target unless the text or icon inside the target has 4.5:1 contrast.
- Do NOT use the add-on roles (`primary-fixed`, `primary-fixed-dim`, `surface-dim`, `surface-bright`, and the like) unless asked.
- `background`, `on-background`, `surface-variant`, `surface-tint`, `neutral10`, and `neutral-variant20` are in the theme only because Angular Material uses them internally. Do NOT use them in app code. Use the surface roles instead.

## Typography

The type scale has five roles, each in three sizes. Sizes below are font size / line height in px, for large, medium, small. The typeface is Roboto for every role.

| Role | Classes | Sizes | Use for |
| --- | --- | --- | --- |
| Display | `text-display-lg`, `-md`, `-sm` | 57/64, 45/52, 36/44 | Short, important text or numerals. The largest text on screen, best on large screens |
| Headline | `text-headline-lg`, `-md`, `-sm` | 32/40, 28/36, 24/32 | Short, high-emphasis text that marks a primary passage or an important region, such as a dialog headline |
| Title | `text-title-lg`, `-md`, `-sm` | 22/28, 16/24, 14/20 | Medium-emphasis text that stays short and divides secondary passages or regions, such as an app bar title or a category header |
| Body | `text-body-lg`, `-md`, `-sm` | 16/24, 14/20, 12/16 | Longer passages of text. `text-body-md` is the default and is already set on `body` |
| Label | `text-label-lg`, `-md`, `-sm` | 14/20, 12/16, 11/16 | Text inside components and very small text such as captions. Buttons use `text-label-lg` |

- Text takes exactly one type role class. The class sets size, line height, letter spacing, and weight together. Do NOT change size, line height, or letter spacing separately.
- Every style also has an M3 emphasized form: the same size, line height, and letter spacing at one weight step up. Write it as the role class plus one weight class:

| Style | Baseline weight | Emphasized weight | Emphasized classes |
| --- | --- | --- | --- |
| Display, headline, `title-lg`, body | 400 | 500 | `text-headline-sm font-medium` |
| `title-md`, `title-sm`, `label-sm` | 500 | 700 | `text-title-md font-bold` |
| `label-lg`, `label-md` | 500 | 700 | `text-label-lg font-label-lg-prominent`, `text-label-md font-label-md-prominent` |

- Use the emphasized form for a selected or active item, a primary action, an unread item, a badge, or a headline that needs editorial weight. Baseline is the default, and the two are used together.
- The only other weight change allowed is `font-medium` or `font-bold` for emphasis inside a passage.
- Display, headline, and `text-title-lg` text also takes `font-brand`. Every other role uses `font-plain`, which is the page default. Each role also has its own family class, such as `font-title-lg`, for the case where one role's font is overridden in the theme.
- Pick the heading element (`h1` to `h6`) for document structure and the type role class for appearance. The two are independent.
- A screen does not need all fifteen styles. Use the few that give clear hierarchy, and avoid neighbouring sizes that barely differ.
- Text color defaults to `text-on-surface`, with `text-on-surface-variant` as the lower-emphasis alternative.
- Numbers in tables and values that change often, such as clocks and counters, use tabular figures (`tabular-nums`).

### Text elements

Tailwind's base styles strip most element styling, so each element takes these classes. The typography page (`/typography`) shows every one of them.

| Element | Classes |
| --- | --- |
| Link `a` | `text-primary underline rounded-xs`, with `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary` |
| Inline `code`, `samp` | `bg-surface-container-high rounded-xs px-1` |
| `kbd` | `bg-surface-container-high border border-outline-variant rounded-xs px-1.5 text-label-md` |
| `mark` | `bg-tertiary-container text-on-tertiary-container rounded-xs px-0.5` |
| Spelling `u` | `underline decoration-wavy decoration-error` |
| `s`, `del` | `text-on-surface-variant` |
| Code block `pre` | `bg-surface-container-high rounded-md p-4 text-body-sm overflow-x-auto`, with `tabindex="0"` and the focus ring above |
| Terminal `pre` | `bg-inverse-surface text-inverse-on-surface`, otherwise like a code block |
| `ul`, `ol` | `list-disc` or `list-decimal`, then `list-[lower-alpha]`, `list-[lower-roman]`, or `list-[circle]` when nested, with `ps-6` and `flex flex-col gap-2` |
| `blockquote` | inside a `figure` with a `figcaption`; a plain quote takes `border-s-4 border-outline-variant ps-4` |
| `table` | inside an `overflow-x-auto` wrapper with `tabindex="0"`; `text-title-sm` header cells, `border-b border-outline-variant` rows, `tabular-nums` numbers, `text-end` numeric columns |
| `hr` | `border-outline-variant` |

- Keep `li` as a list item. A `flex` or `grid` class on an `li` removes its marker, so put a `div` inside the `li` to lay out its content.
- Prose blocks take `max-w-112` to keep lines near 60 characters.
- Angular removes whitespace that sits alone between two elements, as in `</s> <span>`. Write `&ngsp;` where that space must stay.

## Layout

### Mobile first

Every screen is designed and built for the compact window first, and larger windows are added on top of it.

- Design each screen at 360px wide before any larger size. It must be complete and usable there, with nothing cut off and no horizontal page scroll.
- Unprefixed classes are the compact layout. Add `medium:`, `expanded:`, `large:`, and `extra-large:` classes only to change that layout as the window grows, such as `grid-cols-1 expanded:grid-cols-2`.
- Do NOT write desktop-first styles: no `max-*` variants such as `max-expanded:`, and no `max-width` media queries in component styles or in `BreakpointObserver` queries. Detect a larger window with a `min-width` query, as the app shell does with `(min-width: 52.5rem)`.
- Put the DOM in the compact reading order. Larger windows reposition content with grid or flex placement, which keeps keyboard and screen reader order the same as the compact layout.
- Do NOT hide content or actions in the compact window. A larger window may reveal more, such as the `OnThisPage` right column, but the compact window keeps the same information in a compact form.
- Every interaction works by touch. Do NOT rely on hover alone to reveal content or actions, and keep the target sizes in Interaction states.

### Breakpoints

The responsive variants are the M3 breakpoints:

| M3 breakpoint | Width | Tailwind variant |
| --- | --- | --- |
| Compact | under 600px | none (the base styles) |
| Medium | 600–839px | `medium:` |
| Expanded | 840–1199px | `expanded:` |
| Large | 1200–1599px | `large:` |
| Extra-large | 1600px and up | `extra-large:` |

- Tailwind's default `sm:`, `md:`, `lg:`, `xl:`, and `2xl:` variants do not exist in this project.
- Use one pane below 840px, two panes from 840px, and up to three from 1600px. Two panes between 600px and 839px are allowed only for low-density content.
- A larger window reveals, divides, or repositions content. It does not just scale the same layout up.
- Keep text at 40–60 characters per line at every breakpoint.
- Swap a component for another across breakpoints only when the two do the same job.
- A long page lists its sections with the shared `OnThisPage` component (`shared/components/on-this-page`), which takes `PageSection` items (`id`, `label`) whose ids match the section ids on the page. It shows a `text-title-sm` "On this page" label. From `expanded:` the list sits in a `w-48` right column that is `sticky` at `top-18`, below the top bar, so it starts beside the first section and pins as the page scrolls. Below `expanded:` it sits under the page title and wraps.
- Each link is `relative block border-s border-outline-variant py-1.5 ps-4 text-body-md`, with its label in a `block truncate` span, so the 1px borders join into one guide line. A link is `text-on-surface-variant`. The active section is `text-primary font-medium`, with a 2px `primary` bar laid over the line: `before:absolute before:inset-y-0 before:-start-0.5 before:w-0.5 before:bg-primary`. The bar is a pseudo-element so the label does not shift, and the label truncates in its own span because `overflow: hidden` on the link would clip the bar. The active section is the last one whose top has passed 120px from the top of the window, or the last section once the page is scrolled to the bottom.
- Links use `scroll="manual"` and scroll on click with `ViewportScroller.scrollToAnchor`. A text `matButton` labelled "Back to the top", shown only in the right column, scrolls with `scrollToPosition([0, 0])`. Both scroll smoothly unless the user prefers reduced motion.

### Spacing

Spacing follows the M3 8dp scale, where `space100` is 8px and every other token is that base times its number over 100. Tailwind's numeric scale steps in 4px, so each M3 token is one Tailwind step:

| M3 token | Size | Tailwind step | M3 token | Size | Tailwind step |
| --- | --- | --- | --- | --- | --- |
| `space0` | 0 | `0` | `space200` | 16px | `4` |
| `space25` | 2px | `0.5` | `space250` | 20px | `5` |
| `space50` | 4px | `1` | `space300` | 24px | `6` |
| `space75` | 6px | `1.5` | `space400` | 32px | `8` |
| `space100` | 8px | `2` | `space450` | 36px | `9` |
| `space125` | 10px | `2.5` | `space500` | 40px | `10` |
| `space150` | 12px | `3` | `space600` | 48px | `12` |
| `space175` | 14px | `3.5` | `space700` | 56px | `14` |
|  |  |  | `space800` | 64px | `16` |
|  |  |  | `space900` | 72px | `18` |

- Padding, margin, gap, and inset take only the steps in this table: `p-4`, `gap-2`, `ms-6`. Do NOT use a step that is not in it, such as `p-7`, `gap-11`, or `p-px`.
- The main units are the multiples of 8px: steps `2`, `4`, `6`, `8`, `10`, `12`, `14`, `16`, `18`. The smaller and odd ones are nested units for the inside of a component.
- Width, height, and size may use any step of Tailwind's numeric scale, such as `size-12` for a 48px target.
- Put padding and gap on the parent container. Use margin only in page layout, or to add space beyond the parent's padding. Do NOT space child elements with their own margins.
- Leading and trailing edges use the logical utilities (`ps-`, `pe-`, `ms-`, `me-`), so they swap sides in right-to-left languages.
- Similar elements get the same spacing and size.
- Related elements sit closer together than unrelated ones, and an action sits next to the content it affects.
- Give the most important content the most space.

## Elevation & Depth

- Separate surfaces by tone first: give overlapping areas different surface roles. That is the M3 default.
- Add a shadow only when the background is busy or patterned, when an element floats above the content, or when an element lifts on interaction. Use as few elevation levels as possible.
- Shadows come from `shadow-1` to `shadow-5`, the five M3 elevation levels. An element at rest uses no shadow or `shadow-1` to `shadow-3`.
- The levels keep M3's order and use, but `src/theme/material/_elevation.scss` replaces Material's default shadows with softer ones through `mat.theme-overrides` on `level1` to `level5`. Each level is two layers: a tight contact shadow and a wide, faint ambient shadow with a negative spread, both growing with the level. Its `overrides` mixin is included in the `html` rule of `material-theme.scss`. A private `-shadow-color()` Sass function in that file gives the color: `shadow` mixed 40% with `primary` for a navy tint in light mode, and plain `shadow` in dark mode, where the opacity is several times higher so the levels stay visible on dark surfaces. Because Angular Material reads the same `--mat-sys-level*` tokens, its menus, date picker, dialogs, and elevated buttons take these shadows too. Change a shadow only there, and keep each level stronger than the one below it.
- `shadow-4` and `shadow-5` are reserved for interaction states such as hover and drag.
- Pick the resting level of the M3 component the element most resembles:

| Level | Class | Components at rest |
| --- | --- | --- |
| 0 | none | Filled and outlined cards, filled, tonal, and outlined buttons, chips, lists, tabs, a navigation rail, an app bar that is not scrolled |
| 1 | `shadow-1` | Elevated cards, buttons, and chips, banners, modal sheets, a modal navigation drawer |
| 2 | `shadow-2` | Menus, a navigation bar, a scrolled app bar, toolbars, rich tooltips |
| 3 | `shadow-3` | Modal dialogs, floating action buttons, search, date and time pickers |

- Hover or focus raises an element by one level.
- The theme menu in the app shell header is the one menu with no shadow. Tone alone separates it, like the floating sidebar.
- A scrim under a modal element uses `bg-scrim/32`.

## Shapes

- Corner radius comes from `rounded-none` (0), `rounded-xs` (4px), `rounded-sm` (8px), `rounded-md` (12px), `rounded-lg` (16px), `rounded-xl` (28px), `rounded-full`.
- One-sided shapes come from `rounded-xs-top`, `rounded-lg-top`, `rounded-lg-start`, `rounded-lg-end`, and `rounded-xl-top`.
- M3 also defines 20px (large increased), 32px (extra large increased), and 48px (extra extra large) steps. Angular Material does not ship them, so do not use them.
- Match the Angular Material component the element most resembles: `xs` for snackbar-like and tooltip-like elements, `md` for cards, `lg` for floating-action-button-like elements, `xl` for dialogs, `full` for avatars and pills, `sm` for buttons, navigation items, and other rows in a dense list.
- Do NOT put `lg`, `xl`, or `full` corners on an information-dense container, since large corners clip its content.
- A rounded element nested inside another does not reuse the outer radius. Its radius is the outer radius minus the padding between them, written with `calc()` from the outer token, such as `var(--mat-sys-corner-large)` minus 8px. This is the one allowed arbitrary radius.

## Motion

| Transition | Small or utility | Large or expressive |
| --- | --- | --- |
| Begins and ends on screen | `ease-standard duration-300` | `ease-standard duration-500` |
| Enters the screen | `ease-standard-decelerate duration-250` | `ease-emphasized-decelerate duration-400` |
| Exits the screen | `ease-standard-accelerate duration-200` | `ease-emphasized-accelerate duration-200` |

- A bare `transition` class already uses the standard easing at 200ms.
- A duration is one of the M3 duration tokens:

| M3 tokens | Classes | Use for |
| --- | --- | --- |
| Short 1 to 4 | `duration-50`, `duration-100`, `duration-150`, `duration-200` | Small, utility-focused changes |
| Medium 1 to 4 | `duration-250`, `duration-300`, `duration-350`, `duration-400` | Changes that cross a medium area of the screen |
| Long 1 to 4 | `duration-450`, `duration-500`, `duration-550`, `duration-600` | Large, expressive changes |
| Extra long 1 to 4 | `duration-700`, `duration-800`, `duration-900`, `duration-1000` | Ambient motion that no user input starts |

- Do NOT use a duration that is not in this table, such as `duration-75` or `duration-275`.
- Scale the duration with the area the transition covers.
- An exit is shorter than the matching enter.
- CSS cannot express the M3 emphasized curve for a transition that begins and ends on screen, so that case uses `ease-standard`, which is the fallback M3 names.
- Do NOT use a transition without easing.
- M3 Expressive also defines a spring system (motion physics) with spatial and effects springs. Its curves are not in the theme, so do not hand-write them. Ask before adding them.

## Components

### Angular Material components

- Use an Angular Material component whenever one exists for the job. Build a custom element only when none fits, and style it with the tokens above.
- The theme lives in `src/theme/material/material-theme.scss` and is defined with `mat.theme`.
- Change a system token with `mat.theme-overrides` in a partial in `src/theme/material/`, such as `_elevation.scss`, and include it in `material-theme.scss`. That file holds only the `html` rule with `color-scheme`, `mat.theme`, and those includes. Page styles for `html` and `body` live in `src/theme/base/document.css`.
- Do NOT style Angular Material's internal DOM or classes (`.mat-mdc-*`, `.mdc-*`), do NOT use `::ng-deep`, and do NOT set `--mat-*` component variables by hand.
- On an Angular Material component, Tailwind classes may only place and size the host: margin, width, and flex or grid placement.
- Use the M3 APIs only. Do NOT use the M2 ones (`mat.m2-*`, `mat.define-theme`, `mat.define-light-theme`, `mat.define-dark-theme`). The one exception is `mat.define-theme((density: (scale: N)))` passed straight to a `mat.<component>-density` mixin, which gives one component a density without changing the others.
- Keep `density: 0`. Ask before changing it, since smaller controls can fail accessibility.
- App-wide overrides for one Angular Material component live in `src/theme/material/components/`, one file per component. Each file is a Sass partial named after the Angular Material component it styles, such as `_form-field.scss` for `mat-form-field`, and holds that component's mixins under `:root`. `material-theme.scss` loads each file with `@use`, without the underscore or extension (`@use './components/form-field'`). Sass emits a used file's CSS before the `html` rule of `mat.theme`, so the `:root` selector is what lets the overrides win. `_form-field.scss` sets every `mat-form-field` to density -5, a 36px container, with `mat.form-field-density`. Its input text and label use `body-small` through `mat.form-field-overrides` with the `--mat-sys-body-small-*` tokens, the same role as the hint and error text below the field. Its vertical padding is the container height minus the `body-small` line height, halved, so the 16px text line stays centered in the field. Its outline is soft: `outline-variant` at rest and `outline` on hover, while focus and error keep Material's `primary` and `error`. This is allowed because the label and text inside have 4.5:1 contrast. Every `mat-form-field` is full width by default, from a `mat-form-field { width: 100% }` rule in `@layer base`, so a field fills its container without a class. The layer keeps Tailwind utilities stronger, so a width class such as `w-64` on one field still sets that field's width. Set a component's density this way, not by typing its density tokens into `mat.<component>-overrides`. At this density a `fill` field hides its floating label, so `app.config.ts` makes `outline` the default appearance through `MAT_FORM_FIELD_DEFAULT_OPTIONS`. Do NOT set `appearance` on a form field. `_button.scss` sets every `matButton` (text, filled, tonal, outlined, and elevated) to density -2, a 32px container, with `mat.button-density`, and gives all five a `corner-small` container shape through `mat.button-overrides`. At -2 Material drops the 48px touch target. `_datepicker.scss` is the one file whose overrides sit under an element selector instead of `:root`: it scopes `mat.icon-button-overrides` to `mat-datepicker-toggle`, so it shrinks only the date picker toggle and no other icon button. `_tooltip.scss` makes every `matTooltip` compact through `mat.tooltip-overrides`: `on-primary` text in `label-small` type on a `primary` container. It keeps Material's `corner-extra-small` shape. Tooltip padding and height are not tokens, so they stay at Material's values.
- To restyle Angular Material components inside one of our components, include the `mat.<component>-overrides` mixin (for example `mat.list-overrides`) under `:host` in that component's own `.scss` file. The variables then reach only that component's subtree. Do NOT put such overrides in `material-theme.scss`. The sidebar does this in `sidebar.scss`, for 32px list rows with 16px icons and 8px on each side, `body-medium` type, a `corner-small` active indicator, and a transparent tree.

### Custom elements

The `components` block in the front matter gives the roles a custom element takes when no Angular Material component fits:

| Element | Fill and content | Type | Corners |
| --- | --- | --- | --- |
| Page body | `bg-surface text-on-surface` | `text-body-md` | none |
| Navigation area | `bg-surface-container text-on-surface-variant` | `text-label-md` | none |
| Navigation group heading | no fill, `text-on-surface-variant` | `text-label-md` | none |
| Navigation item | no fill, `text-on-surface`, icons `text-on-surface-variant` | `text-body-md` | `rounded-sm` |
| Selected navigation item | `bg-secondary-container text-on-secondary-container` | `text-body-md font-medium` | `rounded-sm` |
| High-emphasis button | `bg-primary text-on-primary` | `text-label-lg` | `rounded-sm` |
| Tonal button | `bg-secondary-container text-on-secondary-container` | `text-label-lg` | `rounded-sm` |
| Floating action button | `bg-primary-container text-on-primary-container` | none | `rounded-lg` |
| Badge | `bg-tertiary text-on-tertiary` | `text-label-sm` | `rounded-full` |
| Card | `bg-surface-container text-on-surface` | by content | `rounded-md` |
| Dialog | `bg-surface-container-high text-on-surface` | by content | `rounded-xl` |
| Menu | `bg-surface-container text-on-surface p-1`, at least `min-w-40`, no shadow | by content | `rounded-sm` |
| Menu item | no fill, `text-on-surface`, `h-8 px-2 gap-2`, 16px icons `text-on-surface-variant`, `hover:bg-on-surface/hover`, focus ring inset with `focus-visible:-outline-offset-2`; the selected item adds `font-medium` and a trailing check icon | `text-body-md` | `rounded-xs` |
| Snackbar | `bg-inverse-surface text-inverse-on-surface` | `text-body-md` | `rounded-xs` |
| Tooltip | `bg-primary text-on-primary` | `text-label-sm` | `rounded-xs` |
| Error message | `bg-error-container text-on-error-container` | `text-body-md` | `rounded-xs` |

### Navigation sidebar

- The sidebar is the navigation area: `bg-surface-container`. From 840px it floats: it sits `p-2` in from the viewport edges as a `rounded-sm` card with no shadow, the same corner as its rows. Tone alone separates it from the page. The top bar is a lighter floating card: `bg-surface-container-low rounded-sm h-12`, inset `pt-2 pe-2` and stuck to the top. It is `sticky top-0` from 840px, and `fixed` with an `h-14` spacer below 840px, where Material's container stops sticky from working. The sidebar brand row is also `h-12`, so the logo and the toggle share a center line. Because the bar covers the top 56px, `ViewportScroller` uses a 72px offset and sticky page elements stick at `top-18`.
- It is `w-64` when open and collapses to a `w-12` rail of icons. On screens under 840px it is a modal `mat-sidenav` instead. The app shell renders Material's `mat-sidenav-container` only under 840px; from 840px the page sits in a plain flex row, so `sticky` works in pages.
- The floating frame and the page content change width together with `ease-standard duration-300`, and stay still under `motion-reduce`. The frame is the card width plus the inset: `w-68` open and `w-16` in the rail. When the sidebar collapses, it keeps its open content until the frame's width transition ends, so the labels slide out behind the card edge instead of vanishing; the app shell then switches the sidebar to the rail. When it opens, the open content appears at once and the growing frame reveals it.
- Each group sits inside `p-2`, with a `h-8` heading padded `px-2`. Rows are 32px (`h-8`) with no gap between them, so a rail item is a 32px square centered in the rail.
- Group headings are `text-label-md text-on-surface-variant`, lined up with the row icons. In the rail they become `sr-only`, and each group keeps an `h-8` heading slot, holding the divider that separates it from the group above. The icons therefore sit at the same height in the rail and in the open sidebar.
- Each group in the open sidebar is a flat `mat-tree` with `childrenAccessor`, which gives arrow-key navigation and the tree semantics. Do NOT use the deprecated `treeControl`, `MatTreeFlattener`, or `MatTreeFlatDataSource`. A nested tree needs `role="group"` wrappers, so use the flat form.
- Every navigation item has an icon at every depth. `icon` is required in `NavItem`. Each nested level adds a `border-s border-outline-variant` guide at `ms-3.5 me-2.5` before the row, so the guides join into continuous lines under the parent icon.
- Child rows enter with `animate.enter` and leave with `animate.leave`: they grow from `h-0` with `ease-standard-decelerate duration-250` and shrink back with `ease-standard-accelerate duration-200`, while fading. The timing classes are `motion-safe:`, so under reduced motion the rows appear and disappear at once. A row's content is a fixed `h-8` pinned to the top, so the growing row reveals it instead of squeezing it.
- Tree rows take `matRipple` with Material's default ripple color, the `on-surface` pressed state layer.
- In the rail, an expandable row opens the sidebar and expands that branch.

### Interaction states

- Hover, focus, pressed, and dragged states are a state layer: an overlay in the element's content color at the token opacity. Write it as an opacity modifier on the content color: `/hover`, `/focus`, `/pressed`, `/dragged`. For example, an element with no fill and `text-on-surface` content takes `hover:bg-on-surface/hover`.
- An element shows one state layer at a time.
- Disabled content uses `bg-on-surface/12` for the fill and `text-on-surface/38` for text and icons. Do NOT use any other opacity for it.
- A disabled element cannot be focused, pressed, or dragged, and shows no hover state.
- An element reached by keyboard shows a visible focus ring.
- An interactive target is at least 48 by 48 px. The exceptions are a row in a dense navigation list and an item in the compact theme menu, which are 32px high (`h-8`), a `matButton`, which is 32px high at density -2, and a `mat-form-field`, which is 36px high at density -5. No target is ever smaller than 24 by 24 px, the WCAG 2.5.8 minimum.

### Icons

- Every icon is a Hugeicons icon: `<hugeicons-icon [icon]="..." />` from `@hugeicons/angular`, with the icon imported by name from `@hugeicons/core-free-icons` (`import { Mail01Icon } from '@hugeicons/core-free-icons'`).
- Do NOT use `mat-icon`, Material Symbols, icon fonts, or inline SVG icons.
- Import each icon by name. Do NOT use `import * as` on the icon package.
- Leave `color` at its `currentColor` default so the icon takes the text color role of its container.
- An icon is 24px by default. In a navigation item or another dense row, and for a disclosure chevron, it is 16px (`size-4`). Size an icon with a `size-` class, which `hugeicons-icon` passes to its `svg`. Do NOT use the `size` input, since that writes a pixel value in the template.
- Inside a `mat-icon-button`, leave the icon unsized. Angular Material sizes any icon there to 24px and lines it up itself, and a `size-` class fights that and shifts the icon off center.
- To make an icon button smaller, use `mat.icon-button-overrides` in the component's `.scss`, scoped to the element that holds the button. The app shell's sidebar toggle uses `state-layer-size: 32px` and `icon-size: 16px` on its `header`, matching the sidebar rail items. Every `mat-datepicker-toggle` takes the same 32px state layer and 16px icon app-wide, from `src/theme/material/components/_datepicker.scss`, so it fits the 36px form field. Keep the 48px touch target.
- An icon-only button has visible or visually hidden (`sr-only`) text that names it.

### Scrollbar

- Every scrollbar in the app is styled globally by `src/theme/base/scrollbar.css`. Do NOT style scrollbars in components or templates.
- The thumb is `surface-container-highest` on a transparent track, so the scrollbar stays quiet next to the content. It is `on-surface` when the user prefers more contrast, which keeps at least 3:1 against the surface.
- Chromium and Safari use `::-webkit-scrollbar`: a 12px slot with a pill thumb that is 4px wide at rest and 8px on hover or drag, with no arrow buttons. The thumb grows by shrinking its transparent border, so the slot width never changes and layout does not shift.
- Firefox uses `scrollbar-width: thin` and `scrollbar-color`, applied only where `::-webkit-scrollbar` is unsupported. Setting either property disables `::-webkit-scrollbar` in Chromium, so do NOT set them outside that `@supports` block.
- Do NOT transition or animate scrollbar colors or sizes.
- Do NOT hide a scrollbar with `scrollbar-width: none` or `display: none` on a region that scrolls. A scrollable region that holds no focusable element takes `tabindex="0"` so keyboard users can scroll it.

### Text selection

- Text selection is styled globally by `src/theme/base/selection.css`. Do NOT style `::selection` in components or templates.
- Selected text is an active state, so it takes the primary family as a matched pair: `primary-container` fill with `on-primary-container` text. It is `primary` with `on-primary` when the user prefers more contrast.
- Always set the fill and the text color together. Do NOT use a translucent primary overlay, since it drops text below 4.5:1 in dark mode.

## Do's and Don'ts

- Do use an Angular Material component before building a custom one.
- Do pair every fill with its own `on-` color.
- Do separate surfaces by tone before reaching for a shadow.
- Do take every color, type style, radius, spacing step, shadow, easing, and duration from this file.
- Do ask when this file has no class for the job.
- Don't write a hex color, a pixel size, or a curve in a template or a component style.
- Don't use a Tailwind default name (`bg-blue-500`, `text-lg`, `rounded-2xl`, `shadow-md`, `md:`) or a `dark:` variant.
- Don't change font size, line height, or letter spacing apart from the type role class.
- Don't use a spacing step, a duration, or a corner radius that this file does not list.
- Don't add, rename, or remove a theme variable to make a design work.
- Don't style Angular Material internals, scrollbars, or `::selection` from a component.
