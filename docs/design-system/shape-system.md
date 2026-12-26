# Shape System

The corner radius scale, its tokens, and the rules for giving components and containers their shape.

Source labels are defined in the [README](./README.md#source-labels).

Related: [design-tokens.md](./design-tokens.md), [component-guidelines.md](./component-guidelines.md), [elevation-and-depth.md](./elevation-and-depth.md).

---

## 1. What shape does

**[M3]** Shape directs attention, identifies components, communicates state, and expresses brand. In M3 it is mostly a matter of corner radius: how round the corners of a container are.

Principles from M3:

- **Shape is versatile, not semantic.** Do not give one shape a fixed meaning. Roundness is not a code for "clickable" or "selected".
- **Tension.** Combining rounder and squarer shapes draws attention and can mark a state, such as a selected item becoming rounder.
- **Restraint.** Unexplained differences in shape add clutter. Unusual shapes belong to visual elements, not to containers of text.

**Why a scale exists.** If each component chose its own radius, the interface would read as parts from different products. A scale of a few steps gives components a family resemblance and lets the whole product become rounder or sharper by changing a few values.

---

## 2. The corner radius scale

### 2.1 Material 3 [M3]

M3 defines ten steps. Three of them were added with M3 Expressive in May 2025.

| Step | M3 token | Value |
| --- | --- | --- |
| None | `md.sys.shape.corner.none` | 0 |
| Extra small | `md.sys.shape.corner.extra-small` | 4px |
| Small | `md.sys.shape.corner.small` | 8px |
| Medium | `md.sys.shape.corner.medium` | 12px |
| Large | `md.sys.shape.corner.large` | 16px |
| Large increased | `md.sys.shape.corner.large-increased` | 20px |
| Extra large | `md.sys.shape.corner.extra-large` | 28px |
| Extra large increased | `md.sys.shape.corner.extra-large-increased` | 32px |
| Extra extra large | `md.sys.shape.corner.extra-extra-large` | 48px |
| Full | `md.sys.shape.corner.full` | Fully rounded |

"Full" means a pill or a circle. Earlier versions of M3 defined it as 50% of the component's size.

Directional tokens round only some corners: `md.sys.shape.corner.extra-small.top`, `.large.top`, `.large.start`, `.large.end`, `.extra-large.top`.

M3 also has value tokens (`md.sys.shape.corner-value.small`, and so on) for setting a single corner, used for the inner corners of closely grouped items such as menus and split buttons.

### 2.2 Angular Material [AM]

Angular Material emits twelve shape tokens: seven symmetric steps and five directional ones.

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

Angular Material does not ship the three steps M3 Expressive added: large increased (20px), extra large increased (32px), and extra extra large (48px).

`--mat-sys-corner-large-start` and `--mat-sys-corner-large-end` hold physical values, so they do not mirror in right-to-left layouts. See section 5.3.

### 2.3 The scale in this project [Project]

- **The seven Angular Material steps are the project's corner scale.** Every rounded corner uses one of them.
- **The three Expressive steps are not adopted.** Angular Material's components do not use them, and M3 marks most Expressive web implementations as unavailable. If a design needs one, add it as an extension token with M3's own name and value, following [the rules for adding tokens](./design-tokens.md#8-rules-for-adding-tokens):

  | Reserved name | Value |
  | --- | --- |
  | `--oem-sys-corner-large-increased` | `20px` |
  | `--oem-sys-corner-extra-large-increased` | `32px` |
  | `--oem-sys-corner-extra-extra-large` | `48px` |

  These names are reserved, not defined. Do not use them until the token is added and this file is updated.
- No radius is written as a literal. The one computed exception is the nested corner in section 4.

---

## 3. Which step to use

### 3.1 What Angular Material components use [AM]

Verified in the installed package. A custom component should take the step of the Angular Material component it most resembles.

| Step | Components |
| --- | --- |
| None | List item container, progress bar track |
| Extra small (4px) | Checkbox **[Deviation]** (Angular Material: 2px), menu, autocomplete panel, snackbar, tooltip, time picker panel |
| Small (8px) | **[Deviation]** Every 28px control: button (all five configurations, Angular Material: full), icon button (Angular Material: full), text field (Angular Material: extra small), sidebar menu item **[Project]**, small FAB (Angular Material: medium). Also an item inside a menu or a select panel. |
| Medium (12px) | Card (elevated, filled, outlined), a table's container, menu and select panels, FAB and extended FAB **[Deviation]** (Angular Material: large) |
| Large (16px) | Date picker calendar, navigation drawer container |
| Extra large (28px) | Dialog, button toggle group, date picker in its touch dialog |
| Full | Badge, switch track and handle, slider track and handle, list active indicator, avatar |

**[Deviation]** Controls are `corner-small` (8px) and the containers that hold them are `corner-medium` (12px). A 28px control with a 12px corner is close to a pill, and it had the same corner as the card around it, so the two did not read as different things. With 8px inside 12px the corner of a control follows the corner of its container, as an item in a menu already did (the panel's 12px less its 4px padding). The Supabase dashboard, the reference the product owner gave, uses 8px on its 26px controls. Until 2026-12-25 buttons, text fields, and sidebar items were `corner-medium`, and the icon button was a circle. The button corners are set in `src/theme/material/components/_button.scss`, the icon button in `_icon-button.scss`, the text field in `_form-field.scss`, and the FABs in `_fab.scss`.

### 3.2 What Material 3 specifies [M3]

The M3 corner radius page describes `corner.full` as the step for badges, buttons, icon buttons, sliders, switches, and the search bar, and states in its text that cards use medium and that buttons map to full by default. Its diagram of the ten steps shows example components per step, but as illustration, not as a specification, and it reflects M3 Expressive shapes that differ from Angular Material's. Component-level shapes are in [component-guidelines.md](./component-guidelines.md).

### 3.3 Choosing a step for a custom element [Project]

| Element | Step |
| --- | --- |
| Full-width bars, panes that touch the window edge, table rows | None |
| Small inline elements: tags, inline code, tooltips, snackbars, menus, text inputs, checkboxes | Extra small |
| Compact controls and rows: an item in a dense list, a segmented control, a small thumbnail | Small |
| Cards, tiles, banners, media in content | Medium |
| Prominent floating elements, side sheets, navigation containers, large media | Large |
| Dialogs, bottom sheets (top corners), large hero containers | Extra large |
| Buttons, chips that represent a selection, badges, avatars, switches, progress tracks | Full |

Rules:

- **Size and roundness go together.** A larger container takes a larger step. A small element with a large radius loses its shape, and a large surface with a small radius looks rigid.
- **[M3] Do not use large or full corners on information-dense containers.** Large corners clip content at the corners. A card of dense data stays at medium or below.
- **Edges that touch the window are square.** A sheet attached to the bottom edge rounds only its top corners.
- **Same kind, same shape.** Every card of one kind has the same radius. Do not vary radius to add interest.
- **All four corners match.** One element has one radius on every corner. Different radii on the corners of one box make it look bent. The exceptions are shapes with a reason that can be named, listed in [section 5.3](#53-asymmetric-and-directional-shapes).
- **State may change shape, within the scale.** A selected item may move to a rounder step. It does not take an arbitrary radius.

---

## 4. Nested shapes

**[M3]** A rounded element inside a rounded container must not reuse the outer radius, or the two curves look uneven. The inner radius is the outer radius minus the padding between them.

```
inner radius = outer radius − padding
```

M3's example: 48px outside, 14px of padding, 34px inside.

**[Project]** Compute it from the tokens. This is the only place a radius may be calculated instead of taken directly from a step.

```css
.panel {
  padding: var(--oem-sys-space100);
  border-radius: var(--mat-sys-corner-large);
}

.panel__item {
  border-radius: max(
    0px,
    calc(var(--mat-sys-corner-large) - var(--oem-sys-space100))
  );
}
```

- If the result is zero or negative, the inner element is square.
- If the padding is larger than the outer radius, the inner element chooses its own step from the scale.
- An image that fills a container to its edge takes the container's radius through `overflow: hidden` on the container, not a radius of its own.

### 4.1 Rounded inside rounded [Project]

Adopted on 2026-12-25 from the border radius usage guidance of the Telerik and Kendo UI design system, which the product owner asked the project to follow. Its three rules are this one, "All four corners match" in section 3.3, and [section 4.2](#42-shape-and-emphasis-project).

- **An element set inside a rounded container is rounded too, and less than its container.** A square box with space around it inside a rounded card looks like it belongs to another product. The inner radius comes from the rule above, or from the scale when the padding is larger than the outer radius.
- **This is about elements that sit inside with space around them**: a control in a card, a tab in its track, an item in a menu, a tile in a panel. An element that runs from edge to edge of its container is not nested in this sense: a table row, a header bar, a divider. It stays square and the container clips it.
- **A focus ring counts.** A ring drawn inside a rounded container takes the container's corners. The scrollable region of a table does this in `src/theme/base/document.css`: its inner ring was square inside a 12px box.
- A circle or a pill inside a rounded container is in the same family and needs no change: an avatar in a card, a badge in a tab.
- The reverse is not a fault. A square surface that touches the window, such as the page, the sidebar, or a full-screen dialog, holds rounded controls.

What the product does today, checked on every page and overlay on 2026-12-25:

| Container | Corner | Nested element | Corner |
| --- | --- | --- | --- |
| Card, table container, tab panel, stepper box | 12px | Button, text field, select | 8px |
| Menu and select panel, 4px padding | 12px | Item | 8px |
| Tab track, 4px padding | 12px | Tab and its pill | 8px |
| Dialog, 24px padding | 16px | Button, text field | 8px |
| Toast | Full | Action, close button | Full |

### 4.2 Shape and emphasis [Project]

- **The primary action never looks the same as a secondary one.** If two actions side by side share one style, nothing says which one matters. The primary action is a filled button and the others are text or outlined buttons: see [component-guidelines.md](./component-guidelines.md#buttons).
- **A different shape is one way to mark the primary action, and the project uses it once.** The floating action button is `corner-medium` where every other control is `corner-small`. Buttons in a row keep one radius and differ by fill, so that "Same kind, same shape" holds.
- Do not give a button a rounder corner to make it stand out. Change its configuration.

---

## 5. Shape families and asymmetric shapes

### 5.1 Families [M3]

M3 allows the corner family to change from rounded to cut, where the corner is a straight diagonal instead of a curve. A cut corner needs extra padding so content is not clipped.

**[Project]** This project uses the rounded family only.

### 5.2 The shape library and shape morphing [M3]

M3 Expressive added a library of 35 decorative shapes and the ability to morph between them. They are used for visual elements such as image masks and avatars, in the standard button group, and in the loading indicator. M3 lists them as available in the Figma kit, Jetpack Compose, and Android Views, and states that shape morphing is not currently available on the web.

**[Project]** Not adopted. Decorative shape is limited to the corner scale and to circular or pill masks.

### 5.3 Asymmetric and directional shapes

**[M3]** Symmetric and asymmetric shapes use the same scale. Asymmetric corners appear where items are closely grouped, as in a menu or a split button, where the inner corners are smaller than the outer ones.

**[Project]** For one-sided rounding, prefer logical longhand properties with a symmetric token, so the shape mirrors in right-to-left layouts:

```css
.side-sheet {
  border-start-start-radius: var(--mat-sys-corner-large);
  border-end-start-radius: var(--mat-sys-corner-large);
}

.bottom-sheet {
  border-radius: var(--mat-sys-corner-extra-large-top);
}
```

The `-top` tokens are safe in both directions. Avoid `--mat-sys-corner-large-start` and `--mat-sys-corner-large-end` in custom components for the reason given in section 2.2.

**[Project]** An asymmetric shape needs a reason that can be named, because "All four corners match" is the rule ([section 3.3](#33-choosing-a-step-for-a-custom-element-project)). The product has two, and no others:

| Element | Shape | Reason |
| --- | --- | --- |
| The sidebar as a drawer in a narrow window | Square where it touches the window edge, `corner-small` on the two free corners | An edge that touches the window is square |
| The loading bar | Square at its start, `corner-full` at its tip | The start touches the edge of its container, and the tip is the moving end |

A text field's outline is drawn by Angular Material in three pieces that each round one side. Together they are one box with four equal corners.

---

## 6. Shape and other foundations

- **Outline.** A border follows the corner radius. Outline color and width are in [color-system.md](./color-system.md#4-color-roles).
- **Focus indicator.** The focus ring follows the shape of the element it surrounds. See [interaction-and-motion.md](./interaction-and-motion.md#5-focus-indicator).
- **State layer and ripple.** They are clipped to the component's shape.
- **Elevation.** A shadow follows the shape. Very round shapes with high elevation look detached, so floating elements use large, extra large, or full, not medium.
- **Targets.** Shape never reduces the interactive target. A circular control keeps the full square target of its size.

---

## 7. Accessibility

- Shape must not be the only signal of state. A selected item that becomes rounder also changes color, weight, or an icon, and exposes its state to assistive technology.
- Rounded corners must not clip text or focus indicators. Check dense content inside rounded containers at 200% text size.
- A shape change between states should animate briefly and respects reduced motion. See [interaction-and-motion.md](./interaction-and-motion.md#9-reduced-motion).
- Adjacent interactive elements need a visible boundary of 3:1 contrast where they would otherwise merge. Shape alone does not separate two same-colored buttons.

---

## 8. Tokens and examples

```css
.record-card {
  border-radius: var(--mat-sys-corner-medium);
}

.status-tag {
  border-radius: var(--mat-sys-corner-extra-small);
}

.avatar {
  border-radius: var(--mat-sys-corner-full);
}
```

Angular Material utility classes from `mat.system-classes()`: `mat-corner-xs`, `mat-corner-sm`, `mat-corner-md`, `mat-corner-lg`, `mat-corner-xl`, `mat-corner-full`.

Changing shape:

| Goal | How |
| --- | --- |
| Make the whole product rounder or sharper | `mat.theme-overrides((corner-medium: 16px))` for each step to change. Every component mapped to that step follows. |
| Change one Angular Material component | Its `overrides` mixin, with a system token as the value: `mat.button-overrides((filled-container-shape: var(--mat-sys-corner-small)))` |
| Change one custom component | Its own component token, defaulting to a system step |

Keep the steps in ascending order when overriding them. A scale where medium is larger than large breaks every rule in this file.

---

## 9. Do and do not

| Do | Do not |
| --- | --- |
| Take every radius from the scale | Write a radius in px |
| Match the Angular Material component the element resembles | Give two similar elements different radii |
| Subtract the padding for nested corners | Reuse the outer radius inside |
| Give one element the same radius on all four corners | Round one corner more than the others without a reason |
| Round an element that sits inside a rounded container | Put a square box inside a rounded one |
| Set the primary action apart, by fill or by shape | Style the primary and a secondary action alike |
| Keep dense containers at medium or below | Put large or full corners on a data-heavy card |
| Square the edges that touch the window | Round all four corners of an edge-attached sheet |
| Use logical corner properties | Use the physical start and end tokens in custom components |

---

## Not verified

- **Component-to-step mapping in M3.** The M3 corner radius page shows components per step only in an illustrative diagram, apart from the description of `corner.full` and the statement about cards and buttons. Section 3.1 is what Angular Material ships, and section 3.3 is a project convention.
- **The 35 library shapes and their names** are not listed on the pages read.
- **`corner.full` as a value.** M3 describes it as fully rounded without a number. `9999px` is Angular Material's implementation.

## References

- Telerik and Kendo UI design system, Border Radius, Usage: https://www.telerik.com/design-system/docs/foundation/border-radius/usage/
- Shape overview and principles: https://m3.material.io/styles/shape/overview-principles
- Corner radius scale: https://m3.material.io/styles/shape/corner-radius-scale
- Shape morph: https://m3.material.io/styles/shape/shape-morph
- Angular Material, Theming your components (Shape): https://material.angular.dev/guide/theming-your-components#shape
