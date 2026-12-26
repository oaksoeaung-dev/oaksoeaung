# Design Review Checklist

Run this before merging any change that touches the interface. Each item links to the rule behind it. An item that cannot be ticked is either fixed or recorded as a deviation with a reason in the relevant file.

How to use it:

- For a small change, run the sections it touches, and always sections 1 and 2.
- For a new screen or component, run all of it.
- Copy the list into the pull request, tick what was checked, and write "n/a" where an item does not apply.

---

## 1. UI consistency

Reference: [design-principles.md](./design-principles.md#2-consistency), [design-tokens.md](./design-tokens.md)

- [ ] `npm run lint` passes, with no new exception. An exception is recorded in [implementation-guidelines.md](./implementation-guidelines.md#12-automated-checks).
- [ ] Every color, type style, radius, shadow, spacing value, duration, and easing curve comes from a token or an aliased utility. No literal values.
- [ ] No arbitrary utility values for a foundation (`bg-[#…]`, `p-[18px]`, `text-[13px]`, `rounded-[10px]`).
- [ ] No new token, breakpoint, radius, spacing step, or shadow was added to make this one design work. If one was added, it follows [the rules for adding tokens](./design-tokens.md#8-rules-for-adding-tokens) and is documented.
- [ ] The same component is used for the same job as elsewhere in the product.
- [ ] Similar elements have the same size, spacing, type style, and shape.
- [ ] An existing component or pattern was reused where one fits.
- [ ] Any deviation from Material 3 or from this documentation is recorded in the relevant file with its reason.
- [ ] Empty, loading, error, and ideal states are all designed. The loading state uses the indicator that [Loading states](./component-guidelines.md#loading-states) gives for that wait.
- [ ] The screen was reviewed with realistic content: long names, large numbers, no data, many rows.

## 2. Accessibility

Reference: [accessibility.md](./accessibility.md)

**Automated**

- [ ] The `ui-check` script passes for every route the change affects: axe reports no violations, the page does not scroll sideways, and the console is clean.

**Keyboard**

- [ ] The task can be completed with the keyboard alone.
- [ ] Focus order follows the visual and reading order.
- [ ] Every interactive element shows a visible focus indicator: 3px, `secondary`, with 3:1 contrast against what is around it.
- [ ] Focus is never trapped, except inside a modal surface, which closes with Escape.
- [ ] Opening a dialog, sheet, or menu moves focus into it. Closing it returns focus to what opened it.
- [ ] A composite widget (tabs, menu, radio group, toolbar) is one tab stop, with arrow keys inside.
- [ ] The focused element is not hidden behind a sticky bar or an overlay.
- [ ] There is a "Skip to main content" link.

**Screen reader**

- [ ] Native elements are used: `button`, `a`, `input`, `label`, `table`. No clickable `div`.
- [ ] The page has one `h1`, headings do not skip levels, and landmarks are present and labelled.
- [ ] Every icon-only control has an accessible name that describes its action.
- [ ] Every form field has a visible, associated label.
- [ ] Informative images have alternative text. Decorative images and icons are hidden.
- [ ] States are exposed: expanded, selected, checked, pressed, current, invalid, disabled, busy.
- [ ] Changes that happen without moving focus are announced.
- [ ] The DOM order matches the reading order.

**Perception**

- [ ] Small text has 4.5:1 contrast. Large text, icons, and control boundaries have 3:1.
- [ ] Nothing is communicated by color alone, by hover alone, or by motion alone.
- [ ] Works in light, dark, and high-contrast (`prefers-contrast: more`).
- [ ] Works in forced-colors mode: boundaries, focus, and icons stay visible.
- [ ] Works at 200% zoom and with a 200% default font size, with no clipping, overlap, or two-way scrolling.

**Operation**

- [ ] Every target is at least 24 by 24 px, with 8px or more between adjacent small targets.
- [ ] Every drag, swipe, or multi-point gesture has a single-click alternative.
- [ ] Nothing times out without warning. A snackbar with an action does not auto-dismiss.
- [ ] Content shown on hover also shows on focus, can be dismissed with Escape, and stays while pointed at.

## 3. Responsive layout

Reference: [responsive-layout.md](./responsive-layout.md)

- [ ] The work was done mobile first ([responsive-layout.md](./responsive-layout.md#11-mobile-first-project)). The compact layout was designed and built first, and is complete: nothing cut off, no horizontal page scroll at 320px, no action missing. The 320px screenshots from `ui-check` were looked at.
- [ ] The layout was checked at each breakpoint: below 600, 600 to 839, 840 to 1199, 1200 to 1599, and 1600 and above, and at widths between them.
- [ ] Only the four system breakpoints are used, as `min-width` queries in ascending order, each adding to the layout below it. No `max-width` queries.
- [ ] Larger windows reveal, divide, resize, reposition, or swap. They do not only stretch the compact layout.
- [ ] The number of panes suits the breakpoint: one below 840px, two from 840px, at most three from 1600px.
- [ ] Margins are 16px in compact windows and 24px from medium.
- [ ] Lines of text are 40 to 60 characters. Single-pane content is capped and centered in wide windows.
- [ ] Buttons and fields are not stretched across a wide window.
- [ ] Navigation uses the component for the breakpoint, with the same destinations, order, and labels in each.
- [ ] Reusable components adapt to their container, not to the window.
- [ ] Components are swapped only for functional equivalents.
- [ ] Logical properties are used, so the layout mirrors in right-to-left.
- [ ] A region keeps its color roles at every breakpoint.
- [ ] Density did not change automatically with the breakpoint.

## 4. Typography

Reference: [typography.md](./typography.md)

- [ ] Every text element uses exactly one type style from the scale.
- [ ] Size, line height, and tracking are not set separately. `font` and `letter-spacing` are applied together.
- [ ] The style matches the content's role: [the usage table](./typography.md#42-usage-in-this-project-project).
- [ ] The screen uses a small number of styles, with clear steps between levels.
- [ ] Emphasized weight is used only for selection, key actions, and key values.
- [ ] Heading elements follow the document structure, independent of visual size.
- [ ] No font size in px. No text smaller than label small.
- [ ] Text wraps. Truncation happens only where the full text is reachable.
- [ ] No fixed height on anything that holds text.
- [ ] Numbers in tables and changing values use tabular figures. Numeric columns are end-aligned.
- [ ] Links in text are underlined.
- [ ] Interface text is in sentence case.
- [ ] Text color is `on-surface` or `on-surface-variant` on surfaces, or the `on-` role of its fill.

## 5. Color

Reference: [color-system.md](./color-system.md)

- [ ] Every color is a role token. No hex, `rgb()`, or named color.
- [ ] Every fill is paired with its own `on-` role.
- [ ] Container roles are used only as fills, never for text, icons, or borders.
- [ ] `primary` marks the key action, and is not used for everything.
- [ ] Overlapping or nested surfaces use different surface roles, nested in one direction.
- [ ] `outline` is used for boundaries that matter, and `outline-variant` for dividers and decoration.
- [ ] No legacy or add-on roles (`background`, `surface-variant`, `surface-tint`, the fixed roles) without a recorded reason.
- [ ] No `dark:` variants and no `prefers-color-scheme` queries for color.
- [ ] Checked in light and dark.
- [ ] Errors use the `error` roles, with an icon and text.
- [ ] Any semantic color (success, warning, information) uses a defined four-role token set, with text or an icon beside it.
- [ ] Disabled elements use `on-surface` at the disabled opacities.
- [ ] A scrim is the `scrim` role at 32%, and appears only behind modal surfaces.

## 6. Shape, elevation, and spacing

Reference: [shape-system.md](./shape-system.md), [elevation-and-depth.md](./elevation-and-depth.md), [spacing-and-density.md](./spacing-and-density.md)

- [ ] Every corner radius is a step from the scale, matching the kind of element.
- [ ] Nested rounded elements use the outer radius minus the padding.
- [ ] Every element has one radius on all four corners, unless its shape has a reason listed in [shape-system.md](./shape-system.md#53-asymmetric-and-directional-shapes).
- [ ] An element set inside a rounded container is rounded too, and less than its container. No square box sits inside a rounded one ([shape-system.md](./shape-system.md#41-rounded-inside-rounded-project)).
- [ ] The primary action does not look like the secondary ones beside it.
- [ ] Dense containers do not use large or full corners.
- [ ] Surfaces are separated by tone first. A shadow is present only for a floating element, a busy background, or an interaction.
- [ ] Shadows are level tokens. Resting elements are at level 3 or below.
- [ ] No `z-index` of 1000 or more. Overlays use the CDK overlay.
- [ ] Every padding, gap, and margin is a step from the spacing scale.
- [ ] Spacing is set on the parent with `gap` and padding. Children have no margins. Components have no outer margin.
- [ ] The space around a group is larger than the space inside it.
- [ ] Elements align to shared edges.
- [ ] Controls are at the project density of `-5`. Custom components match those sizes. Text size is unchanged by density.
- [ ] A touch-first screen raises density to `0` for itself.

## 7. Components

Reference: [component-guidelines.md](./component-guidelines.md)

- [ ] The right component was chosen for the job: [the selection tables](./component-guidelines.md#3-choosing-a-component).
- [ ] A native element or an Angular Material component is used where one fits.
- [ ] The component matches its specification: size, padding, shape, color roles, type.
- [ ] There is one primary (filled) action on the screen, and button emphasis descends from it.
- [ ] Button labels are one to three words, in sentence case, and say what happens.
- [ ] A dialog has at most two actions, with the confirming one at the trailing edge and labelled with its effect.
- [ ] A dialog is used only for something that needs a decision now. Otherwise a snackbar or inline message.
- [ ] Form fields have visible labels, supporting text where needed, and error messages that say how to fix the problem.
- [ ] Required and optional fields are identified.
- [ ] A switch takes effect immediately. A setting that is saved with a form is a checkbox.
- [ ] A card is either one action or a container of actions, never both.
- [ ] An icon inside a labelled button or a FAB carries `matButtonIcon` and no size or margin classes.
- [ ] A text field or select sits in `app-labeled-field`, which puts a linked `label` above it. No `mat-label`. A `mat-select` binds `aria-labelledby` to the component's `labelId`.
- [ ] A select that needs a search, an option or value template, a richer group heading, or a footer uses `app-select`, with `multiple` for several choices, not an autocomplete or a hand-built panel.
- [ ] Every component was created with `ng g c` and has no inline `template` or `styles`.
- [ ] Icons are Hugeicons, imported by name, at a documented size (14px inside controls, 12px in badges, otherwise 16, 20, 24, 40, or 48px), in the content color, and hidden from assistive technology when decorative.
- [ ] Unfamiliar icons have a text label.
- [ ] Angular Material components are restyled only through `overrides` mixins, with system tokens as values.
- [ ] No selectors on `.mat-mdc-*` or `.mdc-*`, no `::ng-deep`, no hand-written `--mat-*` properties.
- [ ] No scrollbar or `::selection` styles outside `src/theme/base/`. No scrollable region hides its scrollbar, other than the collapsed sidebar rail.
- [ ] A custom component reads system tokens, exposes `--osa-<component>-*` tokens with system fallbacks, and has no outer margin.
- [ ] App-wide overrides, density exceptions, and new component tokens are recorded in [component-guidelines.md](./component-guidelines.md#5-recording-a-component-decision).

## 8. Interaction and motion

Reference: [interaction-and-motion.md](./interaction-and-motion.md)

- [ ] Every interactive element has enabled, hover, focus, pressed, and disabled states.
- [ ] Hover, focus, and pressed are state layers in the content color, at the opacity tokens.
- [ ] Selected, error, and loading states exist where they apply, each with a second cue besides color.
- [ ] Disabled elements cannot be focused or activated, and the reason is evident or stated.
- [ ] Every action gives feedback. A wait over 200ms shows progress.
- [ ] Content with a known layout loads behind a skeleton the first time, with a label that names what is loading. Content already on screen stays there while it refreshes, under a loading bar. No region shows both, and nothing flashes for a wait under 200ms ([component-guidelines.md](./component-guidelines.md#loading-states)).
- [ ] Destructive actions can be undone or are confirmed.
- [ ] Every transition uses a duration token and an easing token, and names its properties.
- [ ] Exits are shorter than entrances.
- [ ] Content does not shift when something loads. Space is reserved.
- [ ] Motion follows one of the transition patterns and is consistent with similar changes elsewhere.
- [ ] `prefers-reduced-motion` is respected: no movement, feedback intact.
- [ ] Nothing flashes, and nothing loops without a way to stop it.
- [ ] Hover effects are limited to devices that hover.

## 9. Documentation

Reference: [README](./README.md#keeping-this-documentation-current)

- [ ] A new or changed token is documented in [design-tokens.md](./design-tokens.md) and in its foundation file.
- [ ] A new pattern or component decision is documented in [component-guidelines.md](./component-guidelines.md).
- [ ] A deviation is marked **[Deviation]** with its reason.
- [ ] Anything decided that these files did not cover was added to them.

---

## Quick version

For a small change, the ten checks that catch most problems:

1. No literal colors, sizes, radii, shadows, or timings.
2. Every fill has its own `on-` color.
3. One type style per text element.
4. Works in a 320px window with no sideways scroll.
5. Works in dark mode.
6. Works with the keyboard, with a visible focus ring.
7. Every control has a name, and every field a label.
8. Targets are at least 24px, with space between them.
9. Hover, focus, pressed, and disabled states exist.
10. axe reports no violations.
