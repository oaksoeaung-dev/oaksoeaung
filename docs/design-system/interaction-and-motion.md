# Interaction and Motion

How elements respond to the user: interaction states, state layers, the focus indicator, input methods, and how things move.

Source labels are defined in the [README](./README.md#source-labels).

Related: [color-system.md](./color-system.md#10-state-and-disabled-colors), [accessibility.md](./accessibility.md), [elevation-and-depth.md](./elevation-and-depth.md), [component-guidelines.md](./component-guidelines.md).

---

## 1. What this covers

**[M3]** States show the status of a component or an interactive element. Motion shows how the interface changes and how its parts relate. Both are feedback: they answer "can I use this?", "did that work?", and "where did that come from?".

M3's rules for states: a state is conveyed with two visual indicators so it does not depend on one cue, states can combine (selected and hovered), and they are applied consistently across components.

**Why it matters.** An element with no hover, focus, or pressed response looks broken or decorative. An interface that changes without motion looks like it jumps, and one with too much motion is slow and tiring.

---

## 2. Interaction states

### 2.1 The six states [M3]

| State | Meaning | Emphasis | Applies to |
| --- | --- | --- | --- |
| Enabled | Interactive, at rest | The component's default styling | Everything interactive |
| Disabled | Not operable | Lowered: color change and reduced elevation | Buttons, cards, checkboxes, chips, list items, radio buttons, switches, text fields. Not app bars, dialogs, FABs, menus, navigation, sheets, tabs, tooltips. |
| Hover | A pointer rests over the element | Low: a faint overlay that fades in and out | Buttons, cards, checkboxes, chips, pickers, list items, sliders, switches, text fields, and actions inside bars. Not the bars and containers themselves. |
| Focused | Highlighted by keyboard or voice | High: an overlay, and a focus indicator for keyboard focus | All interactive components |
| Pressed | A tap or click in progress | High: a ripple or overlay. Some components also change elevation. | All interactive components |
| Dragged | Pressed and being moved | Low overlay, usually with raised elevation | Cards, chips, list items, sliders |

Rules:

- Only one element is hovered, one focused, one pressed, and one dragged at a time.
- Hover can combine with focused, selected, and pressed. Focus can combine with hover and selected.
- A **disabled** element cannot be focused, pressed, or dragged, and shows no hover response. It does not need to meet contrast requirements.
- Do not disable a FAB. If its action is unavailable, hide it.

### 2.2 Selection and other conditions

M3 does not list selected, activated, or error among the six states, but describes them.

**Selection [M3]** is shown with a check mark, a checkbox, a change of surface color, or a combination, on the whole component or part of it. It applies to cards, checkboxes, chips, icon buttons, list items, menu items, pickers, radio buttons, sliders, and switches. Navigation components and tabs use an **active indicator** instead, and only one item is active at a time.

**[Project]**

| Condition | How it is shown |
| --- | --- |
| Selected | `secondary-container` fill with `on-secondary-container` content, plus a second cue: an icon, a check mark, or the emphasized type weight |
| Active (current destination) | The component's active indicator, plus `aria-current` |
| Error | `error` color on the boundary and the message, an error icon, and a text message. Never color alone. |
| Loading | A progress or loading indicator in place of, or beside, the content. The element is not operable while loading. |
| Read-only | Looks enabled without an editing affordance, and is stated in text |

A selected element still shows hover, focus, and pressed states on top of its selected appearance.

---

## 3. State layers

### 3.1 What a state layer is [M3]

A state layer is a semi-transparent overlay on an element, at a fixed opacity for each state. It can cover the whole element or be a circle around part of it.

- **Color.** The layer takes the color of the element's content, its label or icon, which is usually the element's `on-` color. A `secondary-container` button with `on-secondary-container` content gets an `on-secondary-container` layer. A surface with `primary` content gets a `primary` layer.
- **One at a time.** Only one state layer is applied at a given moment.
- **Size.** A standalone state layer, as on an icon button or a checkbox, is 40px across inside a 48px target.

### 3.2 Opacity

| State | Token | Angular Material [AM] | M3 site today [M3] |
| --- | --- | --- | --- |
| Hover | `--mat-sys-hover-state-layer-opacity` | 0.08 | 0.08 |
| Focus | `--mat-sys-focus-state-layer-opacity` | 0.12 | 0.10 |
| Pressed | `--mat-sys-pressed-state-layer-opacity` | 0.12 | 0.10 |
| Dragged | `--mat-sys-dragged-state-layer-opacity` | 0.16 | 0.16 |

M3 lowered the focus and pressed opacities from 12% to 10%. Angular Material 22.3.5 still ships 12%.

**[Project]** Use the tokens and never the numbers. The project keeps Angular Material's values, so custom components and Angular Material components respond identically. When Angular Material adopts 10%, the project follows without a change.

### 3.3 Drawing a state layer [Project]

A state layer is a pseudo-element or a mixed background color. It is never the `opacity` property on the element, which would fade the content too.

```css
.list-row {
  position: relative;
  color: var(--mat-sys-on-surface);
}

.list-row::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: currentColor;
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--osa-sys-duration-short2) var(--osa-sys-easing-standard);
}

.list-row:hover::before {
  opacity: var(--mat-sys-hover-state-layer-opacity);
}

.list-row:focus-visible::before {
  opacity: var(--mat-sys-focus-state-layer-opacity);
}

.list-row:active::before {
  opacity: var(--mat-sys-pressed-state-layer-opacity);
}
```

`currentColor` makes the layer take the content color, which is the M3 rule. Order the selectors hover, focus, pressed, so the stronger state wins when several apply.

Where a pseudo-element is impractical, mix the layer into the background:

```css
.chip:hover {
  background: color-mix(
    in srgb,
    currentColor calc(var(--mat-sys-hover-state-layer-opacity) * 100%),
    transparent
  );
}
```

Rules:

- Hover styles apply only where hover exists. Wrap them in `@media (hover: hover)` when a sticky hover on touch would mislead.
- Pressed feedback is a ripple where the component already has one (Angular Material's `matRipple`), and the pressed state layer otherwise.
- Hover never reveals the only way to reach content or an action. See [accessibility.md](./accessibility.md#7-pointer-and-touch).

---

## 4. Disabled elements

| Part | Treatment | Source |
| --- | --- | --- |
| Label, icon, and other content | `on-surface` at 38% | [M3], [AM] |
| Filled container | `on-surface` at 12% | [AM]. M3's current button and icon button tokens use 10%. Older M3 tokens, and some chip and card tokens, use 12%. |
| Outline | `on-surface` at 12%, or the component's own rule | [AM] |
| Elevation | Level 0 | [M3] |
| State layers, ripple, focus | None | [M3] |

The disabled colors are the same whatever the element's enabled colors were. A disabled primary button and a disabled tonal button look alike.

**[Project]**

```css
:root {
  --osa-sys-disabled-content-opacity: 0.38;
  --osa-sys-disabled-container-opacity: 0.12;
}

.action:disabled {
  color: color-mix(
    in srgb,
    var(--mat-sys-on-surface) calc(var(--osa-sys-disabled-content-opacity) * 100%),
    transparent
  );
  background: color-mix(
    in srgb,
    var(--mat-sys-on-surface) calc(var(--osa-sys-disabled-container-opacity) * 100%),
    transparent
  );
  box-shadow: none;
  cursor: default;
}
```

When to disable, and when not to:

- Disable a control when it exists but cannot be used right now and the reason is evident from the screen.
- Prefer keeping a form's submit action enabled and explaining what is missing when it is used. A disabled button cannot be focused and cannot explain itself.
- An unavailable menu item is shown disabled, not removed **[M3]**.
- If the reason is not evident, state it in text near the control.

---

## 5. Focus indicator

### 5.1 Specification

**[M3]** A focused element shows a ring-like indicator when reached by keyboard. The M3 component token tables give its values:

| Property | M3 token | Value |
| --- | --- | --- |
| Thickness | `md.sys.state.focus-indicator.thickness` | 3px |
| Offset, when the ring sits outside the element | `md.sys.state.focus-indicator.outer-offset` | 2px |
| Offset, when the ring sits inside the element | `md.sys.state.focus-indicator.inner-offset` | -3px |
| Color | `md.sys.color.secondary` | The `secondary` role |

The outer ring is used by buttons, chips, cards, checkboxes, switches, and FABs. The inner ring is used where an outer one would be clipped or would overlap neighbors: menu items and text fields.

**[Project]** Text fields show focus with a 1px outline and a 3px translucent ring in the focus indicator color. See [component-guidelines.md](./component-guidelines.md#text-fields).

**[AM]** `mat.strong-focus-indicators()` draws a 3px solid indicator in `secondary` with a 4px radius on focused Angular Material components. Without it, most components show focus only as a state layer. **[Project]** It is on, in `src/theme/material/material-theme.scss`, since 2026-12-25: a check of every keyboard stop showed that buttons, icon buttons, FABs, checkboxes, and the paginator changed only by a faint tint, while the project's own components had the ring. Its color and thickness come from the focus indicator tokens, and its radius is `corner-small` plus the outer offset (10px), so it follows the 8px corner of a control. **[Deviation]** An item in a select panel or a menu has no ring: the product owner asked for it to be removed on 2026-12-25. The active item is shown by its filled state layer alone, as it is before the ring is enabled, and the ring stays on the field or the button that opened the panel. `_select.scss` and `_menu.scss` switch the indicator off inside their panels.

### 5.2 In this project [Project]

Extension tokens carry the M3 values:

```css
:root {
  --osa-sys-focus-indicator-thickness: 3px;
  --osa-sys-focus-indicator-outer-offset: 2px;
  --osa-sys-focus-indicator-inner-offset: -3px;
  --osa-sys-focus-indicator-color: var(--mat-sys-secondary);
}

.action:focus-visible {
  outline: var(--osa-sys-focus-indicator-thickness) solid var(--osa-sys-focus-indicator-color);
  outline-offset: var(--osa-sys-focus-indicator-outer-offset);
}

.menu-item:focus-visible {
  outline: var(--osa-sys-focus-indicator-thickness) solid var(--osa-sys-focus-indicator-color);
  outline-offset: var(--osa-sys-focus-indicator-inner-offset);
}
```

Rules:

- Every interactive element has a visible focus indicator. Strong focus indicators are enabled for Angular Material components ([theming.md](./theming.md#10-focus-indicators)).
- Use `:focus-visible`, so the ring appears for keyboard focus and not on every mouse click.
- A link, and any element made focusable with `tabindex`, gets the outer ring by default, from `src/theme/base/document.css`. The rule has no specificity and sits in the base layer, so a component that draws its own indicator replaces it without effort. Before 2026-12-25 a plain link in running text showed only the browser's thin default outline. A scrollable region (`role="region"` with `tabindex`) gets the inner ring instead, because the box that clips its scrolling also clips an outer ring: a full test of the tab stops found the table's scroll region with no visible focus at all.
- Use `outline`, not `box-shadow` or `border`. An outline does not shift layout, follows `border-radius`, and survives forced-colors mode.
- Never write `outline: none` without replacing it with an equally visible indicator.
- The ring follows the shape of the element.
- The ring needs 3:1 contrast against what it sits on. `secondary` meets that on surfaces. On a `secondary` or similarly dark fill, use the inner offset with the fill's `on-` color, or a two-tone ring.
- A focused element also shows the focus state layer.
- The focused element must not be hidden by sticky bars or overlays (WCAG 2.4.11). Give scroll containers `scroll-padding` equal to the height of what covers them.

---

## 6. Input methods, gestures, and selection

### 6.1 Inputs [M3]

Design for touch, keyboard, and mouse, and consider stylus. All are equally important.

| Input | Expected behavior |
| --- | --- |
| Pointer movement | Show a cursor. Hover changes component state and shows tooltips where they apply. |
| Primary click | The same feedback as a touch |
| Secondary click | A context menu |
| Wheel or two-finger drag | Scroll, only the panel under the pointer |
| Tab | Moves focus in a logical order: left to right, top to bottom on most pages |
| Shift + Tab | Moves focus backward |
| Arrow keys | Move within a component |
| Enter | Activates a link or button, submits a form |
| Space | Activates a button, toggles a control |
| Escape | Dismisses modal elements such as menus, dialogs, and sheets |

Cursors **[M3]**: the default arrow, a hand for links and linked images, resize arrows at the edges of resizable elements, and an I-beam over text. **[Project]** The hand cursor is for anything that acts on a click: links, navigation items such as the sidebar rows (including a parent row that opens a list), and buttons. Angular Material sets it on its own buttons. A custom clickable element sets `cursor: pointer` itself. Disabled controls keep the default arrow.

### 6.2 Gestures [M3]

The interface responds to a gesture in real time. Gestures: tap, double tap (zoom), long press (more options, such as selecting an item), scroll and pan, swipe (switch between peers such as tabs, or complete an action), drag, pick up and move (long press then drag to reorder), and pinch.

**[Project]** Every gesture has a single-pointer alternative that needs no path or timing: a button, a menu item, a keyboard command. This is WCAG 2.5.1 and 2.5.7. A swipe-to-delete row also has a delete action in a menu. A drag-to-reorder list also has "move up" and "move down".

### 6.3 Selection [M3]

- Touch: a long press enters selection mode, then taps add items. Exit by deselecting everything or with a toolbar action.
- Desktop: when selecting is the main activity, checkboxes are always visible. When it is secondary, a checkbox appears on the hovered item, and on all items once one is selected.
- Desktop multi-select: Ctrl or Cmd + click adds one, Shift + click selects a range, Ctrl or Cmd + A selects all.

### 6.4 Drag and drop [M3]

Apply the dragged state and raise elevation. The dragged item becomes translucent. Highlight valid drop targets with a border or an insertion point, and show a prohibitive cursor over invalid ones. A failed drop returns the item or dissolves it. Pointer drags start at once, without a long press. Always offer a single-click alternative.

---

## 7. Duration and easing

### 7.1 The two M3 motion systems [M3]

M3 has two systems.

| System | Status | Used for |
| --- | --- | --- |
| **Motion physics** (springs) | Introduced with M3 Expressive in May 2025. It is replacing the other system. | Components |
| **Easing and duration** | Described by M3 as no longer maintained, but still used for transitions and by teams not on M3 Expressive | Transitions |

M3 lists the spring system as available in Jetpack Compose and Android Views, and on the web only as "compatible with Compose springs". Section 10 records it.

**[Deviation]** This project uses **easing and duration** for all motion. Reasons: Angular Material 22 animates its components with easing and duration and has no spring tokens, so custom components that used springs would move differently from the library's. M3 itself still uses easing and duration for transitions. Revisit when Angular Material adopts motion physics.

### 7.2 Easing tokens

Angular Material defines these values in its Sass source but does not emit them as CSS variables. The project emits them as extension tokens.

| Token | Value | M3 token | Use |
| --- | --- | --- | --- |
| `--osa-sys-easing-standard` | `cubic-bezier(0.2, 0, 0, 1)` | `md.sys.motion.easing.standard` | Simple, small, utility transitions that begin and end on screen |
| `--osa-sys-easing-standard-decelerate` | `cubic-bezier(0, 0, 0, 1)` | `md.sys.motion.easing.standard.decelerate` | Small elements entering |
| `--osa-sys-easing-standard-accelerate` | `cubic-bezier(0.3, 0, 1, 1)` | `md.sys.motion.easing.standard.accelerate` | Small elements exiting |
| `--osa-sys-easing-emphasized` | `cubic-bezier(0.2, 0, 0, 1)` | `md.sys.motion.easing.emphasized` | Larger, expressive transitions that begin and end on screen. See the note below. |
| `--osa-sys-easing-emphasized-decelerate` | `cubic-bezier(0.05, 0.7, 0.1, 1)` | `md.sys.motion.easing.emphasized.decelerate` | Larger elements entering |
| `--osa-sys-easing-emphasized-accelerate` | `cubic-bezier(0.3, 0, 0.8, 0.15)` | `md.sys.motion.easing.emphasized.accelerate` | Larger elements exiting |
| `--osa-sys-easing-linear` | `cubic-bezier(0, 0, 1, 1)` | Linear | Continuous motion such as a spinner, and opacity fades shorter than 100ms |

**The emphasized curve has no CSS value.** M3 defines it as a two-segment path and says to use standard as the fallback on the web. `--osa-sys-easing-emphasized` therefore holds the standard curve. It exists so the intent is recorded and the value can change in one place.

M3 also lists legacy curves (`cubic-bezier(0.4, 0, 0.2, 1)` and its accelerate and decelerate forms). They are Material 2 curves and are not used.

### 7.3 Duration tokens

| Token | Value | Group and use [M3] |
| --- | --- | --- |
| `--osa-sys-duration-short1` | 50ms | **Short.** Small utility transitions. |
| `--osa-sys-duration-short2` | 100ms | |
| `--osa-sys-duration-short3` | 150ms | |
| `--osa-sys-duration-short4` | 200ms | |
| `--osa-sys-duration-medium1` | 250ms | **Medium.** Transitions that cross a medium area of the screen. |
| `--osa-sys-duration-medium2` | 300ms | |
| `--osa-sys-duration-medium3` | 350ms | |
| `--osa-sys-duration-medium4` | 400ms | |
| `--osa-sys-duration-long1` | 450ms | **Long.** Large, expressive transitions, often with emphasized easing. |
| `--osa-sys-duration-long2` | 500ms | |
| `--osa-sys-duration-long3` | 550ms | |
| `--osa-sys-duration-long4` | 600ms | |
| `--osa-sys-duration-extra-long1` | 700ms | **Extra long.** Rare. Ambient motion that no user input starts. |
| `--osa-sys-duration-extra-long2` | 800ms | |
| `--osa-sys-duration-extra-long3` | 900ms | |
| `--osa-sys-duration-extra-long4` | 1000ms | |

The M3 tokens are `md.sys.motion.duration.short1` and so on.

### 7.4 Recommended pairs [M3]

| Transition | Small or utility | Large or expressive |
| --- | --- | --- |
| Begins and ends on screen | Standard, 300ms | Emphasized, 500ms |
| Enters the screen | Standard decelerate, 250ms | Emphasized decelerate, 400ms |
| Exits the screen | Standard accelerate, 200ms | Emphasized accelerate, 200ms |

M3's examples: a selection control changing state takes 200ms with standard easing, a FAB expanding into a sheet 400ms emphasized, a card opening to full screen 500ms emphasized.

Rules **[M3]**:

- Duration grows with the area a transition covers.
- Exits, dismissals, and collapses are shorter than the matching entrance.
- An element that leaves permanently uses the accelerate curve. One that leaves temporarily and can be brought back, such as a navigation rail closing, uses the on-screen curve and ends at rest just off screen.
- No transition is jarringly short or noticeably slow.
- On desktop, transitions are faster for small elements over short distances, and slower or simpler for large elements over long ones.

### 7.5 Project defaults [Project]

| Change | Duration | Easing |
| --- | --- | --- |
| State layer fade, color change on hover or focus | `short2` (100ms) | `standard` |
| Toggle of a selection control, icon swap | `short4` (200ms) | `standard` |
| Elevation change | `short4` (200ms) | `standard` |
| Menu, tooltip, popover entering | `short4` to `medium1` | `standard-decelerate` |
| Menu, tooltip, popover leaving | `short3` (150ms) | `standard-accelerate` |
| Expand and collapse inside a page (accordion, tree row) | `medium1` in, `short4` out | `standard-decelerate`, `standard-accelerate` |
| Dialog, sheet, navigation rail entering | `medium4` (400ms) | `emphasized-decelerate` |
| Dialog, sheet, navigation rail leaving | `short4` (200ms) | `emphasized-accelerate` |
| Layout change that stays on screen (a pane resizing) | `medium2` (300ms) | `standard` |

- A transition always names its properties. Do not use `transition: all`.
- Animate `transform` and `opacity` where possible. Animating `width`, `height`, `top`, or `left` causes layout on every frame. For a height change, animate `grid-template-rows` or use `interpolate-size` where supported, or accept the cost for small elements.
- Every duration and curve is a token. Do not write milliseconds or `cubic-bezier()` in a component, and do not use the CSS keywords `ease`, `ease-in`, `ease-out`, or `ease-in-out`.

---

## 8. Transitions

### 8.1 The six transition patterns [M3]

| Pattern | What it does | Use for | Do not use for |
| --- | --- | --- | --- |
| **Container transform** | One element grows into another, keeping a persistent container | Showing more detail from a card, list item, FAB, chip, or search box. Hero moments and shallow hierarchies. | Deep hierarchies and utility navigation |
| **Forward and backward** | A horizontal slide between consecutive levels | Moving down and up a hierarchy: list to detail | Hero moments |
| **Lateral** | Peers slide together, with no fade | Content at the same level: tabs, carousels | Hierarchy, or top-level destinations |
| **Top level** | A quick fade out, then a fade in, with no shared elements | Switching between top-level destinations in a navigation bar or rail | |
| **Enter and exit** | An element appears or disappears, within or across the screen bounds | Dialogs, menus, snackbars, tooltips, FABs, and bars, sheets, and rails | Hierarchical navigation |
| **Skeleton loaders** | A placeholder with a subtle pulse, then content fades in on top | Loading content whose layout is known | |

Enter and exit: direction follows location. A menu at the top expands downward, a snackbar rises from the bottom. On the web, expand or fade. Avoid scale and z-axis motion, which imply a change of elevation.

### 8.2 Rules for transitions [M3]

- Use the same pattern for the same kind of change everywhere.
- **Stable layouts.** Content must not pop in and push other content around. Use skeleton loaders that hold the layout.
- **Avoid jump cuts** by default. A jump cut is acceptable where pure efficiency matters most, such as a menu in a productivity tool.
- **Coherent space.** Motion follows one primary axis. Do not animate many persistent elements independently.
- **Clean fades.** Fade out fully before fading in. A cross-fade, if needed, is quick. Do not slowly fade a component over content. Do not fade a bottom sheet.
- **Simple style.** No overt bouncing for common transitions.

### 8.3 In this project [Project]

- Route changes between top-level destinations use the top-level pattern: a quick fade.
- List to detail uses forward and backward, or no animation when the two are panes of one layout.
- Overlays use enter and exit with the pairs in section 7.5. Angular Material's own overlays already animate.
- Loading uses skeletons for content with a known layout, and a progress or loading indicator otherwise. Which one fits which wait is in [component-guidelines.md](./component-guidelines.md#loading-states). The skeleton is specified in [component-guidelines.md](./component-guidelines.md#skeleton): a sweep in place of the pulse, and no fade.
- Container transform is not implemented. It needs custom work and is reserved for a future hero interaction.

---

## 9. Reduced motion

**[M3]** When the platform's reduced-animation setting is on, use subtle fades instead of intense sliding or scaling, and turn off decorative effects such as parallax and shape morphing.

**[AM]** Angular Material disables its component animations when `prefers-reduced-motion` matches, or when animations are turned off through the `MATERIAL_ANIMATIONS` injection token.

**[Project]**

- Respect `prefers-reduced-motion: reduce` in every custom animation.
- Reduced does not mean none. Keep opacity fades and color changes, which carry feedback. Remove movement: slides, scales, rotations, parallax, and anything that loops.
- State changes still happen. Only the travel between them is removed.
- Write the motion as the enhancement, so nothing moves unless the user allows it:

```css
.panel {
  transition: opacity var(--osa-sys-duration-short4) var(--osa-sys-easing-standard);
}

@media (prefers-reduced-motion: no-preference) {
  .panel {
    transition:
      opacity var(--osa-sys-duration-short4) var(--osa-sys-easing-standard),
      transform var(--osa-sys-duration-medium4) var(--osa-sys-easing-emphasized-decelerate);
  }
}
```

Other motion accessibility rules:

- Nothing flashes more than three times a second (WCAG 2.3.1).
- Motion that starts by itself, lasts more than five seconds, and runs beside other content can be paused, stopped, or hidden (WCAG 2.2.2). This covers carousels and looping illustrations.
- Motion is never the only signal. A change that animates is also visible when the animation is skipped.
- Smooth scrolling is turned off under reduced motion.
- Indeterminate progress indicators keep animating. They communicate status and are essential.

---

## 10. Motion physics, recorded for later [M3]

Not adopted (section 7.1). Recorded so the values do not need to be found again.

M3 defines two schemes. **Expressive** is the default M3 recommends for most products: it overshoots and bounces. **Standard** is more functional, with minimal bounce, for utilitarian products. A product mostly uses one.

Spring tokens combine a type and a speed, for example `md.sys.motion.spring.fast.spatial`. **Spatial** springs move things (position, size, rotation, corner radius) and may overshoot. **Effects** springs change color and opacity and do not overshoot. Speeds: **fast** for small components such as switches and buttons, **default** for most motion and partial-screen elements, **slow** for full-screen changes.

| Spring | Expressive (damping, stiffness) | Standard (damping, stiffness) |
| --- | --- | --- |
| Fast spatial | 0.6, 800 | 0.9, 1400 |
| Default spatial | 0.8, 380 | 0.9, 700 |
| Slow spatial | 0.8, 200 | 0.9, 300 |
| Fast effects | 1, 3800 | 1, 3800 |
| Default effects | 1, 1600 | 1, 1600 |
| Slow effects | 1, 800 | 1, 800 |

M3 gives web equivalents as a cubic-bezier curve and a duration, for animations that are not interrupted and not driven by a gesture:

| Spring | Expressive | Standard |
| --- | --- | --- |
| Fast spatial | `cubic-bezier(0.42, 1.67, 0.21, 0.90)`, 350ms | `cubic-bezier(0.27, 1.06, 0.18, 1.00)`, 350ms |
| Default spatial | `cubic-bezier(0.38, 1.21, 0.22, 1.00)`, 500ms | `cubic-bezier(0.27, 1.06, 0.18, 1.00)`, 500ms |
| Slow spatial | `cubic-bezier(0.39, 1.29, 0.35, 0.98)`, 650ms | `cubic-bezier(0.27, 1.06, 0.18, 1.00)`, 750ms |
| Fast effects | `cubic-bezier(0.31, 0.94, 0.34, 1.00)`, 150ms | Same |
| Default effects | `cubic-bezier(0.34, 0.80, 0.34, 1.00)`, 200ms | Same |
| Slow effects | `cubic-bezier(0.34, 0.88, 0.34, 1.00)`, 300ms | Same |

If the project adopts motion physics, the standard scheme is the likely fit for a utilitarian product, and the tokens would be added as `--osa-sys-spring-<speed>-<type>-easing` and `-duration`. That decision is not made.

---

## 11. Do and do not

| Do | Do not |
| --- | --- |
| Give every interactive element hover, focus, pressed, and disabled states | Ship an element that only changes on click |
| Draw states with a state layer in the content color | Invent a new color for hover |
| Use the opacity tokens | Write 0.08 or 0.12 |
| Show a visible focus ring with `:focus-visible` | Remove outlines |
| Pair selection and error with a second cue | Signal them with color alone |
| Offer a single-pointer alternative to every gesture | Make drag or swipe the only way |
| Use the duration and easing tokens | Write milliseconds, curves, or `ease` |
| Make exits shorter than entrances | Use one duration for everything |
| Name the transitioned properties | Use `transition: all` |
| Keep fades and drop movement under reduced motion | Ignore `prefers-reduced-motion` |

---

## Not verified

- **State layer token names.** The M3 states page shows labels and values only. The names in this file are Angular Material's.
- **Disabled opacities** are not on the M3 states pages. The values come from M3 component token tables and from Angular Material, and they differ between components (10% and 12% for containers).
- **Focus indicator.** The M3 states pages say only "ring-like". The thickness, offsets, and color come from the token tables on M3 component pages.
- **Ripple.** M3 states that a ripple signifies the pressed state and gives no origin, timing, or opacity.
- **Selected, activated, and error** have no dedicated specification on the M3 states pages. Section 2.2 is a project convention.
- **Duration and easing per transition pattern** are not given by M3. Section 7.5 is a project convention built from M3's recommended pairs.
- **Standard-scheme spring values** were read in the Android context only.
- **Reduced motion on the web.** M3 states the principle without web guidance. Section 9 is a project convention.

## References

- States overview: https://m3.material.io/foundations/interaction/states/overview
- State layers: https://m3.material.io/foundations/interaction/states/state-layers
- Applying states: https://m3.material.io/foundations/interaction/states/applying-states
- Gestures: https://m3.material.io/foundations/interaction/gestures
- Inputs: https://m3.material.io/foundations/interaction/inputs
- Selection: https://m3.material.io/foundations/interaction/selection
- Motion, how it works: https://m3.material.io/styles/motion/overview/how-it-works
- Motion specs: https://m3.material.io/styles/motion/overview/specs
- Easing and duration tokens: https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
- Applying easing and duration: https://m3.material.io/styles/motion/easing-and-duration/applying-easing-duration
- Transition patterns: https://m3.material.io/styles/motion/transitions/transition-patterns
- Applying transitions: https://m3.material.io/styles/motion/transitions/applying-transitions
- Desktop interaction: https://m3.material.io/foundations/desktop/interaction
- Angular Material, Strong focus indicators: https://material.angular.dev/guide/theming#strong-focus-indicators
- WCAG 2.2, Focus Appearance and related criteria: https://www.w3.org/TR/WCAG22/
