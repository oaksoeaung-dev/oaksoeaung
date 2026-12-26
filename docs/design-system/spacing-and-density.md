# Spacing and Density

The spacing scale, how padding, gaps, and margins are applied, how vertical rhythm is kept, and when a denser interface is allowed.

Source labels are defined in the [README](./README.md#source-labels).

Related: [responsive-layout.md](./responsive-layout.md) for page margins and pane spacers, [design-tokens.md](./design-tokens.md#5-project-extension-tokens) for token rules, [accessibility.md](./accessibility.md#6-target-size) for target sizes.

---

## 1. What spacing does

**[M3]** Spacing groups information, directs attention, and sets tone.

| Purpose | How |
| --- | --- |
| Grouping | Related elements sit closer together than unrelated ones. Grouping is implicit (proximity and open space) or explicit (an outline, a divider, a container). |
| Attention | Rhythm, similarity, proximity, and continuity. Similar elements get the same spacing and size. An action sits beside the content it affects. |
| Expression | The most important content gets the most space. Dense layouts read as serious and focused, spacious ones as calm and open. |

**Why a scale exists.** When every gap is chosen by eye, no two screens match and relationships between elements become noise. A short scale makes spacing a decision between a few options, and makes equal things look equal.

---

## 2. The spacing scale

### 2.1 Material 3 spacing tokens [M3]

The scale is linear with an 8dp base. `space100` is 8dp, and every other token is the base multiplied by its number divided by 100.

| M3 token | Value | Kind |
| --- | --- | --- |
| `md.sys.measurement.space0` | 0 | |
| `md.sys.measurement.space25` | 2px | Nested |
| `md.sys.measurement.space50` | 4px | Nested |
| `md.sys.measurement.space75` | 6px | Nested |
| `md.sys.measurement.space100` | 8px | Main |
| `md.sys.measurement.space125` | 10px | Nested |
| `md.sys.measurement.space150` | 12px | Nested |
| `md.sys.measurement.space175` | 14px | Nested |
| `md.sys.measurement.space200` | 16px | Main |
| `md.sys.measurement.space250` | 20px | Nested |
| `md.sys.measurement.space300` | 24px | Main |
| `md.sys.measurement.space400` | 32px | Main |
| `md.sys.measurement.space450` | 36px | Nested |
| `md.sys.measurement.space500` | 40px | Main |
| `md.sys.measurement.space600` | 48px | Main |
| `md.sys.measurement.space700` | 56px | Main |
| `md.sys.measurement.space800` | 64px | Main |
| `md.sys.measurement.space900` | 72px | Main |

- Main units are the multiples of 8px. They are for layout and for the spacing between components.
- Nested units are the values that are not multiples of 8px. M3 defines them only where components actually use them. They are for the inside of a component.
- M3 defines only the most recommended values and allows a product to extend the scale with the same multiplier pattern (`space225` would be 18px).

M3 states that these tokens are currently implemented only in Jetpack Compose and are unavailable on the web. Angular Material has no spacing tokens.

### 2.2 Spacing tokens in this project [Project]

The M3 scale is adopted as extension tokens. The name is the M3 token without `md.sys.measurement.`, under the project prefix.

```css
:root {
  --osa-sys-space0: 0;
  --osa-sys-space25: 0.125rem;
  --osa-sys-space50: 0.25rem;
  --osa-sys-space75: 0.375rem;
  --osa-sys-space100: 0.5rem;
  --osa-sys-space125: 0.625rem;
  --osa-sys-space150: 0.75rem;
  --osa-sys-space175: 0.875rem;
  --osa-sys-space200: 1rem;
  --osa-sys-space250: 1.25rem;
  --osa-sys-space300: 1.5rem;
  --osa-sys-space350: 1.75rem;
  --osa-sys-space400: 2rem;
  --osa-sys-space450: 2.25rem;
  --osa-sys-space500: 2.5rem;
  --osa-sys-space600: 3rem;
  --osa-sys-space700: 3.5rem;
  --osa-sys-space800: 4rem;
  --osa-sys-space900: 4.5rem;
}
```

- `space350` (28px) is not in Material 3's list. It was added on 2026-12-25 by the multiplier pattern M3 allows, because 28px is the height of the project's buttons, fields, menu items, and navigation items.
- These nineteen steps are the only spacing values. Padding, margin, gap, and inset take a step from this list and nothing else.
- Do not add a step for one design. Adding one follows [the rules for adding tokens](./design-tokens.md#8-rules-for-adding-tokens) and the M3 multiplier pattern.
- Width, height, and other dimensions are not spacing. They may take any size, but a size that equals a spacing step should use the token.

**[Deviation] Units.** The tokens are written in rem, where 1rem is 16px at the browser default. M3 says spacing stays at its original size when text is scaled. In this project type, spacing, and breakpoints are all rem, so a user who raises the default font size gets a layout that scales as a whole and moves to a smaller breakpoint, exactly as browser zoom does. This was chosen for coherence, and so that a text line and the padding around it keep their proportion. The consequence is in section 7.

### 2.3 Choosing a step [Project]

M3 does not prescribe which step to use between which elements. These are the project defaults.

| Relationship | Step | Value |
| --- | --- | --- |
| An icon and its label. Tightly bound inline parts. | `space50` to `space100` | 4–8px |
| Items of one group: lines of a list item, a label and its field | `space50` to `space100` | 4–8px |
| Sibling controls: buttons in a row, chips, fields in a form | `space100` to `space200` | 8–16px |
| Padding inside a small container: a chip, a menu, a compact card | `space100` to `space200` | 8–16px |
| Padding inside a container: a card, a dialog, a sheet | `space200` to `space300` | 16–24px |
| Between groups inside a section | `space300` | 24px |
| Between a page title and the first section | `space200` | 16px |
| Between sections of a page | `space300` to `space400` | 24–32px |
| Between major regions of a long page | `space800` to `space900` | 64–72px |

Rule of thumb: the space around a group is larger than the space inside it. If two gaps are equal, the eye cannot tell which elements belong together.

---

## 3. Padding, gap, and margin

**[M3]** Spacing has three forms.

| Form | Where | Use |
| --- | --- | --- |
| Padding | Inside an element, between its edge and its content | The inside of a container or a component |
| Gap | Between elements in a container or a grid | Spacing between siblings |
| Margin | Outside an element | Page layout, or extra space beyond the parent's padding |

Positions are named vertical, horizontal, top, bottom, leading, and trailing. Leading and trailing swap sides in right-to-left languages.

Rules **[M3]**:

- Define padding and gaps on the parent container.
- Do not define margins on child elements. Material rarely uses margins inside components.
- A simple component has one horizontal and one vertical gap. A complex one names each gap after its neighbors, for example the gap between icon and label.

Rules **[Project]**:

- Space siblings with `gap` on their flex or grid parent. Do not use margins between siblings, and do not use the "margin on every child but the last" pattern.
- A component has no outer margin of its own. The parent that places it decides the space around it. This keeps components reusable.
- Use logical properties: `padding-inline`, `padding-block`, `margin-inline-start`, `inset-inline-end`.
- Margin is for page-level layout and for the rare case of pushing one element away beyond the parent's gap (`margin-inline-start: auto` to push an action to the end).

```css
.toolbar {
  display: flex;
  align-items: center;
  gap: var(--osa-sys-space100);
  padding-block: var(--osa-sys-space100);
  padding-inline: var(--osa-sys-space200);
}

.toolbar__trailing-actions {
  margin-inline-start: auto;
}
```

---

## 4. Layout spacing

Page-level spacing is defined in [responsive-layout.md](./responsive-layout.md#6-grid-margins-and-content-width). In summary:

| Value | Compact | Medium and above | Source |
| --- | --- | --- | --- |
| Window margin | 16px (`space200`) | 24px (`space300`) | [M3] |
| Spacer between panes | not applicable | 24px (`space300`) | [M3] |
| Grid gutter | 16px (`space200`) | 24px (`space300`) | [Project] |

---

## 5. Vertical rhythm

M3 does not publish a vertical rhythm rule. **[Project]** The system has one because its numbers already line up:

- Every line height in the type scale is a multiple of 4px (16, 20, 24, 28, 32, 36, 40, 44, 52, 64).
- Every spacing step except `space25`, `space75`, `space125`, and `space175` is a multiple of 4px.

So text and spacing fall on a 4px rhythm as long as vertical spacing uses multiples of 4px. The four exceptions are for horizontal or optical adjustments inside a component, not for stacking text.

Stacking text **[Project]**:

| Between | Step |
| --- | --- |
| A heading and the text it introduces | `space100` (8px) for title styles, `space200` (16px) for headline and display styles |
| Paragraphs | `space200` (16px) |
| A block of text and the next heading | At least twice the space below that heading |
| A label and its supporting text | `space50` (4px) |

- Do not adjust line height to create space. Line height belongs to the type style. Use a gap.
- Center a single line of text in its container with padding or alignment, not with a line height equal to the container height.

---

## 6. Density

### 6.1 What density is [M3]

Density has two parts: information density, which is how much the layout spacing (margins, spacers, padding) is reduced, and component density, which is how much a component's own height or padding is reduced.

| Fact | Value |
| --- | --- |
| Scale | `0` is the default. `-1`, `-2`, `-3` are progressively denser. |
| Effect of one step | Top and bottom padding, or overall height, typically reduced by 4px |
| Text size | Does not change when a container scales |
| Content | Stays centered in the container |
| Default target size | At least 48 by 48 px. The visible element may be smaller than its target. |

When higher density helps: data tables, lists, long forms, and data-rich products such as dashboards and financial tools.
When lower density is better: focused messages, less information, easier navigation.

Rules **[M3]**:

- Do not apply component scaling by default if it puts targets below 48 by 48 px. Higher density is something a user opts into.
- The control that changes density must itself be accessible and use the default 48px target.
- Do not increase density for focused tasks such as choosing from a menu, or in components that alert the user, such as snackbars and dialogs.
- Density does not change automatically across breakpoints or orientation. Consider the device: denser may suit a desktop and not a phone.

### 6.2 Density in Angular Material [AM]

- `density` in `mat.theme` accepts `0` to `-5`. Each step removes 4px from the affected sizes, down to the smallest size at which a component still renders correctly.
- Below `0`, several components hide their 48px touch target (`--mat-button-filled-touch-target-display: none` at `-2`, for example).
- Density-aware components: button, icon button, FAB, checkbox, radio, chips, form field, select, list, tabs, button toggle, expansion panel, stepper, paginator, table, toolbar, tree.
- Components in temporary surfaces, such as the date picker, are not affected.

Angular Material's guide adds that setting density below 0 can reduce accessibility and make navigation harder for users of assistive technology.

### 6.3 Density rules for this project [Project]

**[Deviation] The root theme is at density `-5`,** the most compact setting Angular Material offers. The project owner set this on 2026-12-24, and the whole product is compact by default.

This departs from Material 3 in three ways. M3's density scale ends at `-3`. M3 says not to apply component scaling by default when it takes targets below 48 by 48 px. M3 treats higher density as something a user opts into. The project accepts smaller targets in exchange for showing more on screen, and holds the line at the WCAG minimum instead of the M3 recommendation.

Sizes that result, read by compiling `mat.theme((density: -5))` with Angular Material 22.3.5:

| Component | At density `0` | At density `-5` |
| --- | --- | --- |
| Button (all five configurations) | 40px high | 28px high |
| Icon button | 40px state layer | 24px state layer. The project overrides this to 28px, see rule 6. |
| Checkbox, radio button | 40px state layer | 28px state layer |
| Chip | 32px high | 24px high |
| Button toggle | 40px high | 24px high |
| Form field | 56px high, 16px vertical padding | 36px high, 6px vertical padding. The project sets it to 28px, see rule 8. |
| List item, one, two, three lines | 48, 64, 88 px | 24, 48, 56 px |
| List item leading icon spacing | 16px | 4px |
| Tab | 48px high | 32px high |
| Table header, row, footer | 56, 52, 52 px | 40, 36, 36 px. The project sets the header to 36px in the theme. |
| Toolbar, standard and compact window | 64, 56 px | 52, 44 px |
| Expansion panel header, collapsed and expanded | 48, 64 px | 36, 48 px |
| Stepper header | 72px | 42px |
| Tree node | 48px minimum | 28px minimum |
| Paginator | 56px | 40px, with a 36px form field. The project sets the field to 28px and adds `space100` above and below, so the bar is 44px on one line. See [Tables](./component-guidelines.md#tables). |

Angular Material also removes the invisible 48px touch target from buttons, icon buttons, FABs, checkboxes, radio buttons, chips, and the paginator at any density below `0`. The size in the table is the whole target.

Not affected by density, so still at their default sizes: the switch, the slider, the FAB (which the project sets to 40px itself, see [component-guidelines.md](./component-guidelines.md#5-recording-a-component-decision)), the date picker, dialogs, bottom sheets, snackbars, and tooltips. This matches M3's rule not to densify dialogs and snackbars. Menu items are not affected by density either, and the project sets them to 28px in the theme, a recorded deviation: see [Menus](./component-guidelines.md#menus).

Rules:

1. **The minimum target is 24 by 24 px,** which is WCAG 2.5.8 at level AA. Every component in the table meets it. The chip, the button toggle, and the one-line list item sit exactly on it. Nothing is made smaller than the sizes in the table.
2. **Keep 8px or more between small targets.** At 24 to 28 px a target is easy to miss, so the gap between adjacent controls matters more than it did at 48px.
3. **Text never shrinks for density.** Only padding and height change. Type styles are the same at every density.
4. **Custom components match the table.** A custom control that behaves like a button is 28px high, a custom field 28px, a custom row 24px or 36px, and a navigation item or a menu item 28px (`space350`). Do not build a custom component at density `0` sizes beside Angular Material components at `-5`.
5. **A touch-first screen raises density for itself.** Where a screen or region is meant for touch, restore the default sizes there (section 6.4). The density is raised for the context, not for the product.
6. **The icon button is 28px, with a 14px icon.** At density `-5` its state layer is 24px, which leaves too little around the icon: the button reads as a bare icon and its hover circle barely clears the glyph. The project sets the icon button alone to density `-3`, which gives a 28px state layer, and sets its icon to 14px, which leaves 7px around it. It is the same height as a button, so the two line up in a toolbar, and the icon matches the 12px text beside it. It was 32px with a 20px icon until 2026-12-25, when the product owner asked for a smaller interface. It is set once in `src/theme/material/components/_icon-button.scss` and recorded in [component-guidelines.md](./component-guidelines.md#5-recording-a-component-decision).
7. **A user-facing density setting, if one is ever added,** offers density `0` as the comfortable choice, and its own control is at least 48px.
8. **The form field is 28px, not 36px.** Angular Material stops at 36px. With the 16px line of the 12px input text and 6px (`space75`) above and below it, the field is 28px (`space350`), the height of the button beside it. It is set in `src/theme/material/components/_form-field.scss`, and for the paginator's select in `_paginator.scss`.
9. **Buttons have 12px of horizontal padding,** 8px for a text button, not Material's 24px and 12px. A 28px button with 24px at each side is mostly padding, and a row of them takes the width of a toolbar. Set in `src/theme/material/components/_button.scss`.
10. **Table cells have 12px of horizontal padding,** not Angular Material's 16px. Set in `src/theme/material/components/_table.scss`.

How density is applied in code is in [theming.md](./theming.md#73-density-am).

### 6.4 Compact and comfortable

"Compact" is density `-5`: the project default. "Comfortable" is density `0`: Material's default sizes, with 48px touch targets. A compact screen still uses the spacing scale. It selects smaller steps and does not invent values between them.

Raising density for one region cannot be done by including `mat.theme((density: 0))` under a selector: at scale `0` the mixin emits no density tokens, so the compact values inherited from `html` stay in force. Use each component's density mixin instead, which does emit the default values:

```scss
@use '@angular/material' as mat;

$comfortable: mat.define-theme(
  (
    density: (
      scale: 0,
    ),
  )
);

.touch-region {
  @include mat.button-density($comfortable);
  @include mat.icon-button-density($comfortable);
  @include mat.form-field-density($comfortable);
}
```

This is the one permitted use of `mat.define-theme`. Include the mixin of every component that appears in the region.

---

## 7. Accessibility

- **Text resizing [M3].** Interfaces must support text enlarged to at least 200%. Containers grow, layouts reflow (side-by-side buttons stack), and scrolling stays in one direction. Never give a text container a fixed height: use `min-height` and padding.
- **Consequence of rem spacing.** Because spacing is in rem, a larger default font size also enlarges spacing, and the window moves to a smaller breakpoint sooner. Test layouts with the browser's default font size at 200% as well as with zoom at 200%.
- **Text spacing (WCAG 1.4.12).** Content must not be clipped or overlap when a user sets line height to 1.5, paragraph spacing to 2 times the font size, letter spacing to 0.12 times, and word spacing to 0.16 times. Flexible containers satisfy this.
- **Target spacing [M3].** Keep 8px or more between targets in most cases.
- **Reflow.** See [responsive-layout.md](./responsive-layout.md#10-accessibility).

---

## 8. Do and do not

| Do | Do not |
| --- | --- |
| Take every padding, gap, and margin from the scale | Use a value between two steps |
| Put spacing on the parent | Put margins on children |
| Make the space around a group larger than the space inside it | Use the same gap everywhere |
| Use `min-height` and padding for text containers | Fix the height of anything that holds text |
| Match custom components to the density `-5` sizes | Mix default-size and compact controls on one screen |
| Raise density for a touch-first region | Make a target smaller than 24 by 24 px |
| Keep text size when density changes | Shrink text to fit more |

---

## Not verified

- **Which step goes where.** M3 defines the scale but not a mapping from relationships to steps. Section 2.3 is a project convention.
- **Vertical rhythm.** Not stated by M3. Section 5 is a project convention derived from the scale.
- **Gutter width.** Not stated by M3.
- **Components that support density in M3.** The M3 density page gives no list. Section 6.2 lists what Angular Material supports.
- **Usability at density `-5`.** The sizes meet the WCAG 2.5.8 minimum, but they are well below the 48px that M3 recommends for touch, and Angular Material's own guide warns that density below 0 can reduce accessibility. This has not been tested with users or on touch devices.
- **Spacing tokens on the web.** M3 marks the spacing tokens as unavailable on the web. Using them here is a project decision.

## References

- Spacing overview: https://m3.material.io/styles/spacing/overview
- Spacing tokens: https://m3.material.io/styles/spacing/tokens
- Applying spacing: https://m3.material.io/styles/spacing/applying-spacing
- Layout spacing: https://m3.material.io/foundations/layout/grids-spacing/spacing
- Density: https://m3.material.io/foundations/layout/grids-spacing/density
- Text resizing: https://m3.material.io/foundations/writing/text-resizing
- Angular Material, Theming (Density): https://material.angular.dev/guide/theming#density
- WCAG 2.2, Target Size (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- WCAG 2.2, Text Spacing: https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html
