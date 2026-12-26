# Elevation and Depth

How surfaces are separated and layered: elevation levels, tonal surfaces, shadows, scrims, and stacking order.

Source labels are defined in the [README](./README.md#source-labels).

Related: [color-system.md](./color-system.md#44-surface-roles) for the surface roles, [shape-system.md](./shape-system.md), [interaction-and-motion.md](./interaction-and-motion.md).

---

## 1. What elevation is

**[M3]** Elevation is the distance between two surfaces on the z-axis, measured in dp. It applies to every surface and component. An elevated surface must make three things readable: where its **edges** are, that it **overlaps** what is behind it, and how **far** it is from it.

M3 depicts elevation in three ways:

| Way | What it is |
| --- | --- |
| Tonal difference | The surface has a different surface color from what it sits on. **This is the default.** |
| Shadow | A shadow beneath the surface |
| Scrim | A translucent shade over everything behind the surface |

**Why it exists.** A screen is a stack of surfaces: a page, a bar over it, a menu over that, a dialog over everything. Without a consistent way to show the stack, users cannot tell what is in front, what is temporary, and what they can still reach.

**The change from Material 2.** M2 used shadows everywhere. M3 uses shadows only when they are needed and expresses most depth with color. An interface that follows M3 is flatter and calmer than an M2 one.

---

## 2. Elevation levels

### 2.1 The six levels [M3]

| Level | Distance | Use |
| --- | --- | --- |
| 0 | 0dp | Resting |
| 1 | 1dp | Resting |
| 2 | 3dp | Resting |
| 3 | 6dp | Resting |
| 4 | 8dp | Interaction states only |
| 5 | 12dp | Interaction states only |

- A component at rest uses level 0 to 3. Levels 4 and 5 are reserved for states the user causes, such as hover and drag.
- A level has no shadow or color of its own. It states relative position, and each platform decides how to draw it.
- Avoid changing the default elevation of a component, and use as few levels as possible.

### 2.2 Resting level of each component [M3]

| Level | Components at rest |
| --- | --- |
| 0 | App bar (not scrolled), filled, tonal, and outlined buttons, button groups, filled and outlined cards, carousel, chips, full-screen dialog, FAB inside a navigation rail, icon buttons, list, navigation rail, docked side sheet, slider, split button, tabs |
| 1 | Banner, modal bottom sheet, elevated button, elevated card, elevated chip, modal navigation drawer, modal side sheet |
| 2 | App bar (scrolled), menu, navigation bar, rich tooltip, toolbar |
| 3 | Date picker, modal dialog, extended FAB, FAB, search, time picker |

### 2.3 Elevation on interaction [M3]

- Hover or focus usually raises a component by one level. A hovered FAB goes from level 3 to level 4.
- A dragged element rises so it clearly floats above its neighbors.
- A raised element may lower again when something higher appears.
- Similar elements change elevation in the same way.

The current M3 button specification marks its hover-elevation tokens as deprecated, so not every component still lifts on hover. Follow the component's own specification in [component-guidelines.md](./component-guidelines.md).

---

## 3. Tonal surfaces

### 3.1 How it works [M3]

Depth is shown first by giving overlapping surfaces different surface color roles. In February 2023 M3 replaced its earlier model, where a surface was tinted more strongly the higher its elevation, with the five tone-based surface container roles. The consequences:

- **Surface color roles are not tied to elevation.** A surface container role is chosen for hierarchy and containment, not computed from a level.
- **`surface-tint` is deprecated.** Do not tint a surface by its elevation.
- Overlapping containment areas and components should use different color roles.

### 3.2 Choosing a surface role [Project]

| Layer | Role |
| --- | --- |
| The page | `surface` |
| A region set apart from the page: navigation area, side panel, toolbar area | `surface-container` |
| A container on the page: card, tile, list group | `surface-container-low` when the page is `surface`. `surface-container-lowest` on a `surface-container` region when the card should read as lighter than its surroundings. |
| A container inside a container | One step higher than its parent |
| An element that must stand out inside a container: a filled input, a chip, a code block | `surface-container-highest` |
| A temporary surface over the page: menu, popover | `surface-container` |
| A modal surface: dialog, sheet | `surface-container-high`. **[Project]** A dialog is `surface` in light and `surface-container` in dark, with a border: see [component-guidelines.md](./component-guidelines.md#dialogs). |
| A surface that must contrast with everything: snackbar, tooltip | `inverse-surface` |

Rules:

- Two surfaces that touch or overlap never use the same role.
- Nest in one direction. Each level of nesting goes one step higher in emphasis, and the direction does not reverse inside a container.
- Do not nest more than three levels. If a design needs a fourth, regroup the content or use a divider.
- A region keeps its surface role at every breakpoint **[M3]**.
- In dark mode this is the main way depth is visible, because shadows barely show on dark backgrounds. A design that relies on shadows alone fails in dark mode.

### 3.3 Edges without tone

When two surfaces cannot differ in tone, show the edge with a 1px border of `outline-variant`, as an outlined card does. A border and a shadow on the same surface is redundant: use one.

---

## 4. Shadows

### 4.1 When to use a shadow [M3]

M3's phrase for shadows is "less is more".

| Use a shadow | Do not use a shadow |
| --- | --- |
| The background is busy or patterned, such as an image or a map, and the element needs protection | A tonal difference already separates the surfaces |
| The element floats above content and can be moved or dismissed: FAB, menu, dialog | A co-planar pane, a section of a page, a card on a plain surface |
| An element lifts in response to interaction: hover, focus, selection, drag | To decorate, or to make a card look "clickable" |

A small, sharp shadow reads as close to the surface behind. A large, soft one reads as far.

### 4.2 Shadow tokens [AM]

Angular Material turns each level into a `box-shadow` value. The token holds the complete shadow, not a number.

| Token | Level | Distance | Value emitted |
| --- | --- | --- | --- |
| `--mat-sys-level0` | 0 | 0dp | Three zero-size layers (no visible shadow) |
| `--mat-sys-level1` | 1 | 1dp | `0 2px 1px -1px`, `0 1px 1px 0`, `0 1px 3px 0` |
| `--mat-sys-level2` | 2 | 3dp | `0 3px 3px -2px`, `0 3px 4px 0`, `0 1px 8px 0` |
| `--mat-sys-level3` | 3 | 6dp | `0 3px 5px -1px`, `0 6px 10px 0`, `0 1px 18px 0` |
| `--mat-sys-level4` | 4 | 8dp | `0 5px 5px -3px`, `0 8px 10px 1px`, `0 3px 14px 2px` |
| `--mat-sys-level5` | 5 | 12dp | `0 7px 8px -4px`, `0 12px 17px 2px`, `0 5px 22px 4px` |

Each value has three layers (umbra, penumbra, ambient) in the theme's shadow color at 20%, 14%, and 12% opacity. The shadow color is tone 0 of the neutral palette, which is black.

These shadow shapes are Angular Material's implementation. M3 specifies the levels and leaves the shadow values to each platform.

**[Project]** The project replaces all five shadows with softer ones. The table above is Angular Material's default. What the tokens hold in this project is in section 4.5.

```css
.floating-panel {
  background: var(--mat-sys-surface-container);
  box-shadow: var(--mat-sys-level2);
}
```

Utility classes from `mat.system-classes()`: `mat-shadow-1` to `mat-shadow-5`.

### 4.3 What Angular Material components use [AM]

| Level | Components |
| --- | --- |
| 0 | Filled card, outlined card |
| 1 | Elevated card, slider handle |
| 2 | Menu, select panel. The menu's shadow is computed when the theme is built and does not read `--mat-sys-level2`, so the project points it at the token with `mat.menu-overrides` in `src/theme/material/components/_menu.scss`. |
| 3 | FAB, small FAB, extended FAB |
| 4 | Hovered FAB |

### 4.4 Rules [Project]

- Tone first. Add a shadow only for a reason in the left column of section 4.1.
- A shadow is always a level token. Never write a `box-shadow` by hand, and never use `filter: drop-shadow()` for elevation.
- Resting elements use level 0 to 3. Levels 4 and 5 appear only during interaction.
- Pick the resting level of the M3 component the element most resembles (section 2.2).
- Interaction raises an element by one level at most.
- Animate a change of level. See [interaction-and-motion.md](./interaction-and-motion.md#7-duration-and-easing).
- No inner shadows, no colored glows, no text shadows.

### 4.5 Changing the shadows

All six shadows can be replaced app-wide with `mat.theme-overrides`, and every Angular Material component follows because they read the same tokens.

```scss
@include mat.theme-overrides(
  (
    level1: (
      0 1px 2px 0 color-mix(in srgb, var(--mat-sys-shadow) 30%, transparent),
      0 1px 3px 1px color-mix(in srgb, var(--mat-sys-shadow) 15%, transparent),
    ),
  )
);
```

The override value is written out as given, so it must be a complete `box-shadow`. If shadows are customized, each level must be visibly stronger than the one below it, and the values are recorded in this file.

**The project's shadows [Project].** The five levels hold the shadow scale used by shadcn/ui, which is Tailwind CSS's default scale. They are softer and more diffuse than Angular Material's. They are set in `src/theme/material/material-theme.scss`, in the theme's shadow color.

| Token | Value | Shadow color opacity | shadcn/ui uses it for |
| --- | --- | --- | --- |
| `--mat-sys-level1` | `0 1px 3px 0`, `0 1px 2px -1px` | 10% | Cards |
| `--mat-sys-level2` | `0 4px 6px -1px`, `0 2px 4px -2px` | 10% | Menus, popovers, select panels |
| `--mat-sys-level3` | `0 10px 15px -3px`, `0 4px 6px -4px` | 10% | Dialogs, sheets |
| `--mat-sys-level4` | `0 20px 25px -5px`, `0 8px 10px -6px` | 10% | Not used |
| `--mat-sys-level5` | `0 25px 50px -12px` | 25% | Not used |

The same values apply in dark mode, where a 10% black shadow is close to invisible. That matches shadcn/ui. In dark mode an elevated surface is told apart by its tone and its border, not its shadow, so an elevated component must not rely on the shadow alone there.

---

## 5. Scrims

**[M3]** A scrim is a translucent shade placed behind a modal surface. It tells the user that the content behind is temporarily unavailable. It uses the `scrim` color role at **32% opacity**, and appears under modals and expanded navigation.

**[AM]** The overlay backdrop used by dialogs and bottom sheets is black at 32%. The sidenav uses its own scrim: `neutral-variant20` at 40%.

**[Project]**

```css
.scrim {
  background: color-mix(in srgb, var(--mat-sys-scrim) 32%, transparent);
}
```

| Use a scrim | Do not use a scrim |
| --- | --- |
| Under a modal dialog, a modal sheet, a modal navigation rail | Under a menu, a tooltip, a popover, a snackbar |
| When the content behind must not be interacted with | Under a non-modal side sheet or a co-planar pane |

- A scrim means the content behind is inert: not clickable, not focusable, hidden from assistive technology. If the content should stay usable, there is no scrim.
- A click on the scrim dismisses the surface, unless losing the user's input would be destructive.
- Only one scrim is visible at a time. A dialog opened from a dialog does not darken the screen twice.
- On large screens **[M3]**, a floating pane is the default presentation and a scrim is optional. A side sheet for tools has none.

---

## 6. Layering and stacking order

M3 defines elevation as relative position and does not define z-index values. **[Project]** The stacking order follows from elevation: a higher level is in front.

| Layer | What lives there | How it is stacked |
| --- | --- | --- |
| Page content | Panes, cards, lists | Document order. No `z-index`. |
| Raised within content | A sticky table header, a dragged item, a hovered card | A small local `z-index` inside a container that creates its own stacking context |
| Application frame | App bar, navigation rail, navigation bar, toolbar | Above page content |
| Overlays | Menus, popovers, tooltips, dialogs, sheets, snackbars | The CDK overlay container |

**[AM]** Every Angular Material overlay is rendered in the CDK overlay container, a sibling of the application root with `z-index: 1000`. Overlays stack inside it in the order they open.

Rules:

- **Do not raise anything in the application to `z-index` 1000 or above.** It would cover menus and dialogs.
- Build menus, popovers, dialogs, and tooltips with the CDK overlay (or native `popover` and `<dialog>`, which use the browser's top layer). Do not position them with a hand-written `z-index`.
- Give a component that stacks its own children a local stacking context with `isolation: isolate`. Its internal `z-index` values then cannot escape it.
- Inside a stacking context, use the smallest values that work: `1`, `2`, `3`. A `z-index` of `999` is a sign of a missing stacking context.
- If shared stacking values are ever needed for the application frame, they become extension tokens under `--osa-sys-z-*` and are recorded here. None are defined today.

---

## 7. Floating components

| Component | Level | Surface | Scrim |
| --- | --- | --- | --- |
| FAB, extended FAB | 3 | `primary-container` (see the component) | No |
| Menu, select panel | 2 | `surface-container` | No |
| Rich tooltip | 2 | `surface-container` | No |
| Plain tooltip | Not stated by M3 | `inverse-surface` | No |
| Snackbar | 3 | `inverse-surface` | No |
| Dialog | 3 | `surface-container-high`. **[Project]** `surface` in light, `surface-container` in dark | Yes |
| Modal bottom sheet, modal side sheet | 1 | `surface-container-low` | Yes |
| App bar on scroll | 2 | `surface-container` | No |

**[M3]** Levels and surface roles are from the component token tables on m3.material.io. The menu row is the baseline menu: the M3 Expressive vertical menu uses `surface-container-low`. Full specifications are in [component-guidelines.md](./component-guidelines.md), which takes precedence over this summary.

A floating element is one the user can dismiss, move, or scroll under. Content that is always present beside other content is not floating: it is a pane, and it gets tone, not a shadow.

---

## 8. Accessibility

- **Edges must be perceivable.** M3 requires the edges of interactive components to meet accessible contrast ratios, and floating elements to contrast with what is beneath them. A shadow does not count toward the 3:1 non-text contrast requirement. Where an interactive surface has the same tone as its background, it needs a 3:1 outline or fill.
- **Do not signal state with elevation alone.** A selected or focused element also changes color, shows an indicator, or exposes the state to assistive technology.
- **Forced colors.** In Windows high-contrast mode, backgrounds and shadows are removed. Surfaces that rely on tone or shadow need a transparent `1px` border, which the system then draws in the forced color.

```css
.floating-panel {
  border: 1px solid transparent;
}
```

- **Modal surfaces** trap focus and make the background inert. See [accessibility.md](./accessibility.md#5-focus).
- **Motion.** Elevation changes animate briefly and respect reduced motion.

---

## 9. Do and do not

| Do | Do not |
| --- | --- |
| Separate surfaces by tone first | Add a shadow to every card |
| Use a level token for every shadow | Write a `box-shadow` by hand |
| Keep resting elements at level 3 or below | Rest an element at level 4 or 5 |
| Raise by one level on interaction | Jump several levels on hover |
| Use a scrim only for modal surfaces | Dim the page behind a menu |
| Let the CDK overlay stack overlays | Fight overlays with large `z-index` values |
| Check depth in dark mode and forced colors | Rely on shadows to carry hierarchy |

---

## Not verified

- **Shadow values.** M3 gives none. Section 4.2 lists Angular Material's values.
- **Elevation token IDs.** The M3 elevation pages show levels labelled 0 to +5 without printing `md.sys.elevation.levelN`. The names in this file follow Angular Material's `level0` to `level5`.
- **Mapping from container to surface role** (section 3.2) is a project convention. M3 gives examples in a diagram and states that neutral components map to surface containers by default and can be remapped.
- **z-index values.** Not defined by M3. Section 6 is a project convention.
- **Plain tooltip elevation** is not stated by M3. The snackbar is not in the M3 elevation table, but its component tokens give level 3.

## References

- Elevation overview: https://m3.material.io/styles/elevation/overview
- Applying elevation: https://m3.material.io/styles/elevation/applying-elevation
- Elevation tokens: https://m3.material.io/styles/elevation/tokens
- Color roles (surface): https://m3.material.io/styles/color/roles
- Angular Material, Theming your components (Elevation): https://material.angular.dev/guide/theming-your-components#elevation
- WCAG 2.2, Non-text Contrast: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
