# Component Guidelines

How components are chosen, specified, and built: the shared principles, then each component's purpose, anatomy, variants, measurements, states, behavior, responsiveness, and accessibility.

Source labels are defined in the [README](./README.md#source-labels). Sizes are px, equal to dp in the M3 specification. Component specifications were read from m3.material.io on 2026-12-24. Angular Material values were read from version 22.3.5.

Related: every foundation file. This file applies them.

---

## 1. Component design principles

### 1.1 Foundations first

A component is an arrangement of foundation decisions. It has no colors, sizes, or curves of its own: it has color roles, type styles, spacing steps, shape steps, elevation levels, state layers, and motion tokens. If a component needs a value the foundations do not have, the foundation is extended first ([design-tokens.md](./design-tokens.md#8-rules-for-adding-tokens)).

### 1.2 Which component to build with [Project]

In this order:

1. **A native HTML element**, when it does the job: a link, a button, a checkbox.
2. **An Angular Material component**, when one exists for the purpose. It brings the keyboard behavior, the ARIA pattern, and the token wiring.
3. **A custom component on Angular CDK primitives** (overlay, focus trap, listbox, menu, drag and drop), when no Angular Material component fits.
4. **A fully custom component**, as a last resort, following the ARIA Authoring Practices pattern.

The project adopts Material 3's foundations, not its component set by obligation. Where a different component serves the product better than the Material one, use it, build it on the foundations, and record it here.

### 1.3 Baseline and Expressive [Project]

M3 Expressive (May 2025 onward) changed many component specifications and marked some baseline components and variants "no longer recommended". This project follows the baseline, as Angular Material implements it. The reasons are in [design-principles.md](./design-principles.md#12-baseline-not-expressive-project).

In each component below:

- **Specification** is the M3 baseline, with Angular Material's value where it differs.
- **Expressive** notes what M3 Expressive changed, so it is on record.
- Where M3 says a component is no longer recommended and the replacement is not available in Angular Material, the baseline component is still used, and that is stated.

### 1.4 One job per component

- Use the same component for the same job everywhere.
- Do not restyle one component to look like another. If a button must look like a link, it should be a link.
- Do not combine jobs. A list item is selectable, or it navigates, or it holds actions: one selection interaction per item **[M3]**.
- A component has no outer margin. Its parent places it.

### 1.5 What every component must define

Before a component is considered designed, all of these are answered:

| Aspect | Question |
| --- | --- |
| Purpose | What is it for, and what is it not for? |
| Anatomy | What are its named parts? |
| Variants | Which versions exist, and when is each used? |
| Sizes | Which sizes, and what is the target size? |
| States | Enabled, hover, focus, pressed, disabled, and selected, error, loading, or dragged where relevant |
| Content | What may go in it? Label length, wrapping, truncation, empty and overflow behavior |
| Behavior | What happens on interaction? What opens, closes, moves? |
| Responsiveness | How does it adapt to its container and to breakpoints? |
| Accessibility | Role, name, states, keyboard, focus, announcements |
| Tokens | Which system tokens does it read, and which component tokens does it expose? |

---

## 2. Shared specifications

These apply to every component unless its section says otherwise.

| Aspect | Specification | Defined in |
| --- | --- | --- |
| Hover, focus, pressed, dragged | A state layer in the content color at the state's opacity token | [interaction-and-motion.md](./interaction-and-motion.md#3-state-layers) |
| Focus indicator | 3px ring in `secondary`, 2px outside the element, or 3px inside for items in a container | [interaction-and-motion.md](./interaction-and-motion.md#5-focus-indicator) |
| Disabled | Content `on-surface` at 38%, filled container `on-surface` at 12%, no elevation, no state layer, not focusable | [interaction-and-motion.md](./interaction-and-motion.md#4-disabled-elements) |
| Target | At least 24 by 24 px, with 8px between small targets. The project runs at density `-5`. | [accessibility.md](./accessibility.md#6-target-size) |
| Size | The compact size in [the density table](./spacing-and-density.md#63-density-rules-for-this-project-project), not the M3 default | [spacing-and-density.md](./spacing-and-density.md#6-density) |
| Labels | Sentence case, `label-large` | [typography.md](./typography.md) |
| Icons | 24px, 14px inside icon buttons and labelled buttons, drawn in the content color | [iconography-and-imagery.md](./iconography-and-imagery.md) |
| Motion | Duration and easing tokens, with reduced-motion handling | [interaction-and-motion.md](./interaction-and-motion.md#7-duration-and-easing) |
| Text scaling | Containers grow with text. Nothing that holds text has a fixed height. | [typography.md](./typography.md#8-accessibility) |

**Reading the component sections.** Heights, state-layer sizes, and "Target 48 by 48 px" in the specifications below are Material 3's values at density `0`. They are kept so the specification can be compared with the source. What the project renders is the density `-5` size: a 28px button, a 36px text field, a 36px table row, a 32px tab, a 24px chip. The icon button is the one exception: it is 32px, set apart from the root density. Paddings, shapes, colors, and type are unchanged by density.

---

## 3. Choosing a component

### 3.1 Actions

| Need | Component |
| --- | --- |
| The single most important action on a screen, always reachable | FAB or extended FAB |
| The main action of a form, dialog, or section | Filled button |
| A secondary action beside a filled one | Tonal or outlined button |
| A low-priority action, or actions in a dialog, card, or snackbar | Text button |
| A common action with a familiar icon, in a bar or a row | Icon button |
| Navigation to another page | A link. Not a button. |
| Several related actions that do not all fit | A menu behind an icon button |
| A choice that filters or refines content | Filter chips |

### 3.2 Selection

| Need | Component |
| --- | --- |
| One or more of several options | Checkboxes |
| Exactly one of two to five visible options | Radio buttons |
| Exactly one of many options, or little space | A select (a menu on a text field) |
| One or several of many options that need a search, an option or value template, or a footer action | The project's select, `app-select`. See [Select with templates](#select-with-templates). |
| A setting that is on or off and takes effect immediately | Switch |
| On or off that is saved with a form | Checkbox |
| A choice between two to five views of the same content | A button toggle group (M3: connected button group) |
| Filtering a collection by attributes | Filter chips |
| A value in a range | Slider |
| A date | Date picker |

### 3.3 Communication

M3's distinction is by importance and whether action is required.

| Message | Component |
| --- | --- |
| Low importance, no action required, about something the app did | Snackbar |
| High importance, a decision required now | Dialog |
| Persistent information about a page or section | An inline banner: a container with a container color role |
| An error in a field | The field's error text |
| What an icon-only control does | Plain tooltip |
| Something is loading or in progress | Skeleton, loading bar, or progress indicator: see [Loading states](#loading-states) |
| A count or status on an icon | Badge |

### 3.4 Containment and supplementary content

| Need | Compact window | Larger windows |
| --- | --- | --- |
| A short list of actions for an element | Bottom sheet or menu | Menu |
| Supplementary content beside the main task | Bottom sheet | Side sheet, or a supporting pane |
| A focused task with several fields | Full-screen dialog | Basic dialog |
| Content on one topic, scannable in a collection | Card, or a list item | Card |
| A set of similar rows | List | List, or a table for data with columns |

### 3.5 Navigation

See [responsive-layout.md](./responsive-layout.md#4-navigation-across-breakpoints).

| Need | Component |
| --- | --- |
| Three to five top-level destinations, compact window | Navigation bar |
| Three to seven top-level destinations, medium and larger | Navigation rail |
| More destinations, or a hierarchy | Expanded navigation rail (in Angular Material, the sidenav) |
| Peer views inside one destination | Tabs |
| Fewer than three destinations | Tabs |
| The page's title and its one or two key actions | App bar |

---

## Actions

### Buttons

**Purpose [M3].** Buttons communicate the actions people can take. Used in dialogs, forms, cards, and toolbars.

**Do not use** for navigation to another page (use a link), or so many at once that hierarchy is lost. For additional actions consider chips, text links, icon buttons, or an overflow menu.

**Variants [M3].** Five color configurations.

| Configuration | Emphasis | Use |
| --- | --- | --- |
| Filled | Highest | The important, final action that completes a flow: Save, Confirm. Ideally one per page. |
| Tonal | High to medium | A lower-priority action that needs more weight than outlined: Next in a sequence |
| Elevated | Medium | Only where the button must separate from a patterned or busy background. Use sparingly. |
| Outlined | Medium | An important action that is not the primary one. Pairs with a filled button. Simple backgrounds only. |
| Text | Lowest | Low-priority actions, especially several options, and actions in dialogs, cards, and snackbars |

**Anatomy.** Container, label text, optional leading icon. Never two icons.

**Specification, baseline.**

| Property | Value |
| --- | --- |
| Height | 40px |
| Horizontal padding | 24px. 12px for a text button in Angular Material, 16px when it has an icon. M3 now recommends 16px for the small button and marks 24px as not recommended. **[Deviation]** This project uses 12px, and 8px for a text button: see [spacing-and-density.md](./spacing-and-density.md#63-density-rules-for-this-project-project), rule 9. |
| Icon | 20px, leading, 8px from the label |
| Shape | `corner-full`. **[Deviation]** The project uses `corner-small` (8px), the same as text fields. See [shape-system.md](./shape-system.md). The outlined button's 1px outline is the color of a text field's outline, not `outline-variant`, so the two match side by side. |
| Label | `label-large` |
| Outline (outlined) | 1px |
| Width | Fits the label. Never narrower than the label. |
| Target | 48 by 48 px |

| Configuration | Container | Label and icon | Elevation |
| --- | --- | --- | --- |
| Filled | `primary` | `on-primary` | Level 0 |
| Tonal | `secondary-container` | `on-secondary-container` | Level 0 |
| Elevated | `surface-container-low` (`surface` in Angular Material) | `primary` | Level 1 |
| Outlined | None | `primary` in Angular Material. `on-surface-variant` in the current M3 tokens. Outline: `outline` in Angular Material, `outline-variant` in current M3. **[Project]** `outline-variant`. | Level 0 |
| Text | None | `primary` | Level 0 |

M3 allows other role pairs, such as `tertiary` with `on-tertiary`, if the container and text have at least 3:1.

**States.** Shared specification. The state layer is the label color. Disabled M3 container opacity is 10% in the current tokens and 12% in Angular Material.

**Behavior.** Activates on release. A button that starts a long operation shows progress inside itself, in the label color with no track, and is not operable meanwhile.

**Responsiveness [M3].** Position by screen size: end-aligned below content in a compact window, beside content in a large one. A button may span the width of a compact window. Do not stretch buttons in large windows. Keep the same order at every size.

**Content [M3].** One to three words, sentence case, one line. Do not wrap or truncate. Start with a verb that says what happens.

**Accessibility.** A native `button`. Tab to focus, Space or Enter to activate **[M3]**. The accessible name matches the visible label. An enabled button has 3:1 against its background, measured from the container for filled, tonal, and elevated, and from the label for outlined and text **[M3]**. At 200% text the label still fits.

**Angular Material [AM].** `matButton` with `"text"` (default), `"filled"`, `"tonal"`, `"outlined"`, or `"elevated"`. Tokens: `mat.button-overrides`.

**Expressive.** Five sizes (32, 40, 56, 96, 136 px), a square shape option, toggle buttons, and a shape change on press and on selection. Not adopted.

### Icon buttons

**Purpose [M3].** A common, easily understood action shown as an icon, in app bars, toolbars, cards, and rows. Only a few at once.

**Do not use** for an action whose icon is not widely understood, or as a toggle for something with no selected state.

**Variants [M3].** Standard (lowest emphasis), outlined, tonal, filled (highest, use sparingly). Each can be a default button or a toggle.

**Specification, baseline.**

| Property | Value |
| --- | --- |
| Container and state layer | 40px |
| Icon | 24px |
| Target | 48 by 48 px |
| Shape | `corner-full`. **[Deviation]** The project uses `corner-small` (8px), so an icon button matches the button beside it. |

| Variant | Container | Icon |
| --- | --- | --- |
| Standard | None | `on-surface-variant` |
| Filled | `primary` | `on-primary` |
| Tonal | `secondary-container` | `on-secondary-container` |
| Outlined | None, with a 1px outline | `on-surface-variant` |

Toggle, unselected to selected **[M3]**: standard icon goes from `on-surface-variant` to `primary`. Filled goes from `surface-container` with `on-surface-variant` to `primary` with `on-primary`. A toggle uses the outlined icon when unselected and the filled icon when selected.

**Accessibility.** An accessible name that describes the action, never the icon. A tooltip on hover and focus with the same text **[M3]**. A toggle exposes `aria-pressed`. The icon has 3:1 against its background **[M3]**. Do not apply density by default **[M3]**.

**Angular Material [AM].** `matIconButton`. The state layer is 40px and the touch target 48px. Tokens: `mat.icon-button-overrides`.

**Project size [Project].** 28px state layer with a 14px icon, in every icon button. It is the height of a button. The reason and the mechanism are in [spacing-and-density.md](./spacing-and-density.md#63-density-rules-for-this-project-project).

**Expressive.** Five sizes, narrow and wide widths, square shape, shape change on selection. Not adopted.

### Floating action button

**Purpose [M3].** The most common or important action on a screen. It floats in front of content and stays on scroll. For constructive actions: create, compose, share.

**Do not use** for minor, destructive, or unclear actions, more than once on a screen, or on individual cards. A screen does not need one. If the action is unavailable, hide the FAB. It has no disabled state.

**Variants.** FAB (icon only) and extended FAB (icon and label, or label). Use the extended FAB when the icon alone is not clear or more emphasis is wanted.

**Specification, baseline.**

| Property | FAB | Extended FAB |
| --- | --- | --- |
| Size | 56 by 56 px. **[Deviation]** 40 by 40 px (`space500`) in this project, and 32 by 32 px (`space400`) for the small FAB. | 56px high, width fits content, 80px minimum. **[Deviation]** 40px high in this project. |
| Icon | 24px. 16px in this project, 14px in the small FAB. | 24px, 12px from the label. 16px in this project. |
| Padding | | 16px |
| Shape | `corner-large`. `corner-medium` in this project, `corner-small` for the small FAB. | `corner-large`. `corner-medium` in this project. |
| Label | | `label-large` |
| Margin from window edges | 16px | 16px |
| Container | `primary-container` | `primary-container` |
| Icon and label | `on-primary-container` | `on-primary-container` |
| Elevation | Level 3. Level 4 on hover. | Level 3. Level 4 on hover. |

Other color pairs are allowed: secondary and tertiary containers, and `primary`, `secondary`, `tertiary` with their `on-` roles. M3 no longer recommends the small (40px) FAB or surface-colored FABs.

**Behavior [M3].** Stays in place on scroll. An extended FAB may collapse to a FAB when scrolling down and expand when scrolling up. Appears by expanding from its center.

**Responsiveness [M3].** Compact and medium: bottom trailing corner. Expanded and larger: consider the top of the navigation rail, where it sits at level 0. Never in the upper half of a compact screen.

**Content.** FAB: a clear, simple icon. Extended FAB: one or two words, never wrapped or truncated.

**Accessibility.** An accessible name describing the action. For an extended FAB it starts with the visible label's words. Tab, then Space or Enter **[M3]**. Place it early in the focus order. It must not cover another control's focus indicator.

**Angular Material [AM].** `matFab`, with `extended` for the extended form, and `matMiniFab` for the small size. Tokens: `mat.fab-overrides`.

**Expressive.** A medium FAB (80px, 20px corners), a large FAB (96px), three extended sizes, and the FAB menu. Not adopted.

### Chips

**Purpose [M3].** Chips help people enter information, make selections, filter content, or trigger secondary choices. They appear in sets.

**Do not use** for a primary action (use a button), for a single option alone, or with single-select and multi-select sets mixed on one page.

**Variants.**

| Type | Use | Status in M3 |
| --- | --- | --- |
| Filter | Narrowing content by attributes. An alternative to checkboxes or a toggle group. | Current |
| Input | A piece of information the user entered, such as a recipient | Current |
| Assist | A smart or automated action | No longer recommended. M3 suggests an extra-small button. |
| Suggestion | A product-generated suggestion | No longer recommended |

**Specification, baseline.**

| Property | Value |
| --- | --- |
| Height | 32px |
| Shape | `corner-small` (8px) |
| Padding | 16px without an icon, 8px on a side with an icon |
| Gap between parts | 8px |
| Icon | 18px. Avatar 24px, circular. |
| Label | `label-large` |
| Gap between chips | 8px |
| Target | 48 by 48 px for each action |
| Outline | 1px `outline-variant` when unselected |

| State | Container | Content |
| --- | --- | --- |
| Unselected | None, outlined | `on-surface-variant` |
| Selected | `secondary-container`, no outline | `on-secondary-container` |
| Elevated | `surface-container-low`, level 1 | |

**Behavior [M3].** A filter chip toggles on tap and may show a leading check mark when selected. An input chip has a trailing remove icon. A set scrolls horizontally when space is short, or wraps.

**Content [M3].** 20 characters or fewer. Filter labels are category nouns, without negative phrasing.

**Accessibility [M3].** Role button. Single-select chips use the radio role. Tab to the set, arrow keys between chips, Space or Enter to select, Backspace or Delete to remove an input chip. The remove action has its own name. If a chip's interactivity is not evident, add a group label, or use `outline` for the border to reach 3:1. With many chips, offer a way to show all. Do not apply density by default.

**Angular Material [AM].** `mat-chip-listbox` with `mat-chip-option` for selection, `mat-chip-grid` with `mat-chip-row` for input, `mat-chip-set` with `mat-chip` for static chips. Tokens: `mat.chips-overrides`.

**Expressive.** 12px corners unselected and fully rounded when selected. Not adopted.

---

## Selection and input

### Text fields

**Purpose [M3].** Text fields let people enter text. Common in forms and dialogs.

**Variants [M3].** Filled and outlined. Filled is M3's default, and outlined is for where filled has low contrast against the background. Use one variant per form or page.

**[Project]** The project uses **outlined** fields. Forms in this product sit on surface containers, where a filled field's container has little contrast, and an outlined field keeps a 3:1 boundary on any surface. The filled appearance is not usable here at all: at density `-2` and below Angular Material hides the filled field's label, which at the project density of `-5` leaves the field with no visible label and no accessible name.

**[Deviation]** The field's outline at rest is neutral tone 80 (`#c6c6c7`) in light and tone 30 in dark, not `outline`. It is a product decision for a quieter form: softer than `outline`, and one step stronger than the `outline-variant` of cards and dividers, which was too faint to see around an empty field. It has about 1.7:1 against `surface`, which is below the 3:1 that WCAG 1.4.11 asks of a control's boundary, so the project's WCAG AA rule is knowingly not met for this one property. What still identifies the field: the label directly above it, the outline turning to `outline` on hover, and the 2px `primary` outline on focus. Error and disabled outlines are unchanged. Set in `src/theme/material/components/_form-field.scss`.

**[Deviation]** Focus follows the input of shadcn/ui, not Angular Material's 2px `primary` outline. The focused field keeps a 1px outline, in the project's focus indicator color, and gains a ring around it: `--osa-sys-focus-indicator-thickness` (3px) of the same color at 50% opacity. An invalid field has the same ring in `error` at 20%, focused or not, with its `error` outline. The ring is a CSS `outline` on the field's outline element, not a `box-shadow`, so it survives forced-colors mode. Its color fades in over `duration-short3`, and not at all under reduced motion.

**[Deviation]** The label sits **above** the field, outside the container. It does not rest inside the field and float, as Material 3 and Angular Material's `mat-label` do. A label above is always in the same place, never covers the value, leaves the placeholder free for an example, and suits the 36px field at the project density, where a floating label has little room. Do not use `mat-label` in a text field. Wrap the field in `app-labeled-field`, from `src/app/shared/components/labeled-field/`:

```html
<app-labeled-field class="w-72" label="Email">
  <mat-form-field>
    <input matInput type="email" [formField]="fields.email" />
    <mat-hint>Required</mat-hint>
  </mat-form-field>
</app-labeled-field>
```

The component takes the `label` text and reads the rest from the Angular Material control inside it: it links the label to the control's `id`, adds the asterisk when the control is required, dims the label when it is disabled, and turns it `error` while the control shows an error. For a control that is not an Angular Material form field control, pass its id as `inputId`.

**Selects.** A `label` can only name a native control, so `mat-select` needs one more step: bind its `aria-labelledby` to the component's `labelId`. Clicking the label then opens the select, which the component does through the control. The project uses `mat-select`, not a native `select` with `matNativeControl`.

```html
<app-labeled-field #plan class="w-72" label="Plan">
  <mat-form-field>
    <mat-select [aria-labelledby]="plan.labelId" [formField]="fields.plan">
      <mat-option value="team">Team</mat-option>
    </mat-select>
  </mat-form-field>
</app-labeled-field>
```

A select is a text field in every other respect: the same height, outline, corners, focus ring, hint, and error. Its value and its options are `body-medium`.

**The select dropdown [Project].** The panel is restyled from Angular Material's default, which is attached flush under the field with square top corners and 48px options. All of it is in `src/theme/material/components/_select.scss`.

| Part | Value |
| --- | --- |
| Panel | Floats `space50` (4px) from the field, as wide as the field. It looks the same whether it opens below the field or, when there is no room, above it. `surface` in light and `surface-container` in dark, a 1px `outline-variant` border, `corner-medium`, level 2, `space50` padding. |
| Option | 28px high (`space350`), `space100` inline padding, `corner-small`, `body-medium`. The 8px corner is the panel's 12px less its 4px padding. |
| Hover and keyboard focus | Angular Material's state layers in `on-surface` |
| Hover | A light fill and nothing else, `--osa-sys-option-hover-color`: `on-surface` at 6% in light and 10% in dark. Angular Material's 8% was found too grey by the product owner on 2026-12-25. |
| The option the arrow keys are on | A fill and nothing else, `--osa-sys-option-focus-color`: `on-surface` at 10% in light and 14% in dark. |
| Hover and keyboard together | As Angular Material does it: the option under the pointer and the option the arrow keys are on are both filled, and the keyboard's option does not follow the pointer. Showing only one of them was tried on 2026-12-25, by hiding the keyboard's option under the pointer, by a grey bar, and by tracking the last input used, and the product owner chose Angular Material's behavior over each. |
| Selected, single | A soft fill, `--osa-sys-selected-container` (`secondary-container` at 25% in light and 40% in dark), with the label in `on-secondary-container`, and a 14px check mark at the trailing edge in the same color. On hover, and while the arrow keys are on it, the hover or keyboard fill is laid over the soft fill. The check mark is the second cue besides color. For part of 2026-12-25 a 2px `primary` bar at the leading edge stood in place of the check mark; the product owner then asked for the check mark back and the bar removed, in every select, so `hideSingleSelectionIndicator` is no longer set. A tint of `primary` was tried first and looked grey, then `secondary-container` at 50% and 80%, which the product owner found too dark. Dark takes a stronger mix than light because 25% of it could hardly be told from the panel. `secondary-container` is the fill of the selected item in the sidebar too. In forced-colors mode the bar is the system's `Highlight`. Set in `_select.scss`. |
| Selected, multiple | A checkbox at the leading edge, `space100` from the label |
| Group label | `label-medium`, `on-surface-variant`, 28px high. Options are not indented under it. A 1px `outline-variant` divider separates one group from the next. |
| Disabled option | Angular Material's disabled treatment |
| Arrow | The Hugeicons down chevron, the same glyph as the sidebar's, at 14px in `on-surface-variant`, replacing Angular Material's filled triangle. It turns to point up while the panel is open. Angular Material does that turn itself, so the theme adds no rotation of its own: a second one makes the arrow spin a full turn and end pointing down. It follows the field's error and disabled colors. |

Two things to know when changing these styles. Angular Material has a separate rule for a panel that opens above its field, with square bottom corners, so the panel rule must be specific enough to beat it: check a select near the bottom of a short window. And the overlay is not inside `.cdk-overlay-container`: it is rendered as a popover beside its trigger, so a selector that starts from that container matches nothing.

### Select with templates

**[Project]** `app-select` (`src/app/shared/components/select/`) is the project's own select, built on the CDK's overlay and listbox, for what `mat-select` cannot draw. It looks and measures the same as `mat-select`: its field, panel, option, hover, keyboard, selected, group, and arrow values are the ones in the table above, read from the same tokens. The Advance select page under Form field in the sidebar shows every part of it.

**Use** when the options need a search field, a template for the option or for the chosen value, a group heading with more than its label, or a footer with an action. **Do not use** for a plain short list, of one choice or of several (use `mat-select`, with `multiple` for several).

**Anatomy.** It sits in `mat-form-field` inside `app-labeled-field`, as a text field does, and takes `[formField]`. The label names it with no further step, and `mat-hint` and `mat-error` describe it.

```html
<app-labeled-field class="w-72" label="Carrier">
  <mat-form-field>
    <app-select filter optionLabel="name" optionValue="code" [options]="carriers" [formField]="fields.carrier">
      <ng-template let-carrier [appSelectItem]="carriers">
        <span>{{ carrier.name }}</span>
        <span class="text-body-sm text-on-surface-variant">{{ carrier.detail }}</span>
      </ng-template>
    </app-select>
  </mat-form-field>
</app-labeled-field>
```

| Input | For |
| --- | --- |
| `options` | The list: plain values, objects, or, with `group`, groups that each hold a list |
| `optionLabel`, `optionValue`, `optionDisabled` | The name of the property to show, the property to store, and the property that disables an option. Without them the option itself is shown and stored. |
| `group`, `optionGroupLabel`, `optionGroupChildren` | Turns grouping on, and names the group's label and list properties (`label` and `items` when not given) |
| `multiple` | Holds several values. The value is then a list, empty when nothing is chosen, and not one value or `null`. |
| `placeholder` | Shown in `on-surface-variant` while there is no value |
| `filter`, `filterPlaceholder` | Adds a search field above the options, and its placeholder (`Search` when not given) |
| `emptyMessage` | The line shown when the search matches nothing (`No results found` when not given) |
| Target | The trigger is 24px high (`space300`) with a negative block margin, so the field keeps its height. At the height of its text it failed axe's target-size check beside the 24px action buttons. |
| Focus from outside | The host has `tabindex="-1"` and passes focus on to the trigger, so `focusBoundControl` of a signal form reaches it. |
| `actions` | None, one, or two icon buttons in the field, before the arrow. Each is a `SelectAction`: an `id`, a `label`, an `icon`, and an optional `disabled`. The type, `SelectActions`, takes no more than two. |

| Output | Emits |
| --- | --- |
| `actionActivated` | The `SelectAction` that was used. The select does nothing else with it: clearing the value, adding an option, or opening something is the page's work. |

| Template | Draws | Is given |
| --- | --- | --- |
| `appSelectItem` | The content of each option | The option, `selected`, `disabled` |
| `appSelectValue` | The chosen value in the field. With `multiple` it is drawn once for each chosen option. | The option |
| `appSelectGroup` | The group heading | The group, `label`, `count` |
| `appSelectFooter` | A row under the options, with a divider above it | What is typed in the search, and `close`, a function that closes the panel |

Bind the options to `appSelectItem`, `appSelectValue`, and `appSelectGroup` (`[appSelectItem]="carriers"`) so the template's variable has the option's type.

| Part | Value |
| --- | --- |
| Action buttons | Angular Material icon buttons at the in-field size, 24px with a 14px icon and `corner-small`, the size of an icon button in a text field's suffix. `space25` (2px) apart, `space100` (8px) from the value and from the arrow. The arrow stays at the field's trailing edge, where it is in every other select, and the value is cut short before the buttons. A select with no actions is unchanged. |
| Selected, single | The soft fill and the 14px check mark at the trailing edge, as in `mat-select`. The mark cannot be moved, replaced, or left out. An `indicator` input and an `appSelectIndicator` template did that until 2026-12-26, when the product owner asked for them to be removed. |
| Selected, multiple | As in `mat-select` with `multiple`: Angular Material's pseudo checkbox at the leading edge, `space100` from the label, the label in `on-secondary-container`, and no fill. Every option has the box, ticked or not. |
| Value, multiple | The chosen labels in the order of the list, separated by a comma, on one line that ends in an ellipsis. With a value template, each chosen option is drawn with it, with `space50` after each comma. |
| Search row | 28px high, a 14px search icon and the field in `body-medium`, a 1px `outline-variant` divider beneath it. It has no ring of its own: the caret shows where focus is. |
| Options | At most 256px high, then they scroll. A group heading stays at the top while its group scrolls. |
| An option with a template | Grows with its content. The template brings its own block padding beyond one line. |
| Panel | In a short window it shrinks to fit, 8px from the window's edge, and its options scroll. It opens with a 200ms fade and scale, and with none under reduced motion. |
| Forced colors | The chosen option is `Highlight` with `HighlightText`, and the option with focus has the system outline inside its edge. With `multiple` the checkbox shows the choice and the option is not highlighted. |

**Behavior.**

- A click, the label, Arrow Down, or Arrow Up opens it. Focus moves to the search field when there is one, and otherwise to the options.
- In the search, Arrow Down moves to the options and Enter chooses the first match that is not disabled. The search is empty again each time the panel opens.
- In the options, the arrow keys, Home, End, and typing a first letter move; Enter or Space chooses and closes.
- Escape, a click outside, and choosing close the panel. Escape and choosing return focus to the field. Tab closes it and moves on to the next control, as it does from a native select.
- With `multiple`, choosing ticks or unticks an option and the panel stays open, in the options and from Enter in the search. What was typed in the search stays too, and an option that the search hides keeps its tick. Escape, a click outside, or Tab closes the panel.
- A read-only select can be focused and read and does not open. A disabled one cannot be focused.
- An action button reports itself and does not open the panel. Used while the panel is open, it closes the panel first. Tab reaches the buttons after the field, in order.
- An action marked `disabled` stays in the Tab order, is announced as unavailable, and does nothing, so focus is not lost when a button such as Clear disables itself. When the whole select is disabled, its buttons are disabled and leave the Tab order.
- Give an action a `label` that says what it does, such as "Clear reviewer". It is the button's accessible name and its tooltip.
- Keep to actions on the field's own value: clear it, set it, add an option, refresh the list. A page-level action belongs in a button beside the field.
- The field counts as visited when the panel closes or when focus leaves the select as a whole, which is when a required error may show. Moving between the field and its action buttons does not count.

**Accessibility.** The field is a `button` with the combobox role, `aria-haspopup="listbox"`, `aria-expanded`, and `aria-controls`. The options are a listbox named by the field's label, each with `aria-selected`, and a group is a `group` named by its heading. With `multiple` the listbox has `aria-multiselectable`, and the checkbox is hidden from assistive technology, which reads `aria-selected`. The search field has a hidden label. The no-match line is a `status`. The panel is rendered as a popover beside the field, inside the page's landmark, as Angular Material's select panel is.

**Implementation notes.**

- The panel takes its position and width from the form field around it, and from itself when used alone.
- A button cannot sit inside the field's own `button`, so the action buttons are its siblings. The select is a three-column grid: the field's button spans all three as a subgrid, with the value in the first column and the arrow in the third, and the action buttons lie over it in the second. That keeps the arrow part of the field's button and at the trailing edge.
- The 24px size comes from `src/theme/material/components/_form-field.scss`, which applies the in-field icon button size to `app-select` as it does to a field's prefix and suffix.
- When Tab leaves the panel, the panel is made inert in the same step. It sits after the field in the document, and without this the browser would move focus into the closing panel and lose it.
- The selected and hover fills are separate layers, a background color and a background image, so a hovered selected option shows both.
- The option helpers are in `src/app/shared/utils/option.utils.ts`, and the Tab check in `src/app/shared/utils/focus.utils.ts`.

The arrow is the one icon that is not placed as a Hugeicons component: it sits inside Angular Material's own template, where a component cannot go. The theme paints it instead, using the icon's path as a CSS mask over the arrow's color.

| Label property | Value |
| --- | --- |
| Element | A `label` whose `for` matches the input's `id`. This is what names the field. The component sets it. |
| Type and color | `label-large`, `on-surface`. Disabled: `on-surface` at the disabled content opacity. Error: `error`, for as long as the field shows its error message. |
| Space to the field | `space75` (6px) |
| Required | An asterisk in `error` after the text, hidden from assistive technology, since the input itself is marked required. Explain it once per form, or with "Required" as supporting text. |
| Width | The wrapper sets the width. The field fills it. |

Hints, errors, prefixes, suffixes, and the counter stay inside `mat-form-field` and behave as specified below. **[Deviation]** Hint and error text has no side padding, so it starts at the field's leading edge, in line with the label above, and the counter ends at the trailing edge. Angular Material indents both by 16px to line up with a label inside the field, which this project does not have. Set in `src/theme/material/components/_form-field.scss`.

**Anatomy.** Container, label, input text, caret, optional leading icon, optional trailing icon, optional prefix and suffix, supporting text, optional character counter, and the outline or (filled) the active indicator.

**Specification, baseline.**

| Property | Value |
| --- | --- |
| Height | 56px |
| Shape | `corner-extra-small` (4px). Filled: top corners only. **[Deviation]** The project uses `corner-small` (8px), the corner of every 28px control. |
| Horizontal padding | 16px in Angular Material. M3's comparison table gives 12px baseline and 16px Expressive. |
| Icons | 24px |
| Outline | 1px, and 2px focused in Angular Material. The M3 baseline token is 3px focused. **[Project]** 1px in every state, with a ring on focus. |
| Space between stacked fields | 20px minimum, so supporting and error text does not shift the layout |
| Label resting, and input text | `body-large`. **[Deviation]** The project sets the input text, placeholder, prefix, and suffix to `body-medium` (12px), the same size as the label above the field and the rest of the compact UI. |
| Label floated, and supporting text | `body-small` |

| Part | Enabled | Hover | Focused | Error | Disabled |
| --- | --- | --- | --- | --- | --- |
| Outline | `outline`. **[Project]** neutral tone 80, tone 30 in dark | `on-surface`. **[Project]** `outline` | `primary`. **[Project]** the focus indicator color, 1px, with a 3px ring at 50% | `error`. **[Project]** with a 3px ring at 20% | `on-surface` 12% |
| Label | `on-surface-variant` | `on-surface` | `primary` | `error` | `on-surface` 38% |
| Input text | `on-surface` | | | `on-surface` | `on-surface` 38% |
| Supporting text | `on-surface-variant` | | | `error` | `on-surface` 38% |
| Leading icon | `on-surface-variant` | | | `on-surface-variant` | `on-surface` 38% |
| Trailing icon | `on-surface-variant` | | | `error` | `on-surface` 38% |
| Caret | `primary` | | | `error` | |
| Filled container | `surface-container-highest` in M3, `surface-variant` in Angular Material | | | | `on-surface` 4% |

**Behavior [M3].**

- The label is always visible. In M3 it rests centered and floats to the top when the field is focused or filled; in this project it sits above the field. Never truncated or wrapped.
- Supporting text is always visible, ideally one line.
- **[Project]** Supporting text and describing paragraphs are not written by default. A field, a section, a dialog, or a preview gets one only when the user needs it: to say why a control is disabled ("Choose a vendor company first"), to state something that matters before they act, or to explain a term or a choice that is hard to understand without it. "Optional", a restatement of the label, or a sentence about how the screen works is left out. The product owner asked for this on 2026-12-26, after the first form editor explained almost every field.
- An error message replaces the supporting text. It says how to fix the problem, and an error icon appears as a second indicator.
- Required fields are identified. See [accessibility.md](./accessibility.md#101-labels-and-instructions-wcag-131-332).
- A character counter appears when there is a length limit.
- A single-line field is not for long answers. A multi-line field grows with its content. On the web, a fixed-height text area that scrolls encourages longer answers.
- A read-only field says "read-only" in its supporting text.

**Responsiveness [M3].** Full width only in a compact window. In larger windows a field is bounded by columns, panes, or its container, and sized to its expected content.

**Accessibility [M3].** The accessible name is the visible label. Supporting text is exposed as a description. An error is announced. A counter states the current and maximum length. Label and input text have 4.5:1, and icons 3:1. A trailing icon button names its action: "Show password". Tab focuses a leading icon button first, then the field.

**Angular Material [AM].** `mat-form-field` with `matInput`, `mat-label`, `mat-hint`, `mat-error`, `matPrefix`, `matSuffix`. Appearance `fill` or `outline`. Set the project's default appearance once through `MAT_FORM_FIELD_DEFAULT_OPTIONS`, not on each field. Tokens: `mat.form-field-overrides`.

**Expressive (June 2026).** Rounded corners, 16px padding, no active indicator on the filled field, the label in `on-surface-variant` when focused, and a `surface-container` fill. M3's own pages disagree on the corner radius. Not adopted.

### Checkbox

**Purpose [M3].** Select one or more options from a list, turn a single item on or off within a form, or select a parent and its children.

**Do not use** for a single choice among several (radio buttons), or for a setting that applies immediately (switch).

**Specification.**

| Property | Value |
| --- | --- |
| Container | 18 by 18 px, 2px corners. **[Deviation]** The project's box is 16 by 16 px, beside the 12px label, and its edge sits on the edge of the content around it: the state layer hangs outside by 6px, so a checkbox lines up with the heading above it. Both are set in `src/theme/material/components/_checkbox.scss`, which sizes the checkbox in a multiple select the same. The project also uses `corner-extra-small` (4px) corners, and draws the check mark and the indeterminate dash at 80% of Angular Material's size, for a softer box with a lighter mark. Both are in `src/theme/material/components/_checkbox.scss`. |
| Outline, unselected | 2px, `on-surface-variant`. **[Deviation]** The project's box has the border of a text field: 1px, in neutral tone 80, tone 30 in dark. On hover it is `outline`, and while the box has focus it is the focus indicator color. The product owner asked for this on 2026-12-25, so that a checkbox and the field beside it in a form are drawn with one line. Until then the box was 1.5px in `on-surface-variant`. It is set in `src/theme/material/components/_checkbox.scss`, which gives the checkboxes inside a multiple select the same border. At rest the border has about 1.7:1 against the surface, below the 3:1 that WCAG 1.4.11 asks of a control's boundary. It is the same knowing exception as the text field's outline: see the deviation under [Text fields](#text-fields). The label beside the box, and the check mark once it is ticked, do not depend on the border. |
| State layer | 40px, circular |
| Target | 48 by 48 px |

| State | Unselected outline | Selected container and icon |
| --- | --- | --- |
| Enabled | `on-surface-variant`. **[Project]** neutral tone 80, tone 30 in dark | `primary`, `on-primary` |
| Hover, focus, pressed | `on-surface`. **[Project]** `outline` on hover, the focus indicator color on focus | `primary`, `on-primary` |
| Error | `error` | `error`, `on-error` |
| Disabled | `on-surface` 38% | `on-surface` 38%, icon `surface` |

The adjacent label is `on-surface` and does not change with state.

**Behavior [M3].** The label toggles the box as well as the box. A parent with some children checked is indeterminate. Checking an indeterminate parent checks all children.

**Accessibility.** A native checkbox, toggled with Space. The label is its name. Indeterminate is exposed as mixed. Do not apply density by default **[M3]**.

**Angular Material [AM].** `mat-checkbox`. Tokens: `mat.checkbox-overrides`.

### Radio button

**Purpose [M3].** A single selection from a list, with every option visible.

**Use** for five or fewer options. With more, or little space, use a select. **Do not** nest radio buttons.

**Specification.** Icon 20px. State layer 40px. Target 48 by 48 px. Unselected `on-surface-variant` (`on-surface` on hover, focus, press). Selected `primary`. Disabled `on-surface` at 38%. Label `on-surface`.

**[Deviation]** The project's radio is drawn like its [checkbox](#checkbox), so the two sit together in a form: a 16px circle with an 8px dot, beside the 12px label, and a 28px state layer (`space350`). Its circle sits on the edge of the content around it, with the state layer hanging outside. Unselected, it has the border of a text field: 1px, in neutral tone 80, tone 30 in dark, `outline` on hover and press, and the focus indicator color while it has focus. That border has about 1.7:1 against the surface, the same knowing exception as the text field's outline: see the deviation under [Text fields](#text-fields). It is set in `src/theme/material/components/_radio.scss`. Angular Material has no token for the size of the circle or the width of its ring, so the file sets them on the radio's own elements. The same file shows the focus ring only while the radio matches `:focus-visible`, so a click or a tap on the radio or on its label leaves no ring: Angular Material draws it on any focus, where its checkbox and every other control show it for the keyboard only.

**[Project]** The group has a visible label above it, in `label-large`, and the group refers to it with `aria-labelledby`. An option may carry a second line in `body-small` and `on-surface-variant` that says what it means. A disabled option says why in its label.

**Behavior [M3].** Options are stacked vertically. A group cannot be deselected once selected, so offer a "None" option or a "Clear selection" action when no choice is valid. M3's guidelines say one option should be preselected, while its accessibility page allows none. **[Project]** Preselect an option only when there is a safe, likely default. Otherwise start with none selected and validate.

**Accessibility [M3].** A radio group labelled by its title. Each radio is named by its label. Tab enters the group at the selected radio, or the first if none. Arrow keys move and select, wrapping. Space selects the focused radio.

**Angular Material [AM].** `mat-radio-group` with `mat-radio-button`. Tokens: `mat.radio-overrides`.

### Switch

**Purpose [M3].** A setting or standalone option that is on or off and takes effect immediately, with no save step.

**Do not use** for opposing options such as list and map views (a toggle group), for several related options (checkboxes), for a choice that needs saving (checkbox), or as a call to action (button).

**Specification.**

| Property | Value |
| --- | --- |
| Track | 52 by 32 px, `corner-full`, 2px outline when unselected |
| Handle | 16px unselected, 24px selected or with an icon, 28px pressed |
| Icon | 16px, optional |
| State layer | 40px |
| Target | 48 by 48 px |

| Part | Selected | Unselected |
| --- | --- | --- |
| Track | `primary` | `surface-container-highest`, outline `outline` |
| Handle | `on-primary` | `outline` |
| Handle on hover, focus, press | `primary-container` | `on-surface-variant` |

**Content [M3].** Always paired with a label that says what happens when the switch is on. No text inside the switch. Icons, if used, show on and off unambiguously: a check and a cross.

**Accessibility.** Role switch, named by its label. Tab to focus, Space or Enter to toggle **[M3]**. Do not apply density by default.

**Angular Material [AM].** `mat-slide-toggle`. Tokens: `mat.slide-toggle-overrides`.

### Date pickers

**Purpose [M3].** Select a date or a range of dates.

**Variants [M3].**

| Variant | Use |
| --- | --- |
| Docked | A text field that opens a calendar below it. For medium and larger windows. |
| Modal | A calendar in a dialog. For compact windows. Full-screen for a range. |
| Modal date input | Typing the date in a dialog. For dates far in the past or future, such as a date of birth. |

**Specification.**

| Property | Docked | Modal |
| --- | --- | --- |
| Width | 360px | 360px (328px for date input) |
| Shape | `corner-large` | `corner-extra-large` |
| Container | `surface-container-high`, level 3 | `surface-container-high`, level 3 |
| Date cell | 48px, 40px state layer | 48px target, 40px container |

Selected date: `primary` with `on-primary`. Today: a 1px `primary` outline and `primary` label. Other dates `on-surface`. Dates outside the month `on-surface` at 38%. Range: `secondary-container` with `on-secondary-container`. Date labels `body-large`.

**Behavior [M3].** The user can always type the date as well as pick it. Confirm or cancel closes a modal picker. Do not scale the picker up in larger windows.

**Accessibility [M3].** Each input is a tab stop, and the calendar icon is the entry to the picker. Format the date after Enter or blur, never while typing, and accept dashes, slashes, dots, and spaces. The field's supporting text gives the expected format. Targets are 48px. Do not increase density. Page Up and Page Down change month, with Shift they change year, and Home and End move within the month. The grid has the grid role and weekdays are column headers. Date labels are read in full.

**Angular Material [AM].** `mat-datepicker` with `matDatepicker` on an input, and `mat-date-range-input` for ranges. `touchUi` gives the modal form. The calendar is `corner-large`, or `corner-extra-large` in touch mode, on `surface-container-high`. Density does not affect it. Tokens: `mat.datepicker-overrides`.

### Sliders

**[M3]** Select a value, or a range, from a continuous or stepped range. The change takes effect immediately. **[AM]** `mat-slider`. Specifications were not researched in detail. Read the M3 slider page before designing with one.

---

## Navigation

### App bar

**Purpose [M3].** Shows the page's label, navigation controls, and one or two essential actions at the top of a page. M3 renamed the "top app bar" to "app bar".

**Do not use** for many actions (use a toolbar). Avoid an overflow menu in the app bar where possible.

**Variants.** Small (64px) is current in baseline and Expressive. Baseline medium (112px) and large (152px) are no longer recommended by M3, which replaces them with flexible versions.

**[Project]** Use the small app bar.

**Specification, small.**

| Property | Value |
| --- | --- |
| Height | 64px. Angular Material's toolbar is 64px, and 56px in a compact window. |
| Width | The full width of the window or pane. Do not round its corners. |
| Leading and trailing space | 4px, with 48px icon button targets |
| Icons | 24px. Avatar 32px. |
| Title | `title-large`, `on-surface` |
| Subtitle | `label-medium`, `on-surface-variant` |
| Leading icon | `on-surface`. Trailing icons `on-surface-variant`. |
| Container at rest | `surface`, level 0 |
| Container when content has scrolled under it | `surface-container` |

**Behavior [M3].** At rest the bar has the color of the page. When content scrolls beneath it, it takes a contrasting fill. M3's guidance says the separation is a color fill and not a drop shadow, although its token for the scrolled state is level 2. **[Project]** Use the color change only. The bar may stay fixed, or hide on scroll and return.

**Responsiveness [M3].** Trailing actions may collapse into an overflow menu in smaller windows and reappear in larger ones. Mirrors in right-to-left layouts.

**Content [M3].** A brief title that names the page. Do not truncate it. The most-used action sits nearest the leading side.

**Accessibility.** The bar is the `banner` landmark when it is the page's header. The title is the page's `h1`, or matches it. Icon buttons are named by their action. Initial focus goes to the leading button **[M3]**.

**Angular Material [AM].** `mat-toolbar`. Its container is `surface`. The color change on scroll is implemented by the application. Tokens: `mat.toolbar-overrides`.

### Navigation bar

**Purpose [M3].** Movement between three to five top-level destinations of equal importance, at the bottom of compact and medium windows.

**Do not use** on desktop (use a rail), for fewer than three destinations (use tabs), for more than five, or together with a navigation rail.

**Specification.**

| Property | Baseline | Flexible (Expressive) |
| --- | --- | --- |
| Height | 80px | 64px |
| Active indicator | 64 by 32 px, `corner-full` | 56 by 32 px |
| Icon | 24px | 24px |
| Label | `label-medium` | `label-medium` |
| Container | `surface-container` | `surface-container` |
| Active indicator color | `secondary-container` | `secondary-container` |
| Active icon | `on-secondary-container` | `on-secondary-container` |
| Active label | `on-surface` | `secondary` |
| Inactive icon and label | `on-surface-variant` | `on-surface-variant` |

M3 marks the baseline bar as no longer recommended in favor of the flexible one.

**Behavior [M3].** One destination is always active. The active one shows a filled icon and the indicator. Selecting the active destination again scrolls to the top. No swiping between destinations. The bar may hide on scroll, never while a screen reader is active.

**Content [M3].** Every item has a label of one or two words. Do not wrap, truncate, or shrink labels.

**Accessibility.** A `nav` landmark. The current item has `aria-current="page"`. Tab moves between items, Space or Enter selects **[M3]**. Icons have 3:1 against the container.

**Angular Material [AM].** No navigation bar component exists. **[Project]** It is a custom component, built to the flexible specification (64px), since it is new work and the replacement is fully specified. Its tokens are `--osa-nav-bar-*`.

### Navigation rail

**Purpose [M3].** Movement between three to seven top-level destinations on the leading edge of medium and larger windows.

**Variants [M3].** The collapsed rail shows icons with labels beneath. The expanded rail shows icons with labels beside them and can reveal more or secondary destinations. The expanded rail is standard (beside the content) or modal (over the content, opened from a menu icon). M3 marks the baseline rail as no longer recommended, replaced by these.

**Specification.**

| Property | Collapsed | Expanded |
| --- | --- | --- |
| Width | 96px (80px narrow) | 220px minimum, 360px maximum |
| Item | Indicator 56 by 32 px, icon 24px, 4px to the label | Indicator 56px high, icon 24px, 8px to the label, 16px padding |
| Label | `label-medium` | `label-large` |
| Container | `surface`, level 0 | `surface`, level 0. Modal: `surface-container`, level 2, `corner-large`. |
| Active indicator | `secondary-container`, `corner-full` | Same |
| Active icon | `on-secondary-container` | Same |
| Inactive icon and label | `on-surface-variant` | Same |

The target spans the full width of the rail even where the indicator is narrower.

**Behavior [M3].** A menu button at the top toggles collapsed and expanded, and the page content reflows. A FAB may sit at the top, at level 0. Destinations stay fixed while content scrolls. Never show a rail and a navigation bar together.

**Content [M3].** Every item has a label, ideally one word. Never truncate or shrink it.

**Accessibility.** A `nav` landmark with `aria-current="page"` on the current item. Tab or arrow keys between items, Space or Enter to select **[M3]**. A modal rail traps focus and closes on Escape and on the scrim.

**Angular Material [AM].** `mat-sidenav` in a `mat-sidenav-container`, with `mode="side"` for the standard form and `mode="over"` for the modal form. **[Project]** The Sidebar component below is built on it.

### Sidebar

**[Project]** The project's primary navigation component. It is the project's form of M3's navigation rail: an expanded rail that collapses to a rail of icons, and a modal expanded rail in small windows. Its design was modelled on the sidebar components of shadcn/ui and PrimeNG, and the frame around it (a top bar across the full width, the sidebar beneath it) on the Supabase dashboard. It is built on Angular Material: `mat-sidenav` for the panel and `mat-tree` for the navigation.

**Purpose.** Movement between the product's destinations, with room for grouping, nested lists, and an account area. The brand and the sidebar toggle sit in its header, and the account sits in its footer. The breadcrumb sits in the top bar, over the page content.

**Do not use** together with a navigation bar, or as a second sidebar for content. For supplementary content use a side sheet.

**Anatomy.** Four components in `src/app/core/layout/`. The sidebar is the application's one shell. It is not a reusable component and has no variants, so it has no public parts, no store, and no component tokens.

| File | Role |
| --- | --- |
| `components/app-shell/` | `app-shell`. The whole frame: `mat-sidenav-container` with the sidebar (its header with the brand and the toggle, then the menu groups), and beside it the content column, with the top bar (breadcrumb, account) above `main`, into which page content is projected. Holds the open and collapsed state as signals. |
| `components/breadcrumb/` | `app-breadcrumb`. The trail in the top bar. See [Breadcrumb](#breadcrumb). |
| `components/user-menu/` | `app-user-menu`. The account row in the sidebar's footer and its menu. Takes an `account`, `items`, `collapsed`, and the `theme`. Emits `activated` for an item and `signedOut`. |
| `utils/breadcrumb.utils.ts` | `breadcrumbsFor`, which derives the trail for a URL from the menu |
| `components/sidebar-nav/` | `app-sidebar-nav`. One `mat-tree` of destinations. Takes `items`, a `label`, and `collapsed`. Emits `activated` for a destination and `expandSidebar` when a parent is chosen while collapsed. |
| `nav-items.ts` | The menu itself: `NAV_GROUPS`, the account menu's `ACCOUNT_ITEMS`, and `ACCOUNT`, a placeholder user until authentication exists. Change the menus here. |
| `models/layout.model.ts` | `NavItem`, `NavGroup`, `BreadcrumbItem`, and `UserAccount` |

`src/app/app.html` contains only `<app-shell />`.

A destination is data, not markup:

```ts
interface NavItem {
  label: string;
  icon?: IconSvgObject;
  path?: string;
  badge?: string;
  expanded?: boolean;
  children?: NavItem[];
}

interface NavGroup {
  label: string;
  items: NavItem[];
}
```

**Modes.**

| Window | Sidenav mode | Behavior |
| --- | --- | --- |
| Below 840px (compact, medium) | `over` | Closed until opened by the trigger. Slides in over the content with a scrim. |
| 840px and above, expanded | `side`, always open | Beside the content, which scrolls inside the sidenav container |
| 840px and above, collapsed | `side`, always open, narrow | A rail of icons. Labels, badges, group labels, and nested lists are hidden. |

**Specification.**

| Property | Value | Source |
| --- | --- | --- |
| Top bar | 48px high (`space600`), over the content column only, `surface` with a 1px `outline-variant` divider beneath. It stays at the top while the page scrolls, in front of the page content: `main` is its own stacking context (`isolation: isolate`), so nothing inside a page, such as the label of an Angular Material button, which has a `z-index` of its own, can show through the bar. Its leading and trailing space follow the page margin, `--osa-sys-layout-margin`, so the breadcrumb starts in line with the page content. Not a `mat-toolbar`. | [Project] |
| Sidebar header | 48px high, at the top of the sidebar, the height of the top bar beside it. It has no divider beneath: the sidebar is one column from the top of the window to the bottom, closed by its trailing divider, which runs its full height. Expanded: the brand (the mark and the name, a link to the home page) at the start and the toggle, a 28px icon button, at the end. The mark is a 28px (`space350`) tile, `primary` with `corner-small`, holding the logo glyph at 20px in `on-primary`, so it follows the theme in light and dark. The glyph is `public/images/logo.svg`, a placeholder hexagon drawn for this project on the 24px grid with a 1.5px stroke: replace that one file to change the logo. The name is `title-medium`. Until 2026-12-25 the mark was a 20px tile with the letter O, which the product owner found too small. Both line up with the edges of the menu items below. Collapsed: the name and the toggle are gone and only the mark is left, in the same place. The mark is then the button that expands the sidebar: on hover and on keyboard focus it shows the sidebar icon and a tooltip. This is the product owner's decision of 2026-12-25, after the toggle was tried in several places in the top bar, where it read as unrelated to the sidebar. | [Project] |
| Top bar content | The breadcrumb. Nothing in it changes when the sidebar is collapsed or expanded. In a window narrow enough for the modal sidebar it starts with an Open menu icon button and a 16px-high `outline-variant` divider, because the sidebar and its header are hidden. The button's icon sits on the page margin. | [Project] |
| Account | A row pinned to the foot of the sidebar, since 2026-12-25 (it was an avatar at the end of the top bar). Expanded: a 28px circle, `primary-container` with the user's initials in `label-medium`, then the name in `label-large` over the email in `body-small`, and an unfold icon at the end. The row is 40px high (`space500`) with `corner-small` and has `space75` of padding above and below and `space100` at each side, the side padding of a menu item, so its content does not touch the edge of its hover shape. Collapsed: the avatar alone, centered in the rail under the logo, with the name in a tooltip. The row has no divider above it. In the modal sidebar it is inside the drawer. It opens a `mat-menu` to the side of the sidebar, bottom edges level, so the menu does not cover the navigation: `mat-menu` can only open above or below its trigger, so `app-user-menu` shifts the panel by the width of the row plus `space200` when it opens. In the modal sidebar, where there is no room beside the drawer, the menu opens above the row with the name and email, the account items, a Theme group, and Sign out. The Theme group is three `menuitemradio` items, Light, Dark, and System, each with an icon, and a check mark at the end of the one in use. Choosing one closes the menu. | [Project] |
| Width, expanded | 256px (`16rem`) | Inside M3's expanded rail range of 220 to 360 px |
| Width, collapsed | 49px: `space600` plus the sidenav's 1px divider | [Deviation]. M3's collapsed rail is 96px with labels under the icons. |
| Width, modal | 288px (`18rem`), and never closer than 56px to the far edge | [Project] |
| Container | `surface`, the same color as the page, not the `surface-container` that the design system gives navigation areas by default. A 1px `outline-variant` divider on its trailing edge, from the top of the window to the bottom, separates it from the content, since tone no longer does. It is as tall as the window. Modal: level 2 and `corner-small` (8px) on the trailing side. It was `corner-large` (16px), then `corner-medium`: the product owner found both too round for a panel that fills the height of a narrow window. | [Project] |
| Main content | `surface`, `on-surface` | [Project] |
| Scrim | `scrim` at 32% | [M3] |
| Padding of groups | `space100` (8px) | [Project] |
| Item height | 28px (`space350`), the height of a button | [Project] |
| Item padding | `space100` (8px) inline, so the 16px icon slot is centered in the 32px wide collapsed item | [Project] |
| Gap between items | `space25` (2px) | [Project] |
| Icon | Hugeicons, 14px, centered in a 16px slot, in the item's content color. The slot keeps the icon centered when the sidebar is collapsed. The chevron is 14px. | [Project] |
| Icon to label | `space100` (8px) | [M3] |
| Item shape | `corner-small` (8px), the same as text fields and buttons | [Deviation]. M3's active indicator is fully rounded. |
| Item label | `label-large`, `on-surface-variant`. The regular weight, `body-medium`, was tried on 2026-12-25 and found too thin. | [M3] |
| Nested item label | The same as a top-level item: `label-large`, `on-surface-variant`. It was `body-medium` until 2026-12-25, a lighter weight to set the levels apart, which the product owner read as an inconsistency. The indent and the guide line show the level. | [Project] |
| Active item | A soft fill, `--osa-sys-selected-container` (`secondary-container` at 25% in light and 40% in dark), with `on-secondary-container` content at the weight of the other items. It was bold until 2026-12-25, when the product owner asked for the same weight: the fill and the color already mark it. It is the same fill as the selected option of a [select](#text-fields), by the product owner's request of 2026-12-25, so the product marks "the current one" one way. The full `secondary-container` of M3 was the fill until then and was found too strong. The two values are written in `sidebar-nav.scss` and in `_select.scss`: change them together. | [Project] |
| Group label | `label-small` (11px), `on-surface-variant`, 28px high, so it reads as a heading over the 12px items. Collapses to no height in the rail, so the icons start at the top. | [Project] |
| Nested list | Indented under the parent, with a 1px `outline-variant` guide line at each level | [Project] |
| Scrolling | Only the menu scrolls, between the header and the footer, which stay in place. The menu always keeps the scrollbar's lane free at its trailing edge (`scrollbar-gutter: stable`), whether it scrolls or not, so the items never shift when a scrollbar appears. The header and the footer leave the same 12px (`space150`, the scrollbar's width) at their trailing edge, so the toggle, the chevrons of the items, and the account's unfold icon stand in one column. | [Project] |
| Badge | `error` with `on-error`, `label-small`, 16px high, `corner-full` | [M3] |

**States.** Hover and focus are state layers in the item's content color. Pressed is Angular Material's ripple (`matRipple`), in the content color at the pressed state-layer opacity, set through `mat.ripple-overrides`. The focus ring sits inside the item. The active item is the one whose `path` matches the current URL, or is a parent of it. It is marked with `aria-current="page"`, and the styles select on that attribute.

**Behavior.**

- The toggle in the sidebar's header collapses the sidebar in inline mode, and the mark expands it again. In modal mode the Open menu button in the top bar opens the sidebar and the toggle in its header closes it. `Ctrl + B` (`Cmd + B` on macOS) does the same. When the toggle or the mark is used from the keyboard, focus moves to the control that takes its place.
- The sidebar is as tall as the window in every mode. In modal mode it and its scrim cover the whole window, and it closes with its toggle, with Escape, or with a tap on the scrim.
- A parent whose list contains the current page opens by itself, on load and on navigation, so the active item is always visible. The user can still close it.
- A parent item toggles its nested list, and a nested item can be a parent in turn. Activated while the sidebar is collapsed, a parent expands the sidebar and opens its list.
- A nested list opens by growing to its height over `duration-medium1` with standard-decelerate easing, and closes over `duration-short4` with standard-accelerate. It is done with a grid row that transitions between `0fr` and `1fr`, so no height is measured in script. A closed list is `visibility: hidden`, which keeps it out of the tab order and the accessibility tree. Lists that start open do not animate on first load, and nothing animates under reduced motion.
- Choosing a destination navigates to its `path` with the router. In modal mode it also closes the sidebar. So do the scrim and Escape, which Angular Material handles. Outside modal mode Escape must not close the sidebar: Angular Material closes a `side` drawer on Escape too, and nothing on screen opens it again, so the shell sets `disableClose` whenever the sidebar is not modal.
- Collapsed items show their label in a tooltip on hover and focus.
- The width change takes `duration-medium2` with standard easing and is skipped under reduced motion. The modal sidenav slides with Angular Material's own animation, which it disables under reduced motion.

**Content.** Labels of one or two words. An icon is optional on any item, at any level. Give every top-level item one, because the collapsed rail shows only icons. Within one list, give all the items an icon or none, so the labels line up. Nesting works to any depth, and each level adds 29px of indent, so keep to three levels: deeper than that the labels run out of room in a 256px sidebar and the structure is hard to follow.

**Accessibility.**

- The panel is a navigation landmark with a label.
- Each `app-sidebar-nav` is a tree (`role="tree"`) with a label, and its items are tree items with `aria-level`, `aria-expanded`, and their position in the set. This comes from `mat-tree`.
- Keyboard, from `mat-tree`: one tab stop per tree. Up and Down move between items. Right opens a parent or moves into it, Left closes it or moves to the parent. Home and End go to the first and last item. Typing a letter jumps to an item. Enter or Space activates.
- The toggle, the mark when it expands the sidebar, and the Open menu button each have an accessible name that says what they do, `aria-expanded`, and `aria-controls`.
- `main` is a tab stop with the inner focus indicator. The content area is the page's scrolling region, and a page with no controls would otherwise give a keyboard user no way to scroll it.
- In the collapsed rail a parent whose child is the current page takes the selected fill, since the child itself is hidden. `aria-current` stays on the child.
- In forced-colors mode the selected item is `Highlight` with `HighlightText`.
- Whether the sidebar is collapsed is remembered in `localStorage` (`SidebarStore`), like the theme.
- An account item with no page of its own, and Sign out, answer with an info toast in this prototype. A control never does nothing.
- **[Deviation]** M3 requires a visible label on every navigation item. The collapsed rail hides them. The label stays in the accessibility tree as the item's name, and a tooltip shows it on hover and focus.
- In modal mode Angular Material traps focus in the sidenav and returns it to the trigger on close.
- The `Ctrl + B` shortcut is shown in the tooltips of the toggle and of the mark.
- The top bar is the page's `banner` landmark. The sidebar, its header included, is the `navigation` landmark. The brand link is named by the product name.

**How it uses Angular Material.**

- Colors, shape, elevation, scrim, and width of the sidenav are set through `mat.sidenav-overrides` in `app-shell.scss`, and the tree's text and background through `mat.tree-overrides` in `sidebar-nav.scss`.
- Rows inside tree nodes are the project's own markup, styled from the system tokens.
- **The width animation.** Angular Material measures the sidenav only when it opens, changes mode, or the window resizes, so it does not follow a width that animates. The shell registers the width as a typed custom property, `--osa-sidebar-width`, transitions that property, and calls the container's public `updateContentMargins()` from a `ResizeObserver` so the content tracks the sidenav frame by frame. In inline mode the container carries the `ng-animate-disabled` class, which turns off Angular Material's own 400ms margin transition so the two do not chase each other.

**Tokens.** The shell reads system tokens directly. It defines one custom property of its own, `--osa-sidebar-width`, which holds whichever width applies and is the property that animates. It is internal to the shell.

**Not included.** A floating or inset variant, a right-hand side, a drag rail for resizing, open on hover, and remembering the state between visits. Add one only when a screen needs it, and record it here.

### Breadcrumb

**[Project]** Material 3 has no breadcrumb component. This one follows the anatomy of PrimeNG's breadcrumb: a home icon, chevron separators, and one item per level.

**Purpose.** Show where the current page sits in the product, and give a way back up. It lives in the top bar.

**Do not use** as the primary navigation, or on a product with a single level.

**Specification.**

| Property | Value |
| --- | --- |
| Text | `body-medium`, `on-surface-variant` |
| Current page | `on-surface`, last in the trail, not a link |
| Home | A 14px home icon that links to the home page |
| Separator | A 14px chevron in `outline`, mirrored in right-to-left |
| Gap | `space100` (8px) between every item and separator |
| Parent item | Shrinks before the current page does, to 32px (`space400`) at least, so a long page name never leaves a separator with nothing beside it |

**Behavior.**

- The trail is derived from the menu in `nav-items.ts` and the current URL: the group label, then each parent item, then the page. It is not written per page.
- An item with a `path` is a link. A group label or a parent with no page of its own is plain text.
- A page that sits below a menu item, such as the page that adds or edits one record of a list, is added as the last item, named by the title of its route. The menu item before it is then a link, and is the way back to the list. Such a page carries no "back" link of its own above its title. The first editor had one, an underlined "Submission forms" link, and it was replaced on 2026-12-26 after the Supabase and Vercel design systems were looked at: both put the way back in the breadcrumb, and neither has a back link.
- Links take `on-surface` on hover.
- In a narrow container the levels between home and the current page collapse into one ellipsis button. Its tooltip lists the hidden levels and opens on hover, on keyboard focus, and on click. The breadcrumb is a container, and the thresholds come from the width of the menu's labels: a trail with one such level collapses below 16rem, and a deeper one below 22rem.
- Every level comes from the menu, so a collapsed link stays reachable from the sidebar.
- Every label stays on one line. If the trail still does not fit, the parent levels truncate first and the current page after them. The page heading carries the current page's full name.
- On a URL the menu does not contain, the trail is the home icon and the page's title.
- The home link and the ellipsis button are 14px glyphs with `space75` of padding around them and the same negative margin, so each is a 26px target and the trail keeps its spacing. A text link gets the same padding.
- The last item can be renamed by the page: `PageTitle.set` (`src/app/core/layout/page-title.ts`) changes it and the document title together. A page that edits a record sets "Edit" and the record's name once the record has loaded.

**Accessibility.** A `nav` landmark labelled "Breadcrumb" holding an ordered list. The current page has `aria-current="page"`. Separators are hidden from assistive technology. The home link has an accessible name. The ellipsis button's accessible name is the list of hidden levels, the same text as its tooltip.

### Navigation drawer

**[M3]** No longer recommended since M3 Expressive. Use the expanded navigation rail, which replaces it.

**[Project]** Do not specify new navigation as a "drawer". The Sidebar component (above) is the project's expanded rail. The baseline drawer specification, for reference: 360px wide, active indicator 336 by 56 px and fully rounded, items `label-large`, modal container `surface-container-low` at level 1.

### Tabs

**Purpose [M3].** Organize groups of related content at the same level of hierarchy, as peers.

**Do not use** for sequential content that is read in order, or as primary navigation when a rail or bar is present.

**Variants [M3].** Primary tabs sit at the top of the content pane, under the app bar. Secondary tabs sit inside a content area for a further level. Either can be fixed (all visible) or scrollable.

**Specification.**

| Property | Value |
| --- | --- |
| Height | 48px with a label, 64px with an icon above a label |
| Icon | 24px |
| Label | `title-small` |
| Active indicator | Primary: 3px high, rounded top corners, at least 24px wide. Secondary: 2px high, full width of the tab. |
| Divider | 1px. M3's token and diagram disagree on the color. Use `outline-variant`. |
| Container | `surface`, level 0 |
| Primary tab, active | Label, icon, and indicator `primary` |
| Secondary tab, active | Label and icon `on-surface`, indicator `primary` |
| Inactive | `on-surface-variant` |

**Behavior [M3].** One tab is always active. The indicator slides to the selected tab. Tabs stay fixed on scroll or scroll away and return. Scrollable tabs do not loop.

**Content [M3].** Short labels. Avoid more than four fixed tabs. Icons on all tabs or none.

**Accessibility.** The tablist pattern: one tab stop, arrow keys between tabs, Tab to leave the set **[M3]**. Each panel is labelled by its tab. Targets are 48 by 48 px, and density is not applied by default **[M3]**.

**Angular Material [AM].** `mat-tab-group` for in-page panels, and `mat-tab-nav-bar` for tabs that are routes. 48px high. Tokens: `mat.tabs-overrides`.

**In this project [Project].** The tabs follow shadcn/ui's Tabs, which the product owner asked for on 2026-12-25: a muted track that holds the tabs, with the selected tab as a raised pill. The first version, a row of underlined tabs, was replaced the same day. Set in `src/theme/material/components/_tabs.scss` and `app.config.ts`.

| Property | Material 3 | This project |
| --- | --- | --- |
| Track | None. A 1px divider under the tabs. | A 32px bar as wide as its tabs, with 12px corners (`corner-medium`). It had the 8px corners of a control at first, which left the pill inside it at 4px, too square: the product owner chose 12px on 2026-12-25. `surface-container-low`, with 4px (`space50`) of padding around the tabs and 4px between them. No divider. It was 28px with 2px of padding, the height of a text field, and the product owner asked for a little more height in the track on 2026-12-25, with the tabs left as they were: it stands 2px above and below a control beside it. `surface-container` was tried first for the fill and found too dark. |
| Tab | 48px high, sharing the full width | 24px high (`space300`), as wide as its label, with 12px (`space150`) at each side. Its corners are the track's less the padding, 8px, the corner of a button, so they sit true inside the track. `stretchTabs: false` in `MAT_TABS_CONFIG`. |
| Selected tab | A 3px line under the label, `primary` | A pill that fills the tab: `surface` in light and `surface-container-highest` in dark, at level 1. It is Angular Material's own indicator, made as tall as the tab through `active-indicator-height`, so it slides from the old tab to the new one. Its shadow needs the 4px of padding around the tabs: the box that clips the tabs for scrolling clips with a margin of that size (`overflow-clip-margin`), because clipping at the edge of the tab cut the shadow into hard corners. A browser without that property shows the pill with no shadow. Every label sits in front of it: the theme removes the stacking order Angular Material gives each tab, which let the pill of a later tab cover the labels it slid past. |
| Label | `title-small`, `primary` when selected | `label-large`. `on-surface` when selected. Otherwise `on-surface` at 70%, after shadcn/ui, which uses 60%: 70% keeps at least 4.5:1 on the track in light and in dark. `on-surface-variant` was tried first, and in dark it is the same color as `on-surface`, so the tabs could not be told apart. `on-surface` on hover and focus. |
| Icon | 24px above the label | 14px before the label, with 6px (`space75`) between them. The theme sizes it: an icon in a tab label was squeezed to 8px wide before. |

- There is one form of tabs. A line form, after shadcn/ui's line variant, was built and removed on 2026-12-25: the product owner will not use it.
- A count after a label is a [badge](#badges). Inside a tab the theme gives it a fill of `on-surface` at 8% and the color of the label, so it shows on the track and on the pill alike. A secondary badge is the color of the track and disappeared on it.
- Arrow keys move the focus between tabs, and Enter or Space selects the focused one. A disabled tab is skipped.
- The focus ring is drawn inside the edge of the tab, in the tab's shape. The tabs sit in a box that clips for scrolling, so a ring outside the tab is cut off, and Angular Material's own ring, inset by 5px, ran through the label of so low a tab.
- The selection moves in 200ms (`animationDuration` in `MAT_TABS_CONFIG`), for the pill and for the panel alike. Angular Material's 500ms felt slow for a control used many times a day.
- The track is drawn around the row of tabs by a pseudo-element, 4px outside it, and is not padding on the row. Angular Material decides whether the tabs fit by the width of that row, padding included, so with padding the last tab was cut by up to 8px with no arrows at some window widths.
- When the tabs do not fit they scroll, with an arrow at each end, inside the track. The arrows are 24px wide with a 6px chevron drawn at 1.5px, in the color of an inactive label. Angular Material's are 32px with an 8px chevron at 2px in `on-surface`, which outweighed the 12px labels.
- **The panel.** The content starts 8px (`space100`) under the tabs. Under the track, put the content of a panel in a bordered box (`outline-variant`, `corner-medium`, 16px of padding), unless it is already a card or a table: loose text under a track did not read as belonging to the tab.
- A tab group does not take a width from a utility class, because Angular Material sets its own. Limit the width on an element around it.
- **[Deviation]** The selected tab is told from the others by its fill and the weight of its label color, not by `primary`. That is shadcn/ui's design. The fill is `surface` on `surface-container-low`, about 1.1:1, helped by its shadow, so the darker label and `aria-selected` carry the state as well. In forced-colors mode the pill is the system's `Highlight` with `HighlightText`.
- The tabs are 24px high in a 32px track. That is the least target WCAG 2.5.8 allows and well below M3's 48px, as the rest of the compact interface is.

### Stepper

**[M3]** Material 3 has no stepper. **[Project]** The stepper is specified here, from the foundations and Angular Material's component.

**Purpose.** Break one task into steps that are done in order, and show where the user is: a checkout, a setup, an import.

**Do not use** for content that is not a sequence (use [tabs](#tabs)), for a task that fits on one screen, or for more than about five steps.

**Specification.** Set in `src/theme/material/components/_stepper.scss`.

| Property | Value |
| --- | --- |
| Header | 42px high, from the theme's density |
| Step icon | A 24px circle holding the step's number |
| Current step | Icon `primary` with `on-primary`, label `on-surface` |
| Finished step | Icon `primary` with a tick, label `on-surface-variant`. Angular Material shows a pencil on a finished step that can be edited: the project shows the tick for both, because the pencil read as an action. |
| Step not reached | Icon `surface-container-highest` with `on-surface-variant`, label `on-surface-variant`. Angular Material fills it with `on-surface-variant`, which made the steps ahead as strong as the current one. |
| Step with an error | A warning icon and the label in `error`, with a line of text that says what is wrong |
| Optional step | "Optional" under the label |
| Line between steps | 1px `outline-variant` |
| Container | `surface`. On a page, put the stepper in a bordered box with `corner-medium`, so its own 24px of padding reads as the padding of the box. |

**Behavior.**

- **Mobile first.** The steps run down the page in a window narrower than 840px, and across it from 840px. Bind `orientation` to the expanded breakpoint. A horizontal stepper has no room for its labels in a narrow window.
- In a linear stepper a step opens only when the ones before it are complete. Set `completed` on each step from the validity of its fields. The steps ahead cannot be chosen.
- "Next" on a step with invalid fields does not move on. It marks the fields as visited, so their errors show.
- A finished step can be opened again by its header or with "Back".
- Each step has its own actions at the end of its content: a text button "Back" and a filled button for the way forward. The last step names what it does: "Place order", not "Finish".
- Where the steps do not depend on each other the stepper is not linear, and any step can be opened.
- In a stepper that is not linear, a step shows as complete only once it has been checked: the record already exists, the step has been opened, or the form has been submitted. A step that is valid because nothing in it is required does not show a tick before the user has seen it.
- A link in an error summary opens the step of its field and moves focus to the field. The step's content is not there until the step has opened, so the focus is tried again on each frame until it lands. A control that is not a native field takes focus through its host: `tabindex="-1"` and a `focus` handler that passes it on, as `app-select` does.
- The icons are Hugeicons, given to the stepper with `matStepperIcon` templates for `edit`, `done`, and `error`. Angular Material's defaults need an icon font, which the project does not load.

**Accessibility.** Angular Material gives a horizontal stepper the tablist pattern, and a vertical one buttons that expand. Arrow keys move between step headers, and Enter or Space opens the focused one. Focus moves to the header of the step that opens. An error in a step header is text and an icon as well as color.

**Angular Material [AM].** `mat-stepper` with `mat-step`, `matStepLabel`, `matStepperNext`, and `matStepperPrevious`. Tokens: `mat.stepper-overrides`. Provide `STEPPER_GLOBAL_OPTIONS` with `showError: true` for the error state.

### Search

**Purpose [M3].** Lets people find information by entering a query.

**Entry points [M3].** A search bar for searching the contents of a view. A search bar in the app bar when search is the product's main function. A search icon button when search is secondary.

**Specification.**

| Property | Value |
| --- | --- |
| Bar | 56px high, 360px minimum and 720px maximum width, `corner-full` |
| Container | `surface-container-high` |
| Text | `body-large`. Input `on-surface`, hint `on-surface-variant`. |
| Icons | 24px. Leading `on-surface`, trailing `on-surface-variant`. |
| Focused, compact window | Full screen |
| Focused, larger windows | Docked: results below the bar, 240px minimum height, at most two thirds of the screen |

Keep the bar's container role more than one step away from the role of the surface it sits on **[M3]**.

**Behavior [M3].** Suggestions may appear before, during, or after typing. Enter or choosing a suggestion runs the search. The query stays visible after it runs.

**Content [M3].** Hint text says what can be searched and includes the word "Search": "Search orders".

**Accessibility.** A `search` landmark, with a labelled search input. Results appearing are announced. Arrow keys move through suggestions **[M3]**.

**Angular Material [AM].** No search component. **[Project]** Compose it from a `mat-form-field` or a custom input with `mat-autocomplete`, styled to this specification, with tokens `--osa-search-*`.

---

## Containment

### Cards

**Purpose [M3].** Display content and actions about a single topic, easy to scan, often as an entry point to more detail.

**Do not use** when spacing, a heading, or a divider gives a simpler hierarchy. In a compact window consider a list.

**Variants [M3].** Same function, different separation from the background.

| Variant | Container | Elevation | Outline |
| --- | --- | --- | --- |
| Elevated | `surface-container-low` | Level 1 | None |
| Filled | `surface-container-highest` | Level 0 | None |
| Outlined | `surface` | Level 0 | 1px `outline-variant` |

**[Project]** Default to outlined or filled. Use elevated only over an image or a busy background, following [elevation-and-depth.md](./elevation-and-depth.md#41-when-to-use-a-shadow-m3).

**Specification.** Shape `corner-medium`. 16px padding. At most 8px between cards in M3's specification. **[Project]** Use the grid gutter between cards in a grid. The container is the only required part. Optional: headline, subhead, supporting text, media, actions, dividers.

**States [M3].** Only an actionable card has states. The state layer is `on-surface`. Hover raises elevated cards to level 2 and the others to level 1. Dragged: level 4 for elevated, level 3 for the others.

**Behavior [M3].** A card is either a container that holds actions, or one large action with no buttons or links inside it. Never both. A non-actionable card has no ripple and no hover.

**Responsiveness [M3].** Full width in a compact window. Several columns in larger ones. Do not stretch a card across a wide window.

**Accessibility [M3].** An actionable card is one tab stop with a button or link role and a name. A non-actionable card has no role and is not a tab stop, and each action inside it is. Avoid text on images, or give it a scrim. Drag and swipe have single-pointer alternatives.

**Angular Material [AM].** `mat-card` with `appearance` of `"raised"` (default), `"outlined"`, or `"filled"`. Title `title-large`, subtitle `title-medium`. **[Deviation]** In this project the title is `title-medium` (13px, medium weight) and the subtitle `body-medium` in `on-surface-variant`, set in `src/theme/material/components/_card.scss`. At the compact sizes Angular Material's pairing gave a regular title over a heavier subtitle. Tokens: `mat.card-overrides`.

### Dialogs

**Purpose [M3].** A dialog appears in front of the app's content to give critical information or ask for a decision. It disables everything else until dismissed. Use sparingly.

**Do not use** for low or medium priority information. Use a snackbar or an inline message.

**Variants [M3].** Basic, and full-screen. A full-screen dialog is for a task with several steps or fields, and only in a compact window. In medium and larger windows use a basic dialog.

**Specification, basic.**

| Property | Value |
| --- | --- |
| Width | 280px minimum, 560px maximum |
| Shape | `corner-extra-large` (28px) |
| Padding | 24px |
| Headline to body | 16px |
| Body to actions | 24px |
| Between buttons | 8px |
| Icon, optional | 24px, `secondary`, centered above a centered headline |
| Container | `surface-container-high` in M3, `surface` in Angular Material. Level 3. |
| Headline | `headline-small`, `on-surface` |
| Supporting text | `body-medium`, `on-surface-variant` |
| Actions | Text buttons, `primary` |
| Scrim | `scrim` at 32% |

Full-screen: no rounding, `surface`, level 0, with a 56px header holding a close icon, a `title-large` headline, and a confirming text button.

**Behavior [M3].** Opens with the enter transition. Keeps focus until dismissed. Avoid scrolling inside. If needed, the title stays pinned at the top and the actions at the bottom. Only a full-screen dialog may have another dialog above it. Closing a full-screen dialog with unsaved changes asks for confirmation.

**Content [M3].**

- The headline is a brief statement or question. No apologies, no "Warning!", no "Are you sure?".
- At most two actions: one confirming, one dismissing. One action only for an acknowledgement.
- The confirming action is at the trailing edge, with the dismissive one beside it. When stacked for long labels, the confirming action is on top.
- Button labels say what happens: "Delete", "Send". Avoid "OK", "Yes", "Done".
- The confirming action may be disabled until a choice is made. The dismissive one never is.

**Accessibility [M3].** Focus moves to the first interactive element and is trapped. Tab wraps. Escape closes. The accessible name is the headline. On the web a basic dialog has the alert dialog role when it interrupts for a decision. **[Project]** Focus returns to the element that opened it.

**Angular Material [AM].** `MatDialog`, with `mat-dialog-title`, `mat-dialog-content`, `mat-dialog-actions`. It handles the focus trap, focus return, Escape, and the scrim. Width limits match M3.

**In this project [Project].** The dialog is drawn like the product's other overlays, the menu and the select panel. The values are set in `src/theme/material/components/_dialog.scss`, and each difference from the table above is a recorded deviation, made on 2026-12-25 when the first dialogs were built.

| Property | Material 3 | This project |
| --- | --- | --- |
| Container | `surface-container-high` | `surface` in light and `surface-container` in dark, with a 1px `outline-variant` border and level 3. On a white page the scrim and the shadow separate it. A grey dialog read as heavy beside white menus. This replaces the earlier rule to override the container to `surface-container-high`, which was never applied. |
| Shape | `corner-extra-large` (28px) | `corner-large` (16px). One step above the 12px of cards and menus. 28px was out of scale beside 8px buttons and fields. |
| Width | 280px to 560px, by content | A fixed 400px (`DIALOG_WIDTHS.standard`), the default for every dialog through `MAT_DIALOG_DEFAULT_OPTIONS` in `app.config.ts`. 480px (`DIALOG_WIDTHS.wide`) for a dialog with several fields or long text. The constants are in `src/app/shared/utils/dialog.utils.ts`. In a window too narrow for it the dialog keeps 16px on each side. |
| Actions | Text buttons | The dismissive action is a text button and the confirming action a filled button, so the action that goes on stands out. |
| Padding and gaps | 24px, 16px, 24px | The same. The headline is `headline-small`, which is 18px in the compact scale. |

Rules:

- **A confirmation or an acknowledgement uses `app-confirm-dialog`** (`src/app/shared/components/confirm-dialog/`). It takes a title, a message, the label of the confirming action, and, for a decision, the label of the dismissive one. It closes with `true` when confirmed. Open it with the `alertdialog` role.
- Focus starts on the first action, which is the dismissive one, so Enter does not carry out something that cannot be undone.
- Open it with `...CONFIRM_DIALOG` from `src/app/shared/utils/dialog.utils.ts`. That sets the `alertdialog` role and `aria-describedby` to the message, so a screen reader reads the consequence with the title.
- A dialog opened from a menu item passes `restoreFocus` with the selector of the menu's trigger. The menu item no longer exists when the dialog closes, and focus would fall to the page.
- A confirmation of something that cannot be undone passes `destructive: true`. The confirming action is then filled with `error`, and its label names what is lost: "Delete form", not "OK". The message names the record and says that it cannot be undone.
- A page that is a form asks before it is left with unsaved changes, on every way out: its own Cancel, a link, the browser's Back, and a reload or a closed tab. The question is `app-confirm-dialog` from a `canDeactivate` guard, with "Keep editing" first and "Discard changes" second, and the browser's own question on unload.
- A dialog with a field puts its content and actions in a `form`, so Enter submits. The confirming action is disabled until there is something valid to save.
- Content that can scroll is a focusable region with a name, so it can be scrolled with the keyboard.
- A dialog is never taller than the window less 16px above and below. In a short window its content shrinks and scrolls, and the title and the actions stay in view. Angular Material limits only the content, to 65% of the window height, which left the actions below the edge of a 380px-high window.
- A control that opens a dialog does nothing while a dialog is open. Focus stays on that control until the opening animation ends, so a second Enter in that moment would otherwise open a second copy.
- **Full screen.** A dialog with several fields opens full screen when the window is narrower than 600px, and as a wide dialog otherwise. The page decides when it opens the dialog, and passes `FULL_SCREEN_DIALOG` from `src/app/shared/utils/dialog.utils.ts`: the size of the window and the `osa-dialog-full-screen` panel class, which removes the corners and the border. The dialog then shows a 56px bar with the close button, the title in `title-large`, and the confirming action as a text button, in place of the title and the action row.
- A dialog that can lose what was entered sets `disableClose` and asks before it closes, on Escape, on a click outside, and on its own close and cancel controls. That question is a dialog over the first one, opened with a transparent backdrop, so the screen is not darkened twice.

### Bottom sheets

**Purpose [M3].** Supplementary content and actions in compact and medium windows. A modal bottom sheet is an alternative to a menu or a simple dialog on mobile, especially for long lists of actions.

**Do not use** on desktop, where M3 says to replace it with a menu, a side sheet, or a dialog. If one remains, it is detached from the bottom edge.

**Variants [M3].** Standard: the rest of the screen stays usable, no scrim. Modal: blocks the rest, with a scrim.

**Specification.**

| Property | Value |
| --- | --- |
| Width | Full width, up to 640px |
| Top corners | `corner-extra-large-top` (28px) |
| Initial height, modal | At most half the screen |
| Top margin | 72px, or 56px in windows wider than 640px |
| Drag handle | 32 by 4 px, `on-surface-variant`, 48px target |
| Container | `surface-container-low`, level 1 |

**Behavior [M3].** A modal sheet is dismissed by choosing an item, tapping the scrim, or swiping down. A full-height sheet shows a close control.

**Accessibility [M3].** Resizing and dismissing never depend on a drag. The drag handle is a focusable button that toggles heights with Space or Enter. **[Project]** A modal sheet follows the dialog rules: focus trap, Escape, focus return.

**Angular Material [AM].** `MatBottomSheet`. Container `surface-container-low`, 28px top corners.

### Side sheets

**Purpose [M3].** Supplementary content and actions beside the main content, without interrupting it: filters, details of a selected item.

**Variants [M3].** Standard, mostly for medium to expanded windows: stays visible while the main content is used, no scrim. Modal, preferred in compact windows: must be dismissed first, with a scrim.

**Specification.**

| Property | Value |
| --- | --- |
| Width | 256px by default, 400px maximum |
| Height | The full height |
| Padding | 24px |
| Shape | Standard: none. Modal: `corner-large` on the inner side. Detached: `corner-large`, 16px from the edges. |
| Container | Standard `surface`, level 0. Modal `surface-container-low`, level 1. |
| Headline | `title-large`, `on-surface-variant` |

**Behavior [M3].** Placed on the trailing edge. Opening a standard sheet narrows the body. Scrolls vertically, independent of the page, and never horizontally. A close icon button is always present.

**Accessibility [M3].** The dialog role. **[Project]** A modal side sheet follows the dialog rules. A standard one is a `complementary` region with a label, and does not trap focus.

**Angular Material [AM].** `mat-sidenav` with `position="end"`.

### Lists

**Purpose [M3].** Vertical groups of text, icons, and images, for finding an item and acting on it or selecting it.

**Variants [M3].** One, two, or three lines. Four modes, one per list: single-action (the whole item is one action, usually navigation), multi-action (a main action and up to two or three trailing ones), single-select (radio buttons), and multi-select (checkboxes or switches).

**Specification.**

| Property | M3 | Angular Material |
| --- | --- | --- |
| Item height | 56, 72, 88 px | 48, 64, 88 px |
| Leading and trailing space | 16px | 16px |
| Between elements | 12px | 16px after a leading icon |
| Icon | 24px | 24px |
| Avatar | 40px circle | 40px |
| Image | 56 by 56 px | 56px |
| Label | `body-large`, `on-surface` | Same |
| Supporting text | `body-medium`, `on-surface-variant` | Same |
| Overline, trailing text | `label-small`, `on-surface-variant` | Same |
| Selected | `secondary-container`, `on-secondary-container` | Same |
| Container | `surface` | Transparent |

The focus indicator sits inside the item. The tallest element sets the item's height.

**Behavior [M3].** A trailing icon is a status, not an action. An action there is an icon button. Dividers are for long or complex lists only.

**Responsiveness [M3].** Edge to edge in a compact window, where selecting an item opens a detail page. In larger windows, a list-detail layout, more content per item, or cards.

**Accessibility [M3].** A selectable list is a listbox with a label, and its items are options with a selected state. A non-selectable list is a plain list. Tab enters and leaves. Arrow keys move, wrapping. Space or Enter selects or activates. Selection is never shown by color alone.

**Angular Material [AM].** `mat-list`, `mat-nav-list`, `mat-action-list`, `mat-selection-list`. Tokens: `mat.list-overrides`.

**Expressive (December 2025).** Rounded items with a 2px gap, 20px icons, shape change on hover and selection. Not adopted.

### Divider

**Purpose [M3].** A thin line that groups content. Use it only when open space cannot do the grouping, and to group things, not to separate every item.

**Specification.** 1px, `outline-variant`. Full-width, or inset 16px from the leading side, or 16px from both sides. A vertical divider is for larger windows. M3's guideline text and specification table disagree on whether the plain inset is one-sided. Follow the table.

**Accessibility.** Decorative: no contrast requirement, not focusable. If it separates meaningful groups, use `hr` or the separator role. Otherwise hide it.

**Angular Material [AM].** `mat-divider`, with `inset` and `vertical`.

### Tables

**[M3]** Material 3 has no table or data table component. There is no specification on m3.material.io. M3 mentions tables only as a place where higher density helps and where selection applies.

**[Project]** Tables are specified here, from the foundations and from Angular Material's table.

**Purpose.** Display a set of records with the same attributes for scanning, comparing, sorting, and acting.

**Do not use** for layout, for a single record (use a description list), or for a handful of items with one or two attributes (use a list).

**Specification.**

| Property | Value | Source |
| --- | --- | --- |
| Header row height | 56px. 36px (`space450`) in this project. | [AM], [Project] |
| Data row height | 52px | [AM] |
| Container | `surface` | [AM] |
| Header text | `title-small`, `on-surface`. In this project `label-medium` in `on-surface-variant`, and `on-surface` on the sorted column. | [AM], [Project] |
| Header container | `surface-container-low` | [Project] |
| Cell text | `body-medium`, `on-surface` | [AM] |
| Cell horizontal padding | 16px in Angular Material. 12px (`space150`) in this project. | [Project] |
| Row divider | 1px, `outline-variant`. Angular Material's default is `outline`, which M3 reserves for important boundaries, so it is overridden with `mat.table-overrides((row-item-outline-color: var(--mat-sys-outline-variant)))`. | [Project] |
| Selected row | `secondary-container`, with a checked checkbox | [Project] |
| Row hover | Half of `surface-container-low` over `surface` | [Project] |
| Corner | `corner-none` inside a container. A standalone table sits in a `corner-medium` container that clips it. | [Project] |

**Behavior [Project].**

- Text is start-aligned. Numbers are end-aligned and use tabular figures.
- A sortable header is a button that shows its direction.
- Row actions sit in the last column: up to two icon buttons, and a menu for the rest.
- Selection uses a checkbox column, with a header checkbox that is indeterminate when some rows are selected.
- A cell that holds a checkbox has the same inline padding as its heading. The project's checkbox puts the edge of its box on the edge of its content, so the box then starts where the heading's text starts.
- A long table is paginated or virtualized. The header stays visible while the body scrolls.
- Empty, loading, and error states each have a design. An empty table says why it is empty and what to do.

**Density.** At the project density of `-5` the header row is 40px and data rows are 36px. See [spacing-and-density.md](./spacing-and-density.md#63-density-rules-for-this-project-project).

**Responsiveness.** A table never forces the page to scroll sideways. In order of preference: hide lower-priority columns in narrower panes, let the table scroll horizontally inside its own region with the first column fixed, or switch to a list of cards in a compact window when rows are few.

**Accessibility.** A real `table` with `th`, `scope`, and a caption or label. `aria-sort` on sorted headers. A horizontally scrolling wrapper is focusable, with a role and a label. Tables with interactive cells that need arrow-key navigation follow the grid pattern.

**Angular Material [AM].** `mat-table` with `matSort` and `mat-paginator`. Tokens: `mat.table-overrides`.

**In code [Project].** `src/theme/material/components/_table.scss` sets the row divider and the row hover, and defines one class for number columns:

- Put `class="numeric"` on the `th` and the `td` of a number column. It end-aligns the text and uses tabular figures. On a sortable heading also set `arrowPosition="before"`, which puts the arrow before the label and moves the label to the trailing edge, in line with the values.
- Wrap the table in a `corner-medium` container with a 1px `outline-variant` border that clips it, and put the paginator inside the same container under a top border.
- The paginator has `space100` (8px) of padding above and below its controls, and `space50` (4px) between its two lines when it wraps in a narrow pane. At density `-5` Angular Material gives it a 40px bar around a 36px select, which leaves 2px, and no space at all once it wraps. The project sets the select to 28px, the height of every form field, so the bar is 44px on one line. Angular Material has no token for this padding, so `src/theme/material/components/_paginator.scss` sets it on the paginator's container.
- Filtering, sorting, and paging are a chain of signals: the filtered rows, then the sorted rows, then the page. The page index is a `linkedSignal` that returns to the first page whenever the filter, the sort, or the page size changes.
- Header and data cells stay on one line, by the rule in [typography.md](./typography.md#72-wrapping-and-truncation-m3). The theme file sets this for every table, so in a narrow pane the table scrolls inside its region and no cell wraps.
- Put `sticky` on the first column's `matColumnDef`. The value that identifies the row stays in view while the other columns scroll.
- An empty result uses `*matNoDataRow`, and says what was searched for and what to try. Its cell is as wide as the whole table, which can be wider than the region. Put `@container` on the scrolling region and wrap the message in a block with `-mx-4 w-[100cqi] px-4 py-8 text-center`, so the message wraps and sits centered in the visible part. Padding and alignment utilities on the Angular Material cell itself have no effect, because its own styles are unlayered.
- A status in a cell is an [`app-badge`](#badges). Stock uses the `success`, `warning`, and `destructive` variants for in stock, low, and out. The text states the status, so the color is never the only signal.
- A row has one key value, here the product name, in `label-large`. Identifiers and categories are `on-surface-variant`. Wrap the text in a `span` and put the utility on the span, not on the Angular Material cell.
- The row hover is `surface-container-low` mixed half and half with `surface`: lighter than the header, which is `surface-container-low` itself. It is opaque, so text scrolling under a pinned column does not show through it. On 2026-12-26 the product owner found the `on-surface` state layer at 8% too dark across a whole row, and then the header's own fill too dark as well.
- Every header row is pinned: `*matHeaderRowDef="columns; sticky: true"`. It stays in view wherever the rows scroll under it.
- A table has no height limit of its own. On a page that is a list of records, the page may be limited to the window, so that only the rows scroll and the filters and the paginator stay in view. Put `medium:max-h-page` on the page's host, which is a flex column. Give the table's container `flex min-h-64 flex-col`, its scrolling region `min-h-0 flex-1 overflow-auto`, and the paginator's wrapper `flex-none`. The region takes the spare height, so with few rows or none the paginator still rests on the container's bottom edge and no gap opens beneath it. The table then takes exactly the height that is left, and in a window too short for that it keeps 256px and the page scrolls. Do not use it below medium, where a region that scrolls inside a page that scrolls is hard to use by touch, and do not use it for a table in a dialog, a card, or a page of other content. A limit for every table, the window less a fixed allowance, was tried on 2026-12-26 and dropped: the allowance was a guess at what sits above the table.
- The paginator's labels are `on-surface-variant`, and its four arrows are replaced with Hugeicons glyphs, in `_paginator.scss`: the chevron for previous and next, and `ChevronFirstIcon` and `ChevronLastIcon` (a chevron against a bar) for first and last. Angular Material draws its own arrows, so the file copies the glyphs' paths into masks.
- The table does not show a separate count of results. The paginator's range says how many there are, and a visually hidden live region announces the count when the filter changes.
- A column holds one fact, or two that are read together, on two lines: the name with its code beneath in `body-small` and `on-surface-variant`, a type with its mode. A type or a category is plain text, not a badge beside the name. Only a status is a badge.
- The name is plain text in `label-large`, not a link. Every action on a row is in its actions menu, with Edit first. The name was a link that opened the record for part of 2026-12-26, and the product owner asked for plain text and for Edit back in the menu.
- A date reads `6 Dec 2026`. The time is left out when it is the start of the day for an opening or 23:59 for a closing, and is otherwise written beneath in the 24-hour clock. A missing value is an em dash, and so is a count that cannot exist: not 0.
- A deadline within seven days carries a `warning` badge that counts the days: "5 days left".
- A cell may list a few short items one to a line, where all of them must be seen without a tooltip. The row grows with it. It is the one exception to the rule that a cell stays on one line.
- The key value is one line, truncated at a maximum width, with `[appOverflowTooltip]` (`src/app/shared/directives/overflow-tooltip.ts`). While the text is cut, the directive makes it a tab stop and shows the full text in a tooltip, on hover and on keyboard focus. Text that fits gets neither. Without a maximum, one long name made the pinned column wider than the region and hid every other column.
- Columns give way before the table scrolls. The scrolling region is a container, and a lower-priority column is `hidden @min-[…]:table-cell` on its `th` and `td`. The submission forms table drops Access below 55rem and Type below 42rem, and narrows the name to 256px and 192px at the same steps. A legend that explains a column is hidden with it.
- A pinned column draws a 1px `outline` edge on its inner side while columns are scrolled under it, and none when nothing is hidden. It is a scroll-driven animation in `_table.scss`, so it needs no script.
- A scrolling region with no pinned trailing column takes `scroll-hint-end` (`src/theme/patterns/scroll-hint.css`): the trailing `space300` fades out while there is more to scroll to, and not when the end is reached.
- A list keeps its search, filter, sort, page, and page size in the URL query, written with `Location.replaceState` so that typing adds no history entries. Back from a record, a reload, and a shared link all return to the same rows. A page number past the end shows the last page.
- The paginator is hidden, and keeps its space, while the first load is in progress. It has no count to show yet.
- A legend for single-letter marks says what the filled and the outlined mark mean.
- A list of dates does not name its time zone. A "Time zone" line beside the legend was added and removed on 2026-12-26, at the product owner's request.
- From medium the actions column is pinned to the trailing edge with `stickyEnd`, so the actions stay in reach while the columns between scroll. Its button is named for its row: "Actions for Glass Item".
- In a compact window the records are a list of cards, not a table: the name and the actions on the first line, then the other values as a list of terms.
- The heading of the actions column is `sr-only` text in a `th` with `class="relative"`. The hidden text is positioned out of flow, and without that class, in a column that is not pinned, it lands outside the scrolling region and makes the page scroll sideways. An `aria-label` on an empty `th` does not pass axe.

---

## Communication

### Snackbar

**Purpose [M3].** A brief message about something the app has done or will do. Low priority, does not interrupt, and requires no action.

**Do not use** for anything that needs a decision (dialog), for errors the user must fix (inline), or as the only way to reach a core action.

**Specification.**

| Property | Value |
| --- | --- |
| Height | 48px for one line. Two lines: 68px by token, 64px in the guidelines. |
| Shape | `corner-extra-small` |
| Padding | 16px leading, 8px trailing with an action |
| Container | `inverse-surface`, level 3 |
| Text | `body-medium`, `inverse-on-surface` |
| Action | A text button, `inverse-primary`, `label-large` |

**Behavior [M3].**

- Without an action it may dismiss by itself after 4 to 10 seconds. With an action it stays until acted on or dismissed.
- On the web, avoid auto-dismissing unless the same information also appears inline near what triggered it.
- One at a time. A new one waits, or replaces an outdated one. Never stacked.
- At the bottom of the window, above a FAB, and not over navigation.
- In medium and larger windows it does not span the window: aim for a line of 40 to 60 characters.

**Content [M3].** Short, one line preferred, two at most in a compact window. At most one action, such as "Undo". No icons, no links, no styled text.

**Accessibility [M3].** Announced through a polite live region. It does not take or trap focus. An actionable snackbar is reachable by keyboard, and Escape dismisses it when focused.

**Angular Material [AM].** `MatSnackBar`. It announces itself.

**Toasts [Project] [Deviation].** The product shows these messages as toasts, and does not use `MatSnackBar`. This was the product owner's decision on 2026-12-25. The look and the motion follow goey-toast (https://github.com/anl331/goey-toast): a pill that opens into a rounded blob. A toast differs from the snackbar above in that it has a status icon, a title and an optional description, several can be on screen at once, and it opens at the top right (the bottom right until 2026-12-25).

The code is in `src/app/core/notifications/`: the `Toaster` service, the `app-toast` component, the shape and spring functions in `utils/`, and the types in `models/toast.model.ts`. `@ngxpert/hot-toast` is used underneath for placement, stacking, and the live region only. Its own bar is made invisible in `src/theme/vendor/hot-toast.css`.

| Part | Value |
| --- | --- |
| Pill | 32px high (`space400`), fully rounded. A 16px status icon and the title in `label-large`, both in the type's color. |
| Type colors | Success, warning, and information use the semantic colors, error uses `error`, and default and loading use `on-surface-variant`. Loading shows a spinner in `primary`. |
| Blob | A toast with a description or an action opens 330ms after it arrives. The body is 320px wide, or the pill plus 64px if that is wider, and never wider than the window less 32px. Body corners are 16px, and a 14px curve joins the body to the pill. |
| Body | The description in `body-medium`, `on-surface-variant`. Then one action at most: a full-width, fully rounded button, 28px high (`space350`) like every other button, filled with the type's color. Then a `space50` bar that shows the time left. The bar empties in step with the timer: it stops while the timer is paused, is full again when the timer starts again, and stays empty while the toast leaves. |
| Fill | `surface` in light and `surface-container` in dark, with a faint top-to-bottom sheen, and a 1px `outline-variant` stroke |
| Elevation | Two drop shadows that follow the shape: 0 1px 0.5px at 6% and 0 6px 4px at 8% of `shadow` in light, 35% for both in dark. A level token is a box shadow and cannot follow an SVG path, so these values are part of this specification. |
| Side | The pill sits on the side the toast opens from: at the right for a right position, in the middle for a center position, at the left otherwise. |
| Close button | Only on a toast that stays. A 24px circle on the pill's outer corner, shown while the toast is pointed at or holds focus, and always shown on a touch screen. |
| Stacking | Depth: the newest toast is in front, and each older one sits behind it, 5% smaller per place. A collapsed stack shows three toasts at most. An older one is still open, but hidden and inert until the stack is spread or the toasts in front of it leave, so a stack of toasts that stay looks the same as a stack of timed ones. Pointing anywhere on the stack, the gaps between toasts included, spreads it out and shows them all. |
| Limit | Three toasts at one position. When a fourth opens, the oldest toast that has a timer is closed. A loading toast and a toast that stays are never closed to make room. |
| Duration | 4 seconds, 6 for an error, counted from when the toast starts to open. The type the toast shows now decides, so a loading toast that fails gets 6 seconds. When a toast changes, its timer starts again. Pointing at any toast, or focusing one, pauses the timer of every toast, so nothing closes or moves under the pointer. The timers also pause while the browser tab is hidden, and the timer of a toast that is hidden in a collapsed stack waits until the toast is shown. A toast that is leaving opens again, with a full timer, as soon as the timers pause. Every toast closes by itself, a toast with an action and an error included: the product owner asked for this on 2026-12-26, and until then a toast with an action stayed. Only a loading toast, which waits for its result, and a toast opened with `persistent` have no timer. Do not pass `persistent` unless the product owner asks for a toast that stays. A `duration` that is not a number from 0 to about 24 days, such as `Infinity`, also makes the toast stay. |

**Motion [Deviation].** The shape is one SVG path redrawn on every frame by a spring, so it does not use the duration and easing tokens. The spring has a bounce of 0.4: stiffness 375, damping 16, mass 0.7.

- Arriving: the pill squishes once, 12% shorter and 6% wider at its peak.
- Opening: the body grows out from under the pill, and the text fades in when it is half open.
- Toasts open at the top right, over whatever is there. A page keeps no actions of its own pinned in that corner: a form page keeps Save and Cancel in a bar pinned to the bottom edge. A toast covered the Save button of the first form editor, on 2026-12-26.
- Changing: a loading toast that gets its result keeps its place. The color changes, and the pill resizes with the same spring. If the toast is hidden in a collapsed stack when its result arrives, it closes and the result opens as a new toast in front, where it is seen and announced.
- Leaving: the text fades out, the body shrinks back into the pill, and the pill leaves.
- An error shakes once.
- With `prefers-reduced-motion: reduce` the shape changes at once, with no spring, squish, shake, or spinner rotation. The text fade stays.

**In code.**

- Inject `Toaster` and call `show`, `success`, `error`, `warning`, `info`, or `loading` with a title, and optionally `{ description, action, duration, persistent, position }`. Each returns a handle with `update` and `dismiss`.
- For a task, pipe it through `toaster.observe({ loading, success, error })`, so one toast goes from loading to the result.
- A toast closes only through its own component. `dismiss` and `dismissAll` set a flag that the component reads, so a toast that is dismissed before it is drawn is never shown, and one that is closed ignores later updates.
- The time bar is a Web Animations API animation that the component seeks, plays, and pauses from the same code that runs the timer. Do not give it a CSS animation: a class change would restart it.
- Do not call `HotToastService` directly, and do not pass it styles.
- hot-toast's own limit (`visibleToasts`) stays at 0 and its own stack scale is removed in `src/theme/vendor/hot-toast.css`. With toasts that do not close by its timer, its limit hides toasts in a way that leaves them on screen for good, and its scale counts closing toasts and toasts at other positions. `ToastStore` in `store/toast-store.ts` holds the shared pause state and each toast's place in its stack instead.
- hot-toast moves each toast in a collapsed stack 9px (its 8px gap and 1px) for every toast behind it, hidden or not. `app-toast` moves the stack back by that step for each hidden toast (`STACK_STEP` in `toast.ts`), so three visible toasts sit where a stack of three would.
- hot-toast's wrapper takes no pointer events (`src/theme/vendor/hot-toast.css`). Its 16px margin overlaps the next toast and covered that toast's close button. Each toast has its own hover area instead: its box and the 8px gap above it, which is the gap hot-toast leaves between toasts.
- A toast is announced through a polite live region with the status role, and does not take focus. Its action and close button are reached with Tab after the page content, and Escape closes it when it holds focus.
- The action in a toast is also available somewhere on the page.
- Do not use a toast for an error the user must fix in a form. Put that beside the field.

### Lists that can be reordered

**[Project]** A list whose order the user sets is one list box with a row for each item, moved by drag and drop with the Angular CDK (`cdkDropList`, `cdkDrag`, and `cdkDragHandle` from `@angular/cdk/drag-drop`). The first is the column headings of an order form, in `src/app/features/submission-form/components/item-display-section/`.

- The list box is drawn like the select panel: `surface` in light and `surface-container` in dark, a 1px `outline-variant` border, `corner-medium`, `space50` padding. Each row is `corner-small` with `space50` padding and the option hover fill, and holds a drag handle at the leading edge, then the item's own content, then its remove button where it can be removed. Separate boxes, one for each item, were built first on 2026-12-26, and the product owner asked for one list box.
- The handle is an icon button with the Hugeicons `DragDropVerticalIcon`. Only the handle drags, so text in the box can still be selected, and the drag is locked to the list's axis.
- The handle's tooltip is "Reorder" and the item's name, since it is pressed as well as dragged. A move by either way is announced through `LiveAnnouncer`: the item, its new position, and the count.
- There are no arrow buttons. Dragging cannot be the only way, though: WCAG 2.5.7 asks for a way that needs no drag, and the keyboard needs one too. A click or Enter on the handle opens a menu with "Move up" and "Move down", which is that way and adds nothing to the row.
- While dragging, the dragged row is lifted to level 2 with its own border and fill, and its place is shown as a dashed slot in `surface-container-low`. The CDK moves the dragged row to the top layer and resets its background, border, and padding there, and those resets are unlayered, so utilities lose to them: the row's dragged look is written in the component's stylesheet under `.cdk-drag-preview`. The other boxes move aside over `duration-short4` with the standard easing, and at once under reduced motion.

### Tooltips

**Purpose [M3].** A plain tooltip labels an element, typically an icon-only button. A rich tooltip gives a longer explanation and may hold a title and up to two actions.

**Do not use** on an element that already has a visible label, or for information the user needs in order to proceed.

**Specification.**

| Property | Plain | Rich |
| --- | --- | --- |
| Size | 24px minimum height, 40px to 320px wide | Width not stated by M3 |
| Padding | 4px vertical, 8px horizontal | 12px top, 8px bottom, 16px sides |
| Shape | `corner-extra-small` | `corner-medium` |
| Container | `inverse-surface` | `surface-container`, level 2 |
| Text | `body-small`, `inverse-on-surface` | Title `title-small`, text `body-medium`, both `on-surface-variant` |
| Distance from the element | 4px, or 8px from text | |

**Behavior [M3].** Appears on hover and on focus, and on touch-and-hold. Disappears 1.5 seconds after the pointer leaves. Only one at a time. A plain tooltip sits above its element, or below when the element is in a bar. M3 states no delay before showing.

**Accessibility.** The tooltip role, linked to its element. It appears on keyboard focus, can be dismissed with Escape without moving focus, and stays while the pointer is over it **[WCAG 1.4.13]**. A rich tooltip does not trap focus **[M3]**. A tooltip never carries the only name of a control: the control has its own accessible name.

**Angular Material [AM].** `matTooltip` is the plain tooltip, on `inverse-surface` with `corner-extra-small`. There is no rich tooltip: build one on the CDK overlay.

### Loading states

**[Project]** Which indicator to show for a wait. Material 3 gives the wait-time rule and the rule of one indicator for a group ([Progress indicators](#progress-indicators)). The rest of this section is the project's own, built on the usual limits of response time: about 0.1s feels instant, about 1s keeps the user's train of thought, and about 10s is as long as attention holds.

The three indicators answer three different questions.

| Indicator | Says | Use for |
| --- | --- | --- |
| [Skeleton](#skeleton) | "Content is coming, and it will look like this" | Content with a known layout that is loading for the first time |
| [Loading bar](#progress-indicators) | "Work is under way" | A wait of unknown length where the layout is not known, or where content is already on screen |
| Progress indicator, in a control or with a value | "Your action is being carried out" | Something the user started: save, submit, upload, import |

Most content components load behind a skeleton: tables, lists, cards, detail views, figures. A skeleton is for content only. It is not for the interface around the content, for an action, or for content that is already on screen.

**Which to show.**

| Situation | Show |
| --- | --- |
| Any wait under 200ms | Nothing |
| A page opened for the first time, while it downloads | The page bar. The shell shows it by itself. |
| A page or a region whose data loads for the first time: a table, a list, a grid of cards, a detail view, a dashboard tile | A skeleton on each region that loads |
| An image, a chart, or a map that is loading | A skeleton block in its final size |
| Content already on screen is refreshed, sorted, filtered, or paged | Keep the content. A loading bar on the top edge of the region, and `aria-busy` on it. No skeleton. |
| More items load at the end of a list | Skeleton rows after the last item, or progress in the "Load more" button |
| The user pressed a button: save, submit, delete | A circular indicator inside that button, in the label color. The button cannot be pressed again. The result arrives as a toast or on the page. |
| A process with measurable progress: an upload, an import, an export | A determinate linear indicator that names the step |
| A process the user need not watch | A loading toast that turns into the result. See [Snackbar](#snackbar). |
| Content whose layout cannot be known in advance | A loading bar on the region, or a circular indicator centered in it |
| The options of a select or an autocomplete are loading | One line of text in the panel: "Loading" |

**What gets a skeleton, and what does not.**

| Gets a skeleton | Never gets a skeleton |
| --- | --- |
| Table rows, list items, cards that hold data | The sidebar, the top bar, the breadcrumb, tabs: they are known at once |
| The values of a detail view | Page titles, section headings, table headers, and field labels: static text is shown as real text |
| Figures, charts, images, avatars | A button, a toolbar, or a filter that does not depend on the data |
| A passage of text | A dialog, a menu, a tooltip, or a toast |
| | An action in progress, an empty state, or an error |
| | Content that is already on screen |

**Rules.**

- **Progress in a button** is `<mat-spinner matButtonIcon diameter="14" aria-hidden="true" />` before the label, with the label changed to say what is happening ("Saving") and the button disabled. The theme draws the spinner in the label color.
- **One indicator for one wait.** A region shows a skeleton or a loading bar, never both. One bar or one skeleton stands for a group of items, not one each.
- **Never take content away to show that it is loading.** Replacing a table the user is reading with a skeleton loses their place. Keep it, mark it busy, and show the loading bar.
- **Do not flash.** Show nothing under 200ms. The loading bar enforces this itself. A skeleton is used where the wait is expected to pass 200ms. If a region usually loads faster than that, render it without one.
- **Keep the layout still.** The loading state takes the space of the loaded state: the same rows, the same heights, the same columns. Show as many placeholder rows as usually arrive, or as many as arrived last time, and no more than fill the window.
- **Show what is known.** Render real headings, labels, and controls at once. Only the data waits.
- **Every wait ends in one of three states.** The content, an empty state, or an error with a way to try again. An indicator never stays for good.
- **Say more after 10 seconds.** Add a line of text that says the work is still going on, and offer a way out where one exists: cancel, or carry on elsewhere.
- **Announce once.** Name what is loading in the label of the skeleton or the bar: "Loading orders". Do not announce each part.

### Progress indicators

**Purpose [M3].** Show the status of a process that is under way: loading, submitting, saving.

**Which to use [M3].**

| Wait | Show |
| --- | --- |
| Under 200ms | Nothing |
| 200ms to 5 seconds | An indeterminate indicator. M3 Expressive adds a dedicated loading indicator for this range. |
| Over 5 seconds | A progress indicator, determinate if progress can be measured |
| Very long | Progress, and let the user leave and return |

| Variant | Use |
| --- | --- |
| Linear | On the edge of the container that is loading: the top of a page, the top of a card |
| Circular | Centered in an element: a page, a card, a button |
| Determinate | Progress is known. It must be accurate. |
| Indeterminate | Progress is unknown. Switch to determinate when it becomes known. |

Use one indicator for a group of items, not one each. Use the same variant for the same process everywhere.

**Specification.**

| Property | Value |
| --- | --- |
| Thickness | 4px |
| Circular size | 40px by default. 24px to 240px. |
| Active indicator | `primary`, `corner-full` |
| Track | `secondary-container` in current M3. `surface-container-highest` in older tokens. `surface-variant` in Angular Material. |
| Gap between indicator and track | 4px |
| Stop indicator | 4px, `primary`, at the end of a linear determinate track |

Inside a button, the indicator takes the label color and has no track.

**Accessibility [M3].** The progress bar role, with a name that describes the process: "Loading orders". The active indicator has 3:1 against its background. **[Project]** Set `aria-busy` on the region that is loading. The indicator keeps animating under reduced motion.

**Angular Material [AM].** `mat-progress-bar` and `mat-progress-spinner`. Track height 4px.

**The loading bar [Project].** A thin gradient bar for a wait whose length is not known, on the top edge of what is loading. It is `app-loading-bar` in `src/app/shared/components/loading-bar/`. The product owner asked for it, as a gradient bar for the wait between pages, on 2026-12-25. It takes `active`, true while the work is under way, and `label`, the name of the process.

```html
<div class="relative overflow-hidden rounded-md border border-outline-variant" [attr.aria-busy]="loading() ? 'true' : null">
  <app-loading-bar class="absolute inset-x-0 top-0" label="Loading orders" [active]="loading()" />
  ...
</div>
```

| Property | Value |
| --- | --- |
| Position | Set by whoever uses it: fixed to the top edge of the window for a page, absolute on the top edge of a card or a panel. It takes no space and no pointer events. |
| Thickness | 2px (`space25`). **[Deviation]** Material 3's linear indicator is 4px. On the edge of the window, over the whole interface, 4px reads as a border. |
| Fill | A gradient along the bar: `inverse-primary`, then `tertiary` at 60%, then `primary`. The tail is soft and the tip is the strongest color, in light and in dark. **[Deviation]** Material 3's indicator is solid `primary`. `inverse-primary` is used here as a fill on `surface`, outside its role, for the pale end of the gradient. |
| Tip | Rounded, `corner-full`. No track, no glow, and no stop indicator. A glow under the tip was tried and removed the same day: it read as a smudge. |
| Glint | A pale band that crosses the fill every 1.8s while the bar waits, only under `prefers-reduced-motion: no-preference` |

| Token | Sets | Fallback |
| --- | --- | --- |
| `--osa-loading-bar-thickness` | The thickness of the bar | `space25` |
| `--osa-loading-bar-start-color` | The tail of the gradient | `inverse-primary` |
| `--osa-loading-bar-middle-color` | The middle of the gradient | `tertiary` |
| `--osa-loading-bar-end-color` | The tip of the gradient | `primary` |

It must never flash. Three delays see to that:

| Delay | Value | Effect |
| --- | --- | --- |
| Before it appears | 200ms | Work that finishes sooner shows nothing, by the wait-time rule above |
| Least time on screen | 400ms | Once it has appeared it stays long enough to be seen, so it never blinks |
| Before it finishes | 100ms at least | Work that starts again in that time carries on with the same bar, so two waits in a row are one bar |

Behavior:

- The progress is not measured. The bar runs quickly at first and slows as it nears 92%, so it always moves and never claims to be finished. When the work ends it fills to the end in 200ms and then fades in 200ms.
- The bar keeps advancing under reduced motion, because it communicates status. Only the glint stops.
- In forced-colors mode the fill is the system's `Highlight`.
- In a right-to-left layout it runs from the right.

**The page bar.** The application shell places one loading bar on the top edge of the window, in front of the sidebar and the top bar and behind overlays. It is active during every navigation, which covers the download of a page that is opened for the first time, and while `LoadingStore` (`src/app/core/layout/store/loading-store.ts`) has work pending. A page that loads its own data after it opens calls `begin()` on the store and then the function it returns when the data has arrived. Do not add a second bar to the window.

Accessibility: the bar has the progress bar role and the name given in `label`, with no value, inside a status region, so its arrival is announced politely. Set `aria-busy` on the region that is loading: the shell sets it on the main region for the page bar. The tip and most of the bar have at least 3:1 against the surface. The pale tail does not, and carries no information of its own.

### Skeleton

**[M3]** Material 3 names skeleton loaders as a transition pattern and gives no specification: [interaction-and-motion.md](./interaction-and-motion.md#81-the-six-transition-patterns-m3). **[Project]** The skeleton is specified here. Its technique follows the Chrome team's Modern Web Guidance for skeletons (2026), which the product owner supplied on 2026-12-25.

**Purpose.** Hold the place of content whose layout is known while it loads, so the page keeps its shape and nothing jumps when the content arrives.

**When to use.** A wait that is expected to pass 200ms, for content with a known layout that loads for the first time: a list, a table, a card, an article. [Loading states](#loading-states) says which indicator fits which wait. **When not to.** A wait with no known layout, or an action in progress such as saving: use a [progress indicator](#progress-indicators). Do not show both for the same region.

**How it works.** The skeleton is drawn on the real elements. Nothing is added to the markup for it. The `appSkeleton` directive (`src/app/shared/directives/skeleton.ts`) goes on the container that is loading:

```html
<ul [appSkeleton]="loading()" appSkeletonLabel="Loading reports">
  @for (report of reports(); track $index) {
    <li>
      <h3>{{ report.title }}</h3>
      <p data-skeleton-lines="2">{{ report.summary }}</p>
      <button matButton="tonal" type="button">Open report</button>
    </li>
  }
</ul>
```

While `loading` is true the directive sets `aria-busy="true"`, `aria-hidden="true"`, and `inert` on the container, and the rules in `src/theme/patterns/skeleton.scss` restyle what is inside. While it loads, render the same template from placeholder items: empty text, and a representative label on a button or a badge so that it has its real size.

**What each element becomes.**

| Element | Treatment |
| --- | --- |
| `h1` to `h4` | One bar, 55% wide. Its height follows the heading's own type style. |
| `p` | Three bars, the last one shorter |
| `li`, `dt`, `dd`, `label` that hold only text | One bar. One that holds other elements is left alone, and its children are treated. |
| A link that stands alone | One short bar. A link inside text is hidden with the text. |
| `td` that holds only text | One bar, centered in the row. Its length differs from row to row. |
| `img`, `video`, `canvas` | A block in the element's own box |
| `button`, `input`, `textarea`, `select`, an icon, a badge | Its own size and corners, filled, with its content hidden |
| A container: a card, a row, a table, a header cell | Unchanged. Borders, backgrounds, and layout stay. |

Hooks for what the stylesheet cannot infer:

| Attribute | Effect |
| --- | --- |
| `data-skeleton-lines="1"` to `"4"` | The number of bars of a text element. Set it to the number of lines the real text usually takes. |
| `data-skeleton="text"` | Treats an inline element, such as a `span`, as one bar |
| `data-skeleton="block"` | Treats any element as a filled block in its own shape: an avatar, an icon tile. `app-badge` sets it on itself. |
| `data-skeleton="hidden"` | Hides the element and keeps its space |

**Specification.**

| Property | Value |
| --- | --- |
| Fill | `on-surface` at 12%, the disabled container opacity. It is translucent, so it adapts to whichever surface it sits on. |
| Bar height | 1.25 times the cap height of the element's own font |
| Bar position | On the line the text will sit on: one bar for each line of the element's line height |
| Bar corners | `corner-extra-small`, or half the bar height where that is smaller |
| Element height | The number of bars times the line height, so the skeleton takes the height of the text it stands for |
| Shimmer | A band of `surface` at 60%, at 110 degrees, crossing the window every 1.8s (twice `duration-extra-long3`) with the linear easing. All placeholders share one sweep. |
| Right-to-left | Bars start from the inline start |

| Token | Sets | Fallback |
| --- | --- | --- |
| `--osa-skeleton-container-color` | The fill | `on-surface` at 12% |
| `--osa-skeleton-highlight-color` | The shimmer band | `surface` at 60% |
| `--osa-skeleton-line-end` | Where the last bar of an element ends | Depends on the element |
| `--osa-skeleton-text-size` | The least width of a `data-skeleton="text"` bar | 6em |
| `--osa-skeleton-cell-inset` | The inline padding of a table cell, where its bar starts | `space150` |
| `--osa-skeleton-cell-fill` | The share of the cell's width its bar takes | 0.7 |

**Behavior.**

- The shimmer runs only under `prefers-reduced-motion: no-preference`. Otherwise the placeholders are a flat fill.
- In forced-colors mode the fill is the system's `GrayText`, with no shimmer.
- Content replaces the skeleton at once when loading ends. **[Deviation]** M3 describes a pulse and a fade of the content over the placeholder. The project uses a sweep, which shows that loading is still going on across a whole region, and no fade, because fading the container also fades its borders.
- A skeleton is a simplification. Show the title, a few lines, and the main action, and as many rows as usually arrive. Do not try to copy every detail.
- Bars are an estimate of the text. Where the real text takes more lines than the bars set for it, as in a narrow window, the region grows when the content arrives. Set `data-skeleton-lines` for the common case.
- A table keeps its columns only if its layout does not depend on its content: use `fixedLayout` on a `mat-table` that loads behind a skeleton.

**Accessibility.**

- The loading region is hidden from assistive technology and cannot be focused or clicked, so empty or stale content is never read or used.
- The directive announces `appSkeletonLabel` once through the CDK `LiveAnnouncer`, politely, and clears it when loading ends. The default is "Loading". Name what is loading: "Loading reports". Pass an empty label when another region already announces the same load.
- Keep the control that starts a reload outside the loading region. A focused element inside a region that becomes inert loses focus.
- The fill has no contrast requirement: it carries no information that the announcement does not.

---

### Badges

**[M3]** A small status marker on an icon: a dot for "something new", or a label of up to four characters, including a plus sign, for a count. It sits at the icon's upper trailing corner and uses `error` with `on-error`. **[AM]** `matBadge`. **[Project]** A badge's meaning is also in the control's accessible name: "Notifications, 3 unread".

**The label badge [Project].** Material 3 has no component for a short status or category label that stands on its own, in a table cell or beside a title. The project's is `app-badge` in `src/app/shared/components/badge/`. Its anatomy, sizes, and variants follow shadcn/ui's badge, at the product owner's request.

| Property | Value |
| --- | --- |
| Height | 18px: the 16px line of the text and the 1px border. 16px minimum (`space200`) for a badge that holds only an icon. It was 20px with 12px text until 2026-12-25. Measured in the Supabase dashboard, the reference the product owner gave, a badge is 16px to 18px high. Its text is 9px in capitals there, which this project does not follow: the smallest text is 11px, in sentence case. |
| Padding | None block, `space75` (6px) inline |
| Shape | `corner-full` |
| Text | `label-small` (11px), one line |
| Icon | Optional, 12px, before or after the label, with a `space50` gap |
| Border | 1px, transparent except in the outline variant. It keeps the shape visible in forced-colors mode. |

| `variant` | Container | Label | Use |
| --- | --- | --- | --- |
| `default` | `primary` | `on-primary` | The one label that must stand out |
| `secondary` | `surface-container` | `on-surface` | A neutral state or category |
| `destructive` | `error` at 10% in light and 20% in dark | `error` | Failed, removed, out of stock |
| `outline` | None, with an `outline-variant` border | `on-surface` | Low emphasis, or beside other badges |
| `ghost` | None | `on-surface` | The least emphasis |
| `success` | `success-container` | `on-success-container` | A positive state |
| `warning` | `warning-container` | `on-warning-container` | Needs attention |
| `info` | `info-container` | `on-info-container` | For information |

- The label states the meaning. The color only repeats it.
- It is not interactive and takes no focus. A removable or selectable label is a chip.
- The 10% and 20% tints of the destructive variant are part of this specification, and are the only place those values are used.
- Component tokens: `--osa-badge-container-color`, `--osa-badge-label-text-color`, `--osa-badge-outline-color`, `--osa-badge-container-shape`.
- An icon inside is `<hugeicons-icon class="size-3" … aria-hidden="true" />`.

### Menus

**Purpose [M3].** A temporary list of actions or options, opened from a button, an icon button, a text field, or a secondary click.

**Do not use** for actions that should always be visible (a toolbar), or in a compact window for many items or long labels (a bottom sheet).

**Specification, baseline.**

| Property | Value |
| --- | --- |
| Width | 112px minimum, 280px maximum |
| Shape | `corner-extra-small` (4px) |
| Item height | 48px |
| Item padding | 12px, with 12px between parts |
| Icons | 24px, `on-surface-variant` |
| Label | `label-large`, `on-surface` |
| Divider | 1px, with 8px above and below |
| Container | `surface-container`, level 2 |
| Selected item | `secondary-container` in the baseline tokens |

**Behavior [M3].** Appears in front of everything, next to its trigger, and moves to stay inside the window. Closes on selection, on Escape, and on a click outside. A multi-select menu stays open. It scrolls when items do not fit. An unavailable item is shown disabled, not removed. An item holds one action: no buttons or switches inside.

**Accessibility [M3].** Focus moves to the first item. Arrow keys move. Typing a letter jumps to an item. Space or Enter selects. Escape closes and returns focus to the trigger. Left and right arrows open and close a submenu. Disabled items are focusable and not selectable. Targets are 48px.

**Angular Material [AM].** `mat-menu` with `matMenuTriggerFor`. Container `surface-container`, `corner-extra-small`, level 2. For custom menus, the CDK menu.

**Expressive (November 2025).** "Vertical menus": 16px container corners, 4px item corners, `surface-container-low`, grouped layouts, a `tertiary-container` selected state. Not adopted.

**The menu [Project].** The panel is restyled from the baseline above to be compact and to match the select dropdown described under [Text fields](#text-fields). All of it is in `src/theme/material/components/_menu.scss`, and it applies to every `mat-menu`, the account menu included.

| Part | Value |
| --- | --- |
| Panel | Floats `space50` (4px) from its trigger. `surface` in light and `surface-container` in dark, a 1px `outline-variant` border, `corner-medium`, level 2, `space50` padding. Width stays 112px to 280px. |
| Item | 28px high (`space350`), `space100` inline padding, `corner-small`, `body-medium`. The hover and focus state layers take the item's rounded shape. |
| Icon | A Hugeicons icon that carries `matMenuItemIcon`: 14px, `on-surface-variant`, `space100` before the label. The theme sizes, colors, and spaces it, so the template adds no classes. |
| Submenu arrow | A 16px chevron in the label color at the trailing edge, in place of Angular Material's triangle. It mirrors in right-to-left. |
| Submenu | Opens beside its parent with a `space100` gap, and its first item lines up with the item that opened it. |
| Divider | `outline-variant`, `space50` above and below, running the full width of the panel. |

**[Deviation]** Material 3 keeps menu items at 48px and does not densify menus. Items here are 28px, the height of a button: the product is used with a pointer on desktop, where a 48px row makes a short list of actions look oversized next to 28px buttons and 36px fields. 32px is above the 24px minimum target in [accessibility.md](./accessibility.md#6-target-size). A touch-first screen should use a bottom sheet for long lists, as the rule above already says.

**In code [Project].**

- An item with an icon is `<button mat-menu-item><hugeicons-icon matMenuItemIcon [icon]="…" aria-hidden="true" />Label</button>`. Do not wrap the icon and label in a flex container.
- A root menu and a submenu need different offsets, and Angular Material gives their panels the same classes. The theme tells them apart by the backdrop the CDK overlay adds only for a root menu. A context menu has no backdrop and is placed like a submenu, next to the pointer.
- An item that deletes is the last one, after a `mat-divider`, and carries `class="destructive"`, which puts its label and icon in `error`.
- A context menu (`matContextMenuTriggerFor`) is never the only way to reach its actions. Put an icon button on the same element that opens the same menu, because a secondary click is not available to keyboard and many touch users.
- A menu built from data uses `app-nested-menu` in `features/components/components/nested-menu/`, which renders one level and itself for each branch. Its tree type is `MenuNode` in `models/menu.model.ts`.
- Keep nesting to two levels where the content allows.

---

## Global elements

Styles the browser draws for every page. They are defined once, in `src/theme/base/`, and are never styled in a component or a template.

### Scrollbar

**[M3]** Material 3 has no scrollbar specification. **[Project]** The scrollbar is specified here from the foundations.

**Purpose.** A quiet scrollbar that stays out of the way of the content and is still visible enough to find and grab.

**Specification.**

| Property | Value |
| --- | --- |
| Slot | 12px (`space150`), on both axes |
| Thumb at rest | 4px wide, `on-surface` at 20% opacity, `corner-full` |
| Thumb on hover or drag | 8px wide, `outline` |
| Track and corner | Transparent |
| Arrow buttons | None |

**How it works.**

- Chromium and Safari are styled with `::-webkit-scrollbar`. The thumb fills the 12px slot and shows a narrower pill by clipping its background to the padding box inside a transparent border. It grows on hover by shrinking that border, so the slot width never changes and the layout does not shift.
- Firefox does not support those pseudo-elements, so it gets the standard `scrollbar-color` with the same roles, at its default width. The rule sits inside `@supports not selector(::-webkit-scrollbar)`, because setting `scrollbar-color` or `scrollbar-width` in Chromium turns the pseudo-element styling off.
- No `prefers-contrast` rule is needed. The `on-surface` and `outline` roles already change under the high-contrast scheme.
- **[Deviation]** The resting thumb is deliberately soft, about 1.5:1 against `surface`, which is below the 3:1 that WCAG 1.4.11 asks of a control's boundary. It is a product decision for a quieter page. The thumb reaches `outline`, which has more than 3:1, as soon as the pointer is over it, and scrolling never depends on the thumb: the wheel, touch, and the keyboard all work.

**Rules.**

- The hovered and dragged thumb must keep 3:1 against the surface behind it, since the track is transparent (WCAG 1.4.11). `outline` was measured at 3.4:1 or more on every surface role in light, dark, and high contrast. The resting thumb is the one exception, described above. Do not make it lighter than it is.
- Do not transition or animate scrollbar colors or sizes.
- Do not set `scrollbar-width: thin`. A thin native thumb is too small a target.
- Do not hide the scrollbar of a region that scrolls. **[Deviation]** One region does: the collapsed sidebar rail. It is 48px wide and its items are 32px, so the 12px scrollbar squeezed the items and cut their icons off. The rail still scrolls by wheel, touch, and keyboard, and an item cut by its edge shows there is more. The rule is the `scrollbar-hidden` class in `src/theme/base/scrollbar.css`, which the shell applies only while the sidebar is collapsed.
- A scrollable region with no focusable element inside takes `tabindex="0"`, a role, and a label, so it can be scrolled from the keyboard. See [accessibility.md](./accessibility.md#84-scrollable-regions-project).

### Text selection

**[M3]** Material 3 has no text selection specification. **[Project]**

**Specification.** Selected text takes `primary-container` as its fill and `on-primary-container` as its text color: a role pair, so the text keeps its contrast (7.2:1 in the standard schemes).

**Rules.**

- Always set the fill and the text color together. A translucent overlay of one color leaves the text color unchanged and can drop below 4.5:1 in dark mode.
- No `prefers-contrast` rule is needed. Under the high-contrast scheme the pair becomes a dark fill with light text by itself.
- Do not disable selection on content with `user-select: none`. It breaks copying, translation tools, and assistive technology. Limit it to interface chrome such as drag handles.

---

## Reference pages

**[Project]** The Typography and Color pages under Foundations in the sidebar document the foundations inside the product. Two components exist only for them, in `src/app/features/foundations/components/`. They are not for product screens.

**[Project]** The pages under Components in the sidebar show each component with headings only: the page title, and a title for each example. They carry no describing text, under the title or under an example. What a component is for and how it behaves is written in this file. Text that an example needs in order to work, such as the body of a card or the result of a dialog, is part of the example and stays. The product owner asked for this on 2026-12-26. Typography and Color keep their descriptions.

### Type specimen

`app-type-specimen` shows one type style: a sample set in the style, then its name, its use, its utility class and token, and its size, line height, weight, and tracking. The four measurements are read from the running theme by the page and passed in, so the page cannot disagree with the theme. A style this project made smaller than Material 3 carries a secondary badge that says so. The style name is an `h4`, under the role (`h3`) and the section (`h2`).

### Color swatch

`app-color-swatch` shows one color role, or a fill with the content color that belongs on it. The tile is painted with the role and, where there is a pair, holds sample text in the content color, so the pairing is seen and not only described. Below it: the role name (`h3`), what it is for, the places that use it as outline badges, and for each role its value in the running theme, its token, and its utility class. An outline role is shown as a 1px bordered box on `surface`.

| Token | Sets | Fallback |
| --- | --- | --- |
| `--osa-color-swatch-container-color` | The fill of the tile | `surface` |
| `--osa-color-swatch-label-text-color` | The sample text on the tile | `on-surface` |
| `--osa-color-swatch-outline-color` | The border of the sample box | `outline-variant` |

The component sets the three tokens on itself from the role it is given, as [implementation-guidelines.md](./implementation-guidelines.md#73-angular-specifics) requires for a value that comes from script. The values shown are measured: the page resolves each token on a hidden element and prints the result, again whenever the theme, the system color scheme, or the contrast setting changes. A hex value on this page is for reading, never for copying into code.

---

## 4. Components added by M3 Expressive

Recorded so they are known. None is available in Angular Material 22, and M3 lists their web implementations as unavailable.

| Component | What it is |
| --- | --- |
| Button groups | A container that coordinates the shape and width of several buttons. The connected group replaces the segmented button. |
| Split button | An action joined to a menu of related actions |
| FAB menu | Two to six related actions opening from a FAB. Replaces the speed dial. |
| Toolbars | Docked or floating bars of page actions. The docked toolbar replaces the bottom app bar. |
| Loading indicator | An indeterminate indicator for waits under five seconds |
| Scroll fields | Picking a value by scrolling |
| Carousel | A scrolling row of visual items that change size |

M3 also marks the segmented button as no longer recommended. **[AM]** `mat-button-toggle-group` is the available equivalent of a connected button group, and the project uses it for choosing between two to five views.

---

## 5. Recording a component decision

When a component is added, customized, or deviates from this file, add to its section:

- The Angular Material overrides applied app-wide, with the token and the value.
- The component tokens a custom component exposes.
- Any density applied and the target size that results.
- Any deviation from the specification, with its reason.

Decisions recorded so far, beyond those marked **[Project]** above:

| Decision | Detail |
| --- | --- |
| Density `-5` for every component | Set in the root theme. Sizes are in [spacing-and-density.md](./spacing-and-density.md#63-density-rules-for-this-project-project). |
| Outlined form fields by default | `MAT_FORM_FIELD_DEFAULT_OPTIONS` in `src/app/app.config.ts` |
| Hugeicons as the icon set | `@hugeicons/angular` and `@hugeicons/core-free-icons`. No icon font is loaded and `mat-icon` is not used. |
| 28px icon buttons with 14px icons | `src/theme/material/components/_icon-button.scss` sets the icon button to density `-3` with `mat.icon-button-density` and the icon to 14px with `mat.icon-button-overrides((icon-size: 0.875rem))`. At the root density of `-5` the button is 24px, which leaves too little around the icon. The button applies the icon size to any `svg` inside it. Until 2026-12-25 it was 32px with a 20px icon. |
| 8px corners on controls, 12px on containers | See [shape-system.md](./shape-system.md). |
| Smaller FABs: 40px, and 32px for the small one | `src/theme/material/components/_fab.scss`. Angular Material has no token for the FAB's size and density does not change it, so the file sets the size, the shape, and the icon size. A 56px FAB was twice the height of every other control. |
| A smaller type scale than Material 3's | The `$type-scale` map in `src/theme/material/material-theme.scss`. See [typography.md](./typography.md#33-the-compact-scale-of-this-project-deviation). |
| Control heights in rem, and buttons that grow | Angular Material's density sets heights in px, so with a larger browser font size the text outgrew its control. `_button.scss`, `_icon-button.scss`, `_checkbox.scss`, and `_table.scss` set the button, icon button, checkbox state layer, and table row heights from spacing tokens, which are rem. A button's height is a minimum: a label that wraps makes the button taller, as [typography.md](./typography.md#72-wrapping-and-truncation-m3) requires. |
| 12px of horizontal padding in buttons, 8px in text buttons | `src/theme/material/components/_button.scss` sets the `horizontal-padding`, `icon-offset`, and `icon-spacing` tokens of the five button configurations. A leading icon sits 10px from the edge of the button and 6px from the label. |
| A 14px sort arrow in table headers | `src/theme/material/components/_table.scss`. Angular Material draws a 24px arrow beside the 12px header label and has no token for its size. The rule sizes the arrow and centers it in its box. |
| 12px of horizontal padding in table cells | `src/theme/material/components/_table.scss`. Angular Material has no token for it, so the rule sets `padding-inline` on the header, body, and footer cells. A block inside a cell that must reach the edges of the table uses the same step. |
| 14px icons inside labelled buttons, spaced by the theme | `src/theme/material/components/_button.scss`. Angular Material sizes and spaces only `mat-icon` inside a button, which the project does not use. The file gives a `hugeicons-icon` that carries `matButtonIcon` the same margins, from the same Angular Material tokens, in all five button configurations and the extended FAB. The size is 14px, not Angular Material's 18px. It is a product decision for the 28px button at density `-5`: the icon is a small accent beside the label, not its equal. It is smaller than Material 3's rule that an icon beside text has the size of the text, and at this size the icon's strokes render under 1px. FAB icons stay 24px. |
| 8px corners on the five button configurations | `mat.button-overrides` in `src/theme/material/components/_button.scss` sets each `*-container-shape` to `corner-small`, to match text fields. Angular Material's default is `corner-full`. Icon buttons and FABs are not changed. |
| White page background in light | `mat.theme-overrides` in `src/theme/material/material-theme.scss` sets `surface`, `surface-bright`, and `background` to neutral tone 100 in light. See [color-system.md](./color-system.md). |
| Border color and shadows from shadcn/ui | `mat.theme-overrides` in `src/theme/material/material-theme.scss` sets `outline-variant` and `level1` to `level5`. Values and reasons: [color-system.md](./color-system.md) and [elevation-and-depth.md](./elevation-and-depth.md#45-changing-the-shadows). The outlined button's border is moved from `outline` to `outline-variant` in `_button.scss`, which is allowed because its label carries the contrast. Form field outlines stay on `outline`. |
| 28px form fields with 12px input text, and Hugeicons inside form fields spaced by the theme | `src/theme/material/components/_form-field.scss`. `mat.form-field-overrides` sets the five `container-text-*` tokens to `body-medium`, the resting and hover outline colors, and `outlined-container-shape`. It also sets `container-height` to `space350` (28px) and `container-vertical-padding` to `space75` (6px): with the 16px line of `body-medium` that centers the text in a 28px field. Angular Material's own smallest field is 36px. Angular Material pads only `mat-icon` inside a field's prefix and suffix. The file gives a `hugeicons-icon` that carries `matIconPrefix` or `matIconSuffix` a 14px size, 10px of space on the field's edge and 8px toward the text. The field itself has 10px (`space125`) of padding at each side, not Angular Material's 16px, which was a large share of a 28px field. The Supabase dashboard, the product owner's reference, uses 10px. It also sets an icon button in either slot to 24px with a 14px icon, through `mat.icon-button-overrides`, so it sits 2px inside the 28px field. |
| 8px of padding above and below the paginator | `src/theme/material/components/_paginator.scss`. The bar is 52px on one line. See [Tables](#tables). |
| Compact menus: 28px items, bordered `corner-medium` panel | `src/theme/material/components/_menu.scss`. A recorded deviation from M3's 48px items. See [Menus](#menus). |
| Table header: 36px, tinted, `label-medium` | `src/theme/material/components/_table.scss`. See [Tables](#tables). |
| Label badge after shadcn/ui | `src/app/shared/components/badge/`. See [Badges](#badges). |
| Semantic colors from Tailwind's palette | `src/theme/system/extensions.css`. A recorded deviation from the M3 procedure. See [color-system.md](./color-system.md#92-in-this-project-project). |
| Morphing toasts after goey-toast, not `MatSnackBar` | Recorded deviations for the component and for its spring motion. `src/app/core/notifications/`. See [Snackbar](#snackbar). |
| Sidebar for primary navigation | Built on `mat-sidenav` and `mat-tree`. See [Sidebar](#sidebar). |
| Tabs after shadcn/ui: a muted track with a sliding pill | `src/theme/material/components/_tabs.scss` and `app.config.ts`. See [Tabs](#tabs). |
| A stepper, which M3 does not have | `src/theme/material/components/_stepper.scss`. See [Stepper](#stepper). |
| Dialogs: white or `surface-container`, bordered, 16px corners, 400px wide, filled confirming action | `src/theme/material/components/_dialog.scss` and `app.config.ts`. See [Dialogs](#dialogs). |
| A 2px gradient loading bar | `src/app/shared/components/loading-bar/`. Recorded deviations from M3's 4px solid indicator. See [Progress indicators](#progress-indicators). |
| Skeleton drawn on the real elements, with a sweep and no fade | `src/theme/patterns/skeleton.scss` and `src/app/shared/directives/skeleton.ts`. See [Skeleton](#skeleton). |

---

## Not verified

- **Loading states.** M3 gives the wait-time rule and one indicator for a group. Which indicator fits which wait, what gets a skeleton, and the 10 second rule are project conventions.
- **ARIA roles.** M3 gives keyboard behavior and only occasionally a role. Roles in this file come from the ARIA Authoring Practices and from Angular Material's implementations.
- **Tables.** No M3 specification exists. The table section is a project specification.
- **Sliders, time pickers, badges, carousel, button groups, split buttons, FAB menu, toolbars, loading indicator, scroll fields.** Only their overview pages were read.
- **Token values in dark and other contexts.** Component tokens were read in the light, default-contrast context.
- **Conflicts on the M3 site, both values recorded here:** two-line snackbar height (68 and 64 px), tab height (48 and 47 px, the divider accounting for the difference), tab divider color, inset divider margins, radio preselection, text field Expressive corner radius, vertical menu item height (44 and 48 px), full-screen dialog container color, side sheet close button (optional and required).
- **Checkbox keyboard table** on the M3 site describes chips.
- **Button hover elevation.** The M3 tokens are marked deprecated, so whether buttons lift on hover is unclear. Angular Material's behavior is used.
- **Disabled container opacity** is 10% in current M3 button tokens and 12% in Angular Material and older tokens.
- **Outlined button colors** differ between Angular Material (`primary` label, `outline` border) and current M3 tokens (`on-surface-variant` label, `outline-variant` border).
- **Durations for component motion** are not stated by M3. See [interaction-and-motion.md](./interaction-and-motion.md#75-project-defaults-project).
- **Angular Material values** other than those read directly from the package (heights, widths, appearance names, surface roles, shapes) should be checked against the component's Styling tab before relying on them.

## References

Each M3 component has four pages: `/overview`, `/specs`, `/guidelines`, `/accessibility`.

- Components index: https://m3.material.io/components
- All buttons: https://m3.material.io/components/all-buttons
- Buttons: https://m3.material.io/components/buttons/overview
- Icon buttons: https://m3.material.io/components/icon-buttons/overview
- FAB: https://m3.material.io/components/floating-action-button/overview
- Extended FAB: https://m3.material.io/components/extended-fab/overview
- Chips: https://m3.material.io/components/chips/overview
- Text fields: https://m3.material.io/components/text-fields/overview
- Checkbox: https://m3.material.io/components/checkbox/overview
- Radio button: https://m3.material.io/components/radio-button/overview
- Switch: https://m3.material.io/components/switch/overview
- Date pickers: https://m3.material.io/components/date-pickers/overview
- App bars: https://m3.material.io/components/app-bars/overview
- Navigation bar: https://m3.material.io/components/navigation-bar/overview
- Navigation rail: https://m3.material.io/components/navigation-rail/overview
- Navigation drawer: https://m3.material.io/components/navigation-drawer/overview
- Tabs: https://m3.material.io/components/tabs/overview
- Search: https://m3.material.io/components/search/overview
- Cards: https://m3.material.io/components/cards/overview
- Dialogs: https://m3.material.io/components/dialogs/overview
- Bottom sheets: https://m3.material.io/components/bottom-sheets/overview
- Side sheets: https://m3.material.io/components/side-sheets/overview
- Lists: https://m3.material.io/components/lists/overview
- Divider: https://m3.material.io/components/divider/overview
- Snackbar: https://m3.material.io/components/snackbar/overview
- Tooltips: https://m3.material.io/components/tooltips/overview
- Progress indicators: https://m3.material.io/components/progress-indicators/overview
- Menus: https://m3.material.io/components/menus/overview
- Angular Material components: https://material.angular.dev/components/categories
- ARIA Authoring Practices, patterns: https://www.w3.org/WAI/ARIA/apg/patterns/
