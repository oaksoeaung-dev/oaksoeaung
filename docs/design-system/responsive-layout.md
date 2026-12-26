# Responsive Layout

How a screen is structured and how that structure changes with the size of the window: breakpoints, panes, navigation, grid, margins, and the rules for adapting content.

Source labels are defined in the [README](./README.md#source-labels). Sizes are written in px, where 1px equals 1dp in the Material 3 specification.

Related: [spacing-and-density.md](./spacing-and-density.md) for the spacing scale, [component-guidelines.md](./component-guidelines.md) for the navigation components, [implementation-guidelines.md](./implementation-guidelines.md#6-responsive-implementation) for the CSS.

---

## 1. Adaptive design

**[M3]** Material 3 separates two ideas. Responsive design scales one layout. Adaptive design changes the layout for the space, the device, and the way it is being used. M3 asks for adaptive design, and since May 2026 calls its width ranges **breakpoints** (the earlier name was window size classes).

**Why it exists.** The same product is used in a 360px phone window, a half-screen browser window, and a 2560px monitor. A layout stretched from one to the other wastes space, produces unreadably long lines, and puts controls out of reach.

**What it means here.**

- Design for the width of the window, never for a device. A desktop browser resized to 500px is a compact window.
- Start from the compact window and add to it. A larger window reveals, divides, resizes, repositions, or swaps. It never only scales.
- Every layout must work at every breakpoint, including the ones between the sizes you tested.

### 1.1 Mobile first [Project]

Every screen and every component is designed and built from the smallest window up. This is the product owner's instruction of 2026-12-25, and it applies to design decisions as much as to code.

**Why.** The compact window is the hardest case. Fitting it forces the decision about what the screen is for and what comes first. A complete small layout can only gain from more room. A large layout squeezed down afterward ends with content cut off, actions hidden, or a sideways scroll.

**The order of work.**

1. **Compact first.** Design and build the layout at 320px wide, the narrowest window the product supports, in one column. It is finished before anything larger is considered: all content, every action, nothing cut off, no sideways page scroll.
2. **Then each larger breakpoint in turn**: medium (600px), expanded (840px), large (1200px), extra-large (1600px). At each one ask the five questions of [section 7](#7-how-to-adapt-a-screen), and add only what the extra room earns: a second column, a second pane, more of a row shown at once. A breakpoint where nothing needs to change gets no rule.
3. **In code, the smallest layout is the default.** Styles without a breakpoint are the compact layout. Each larger layout is added with a `min-width` query or its utility variant, in ascending order: `grid-cols-1 medium:grid-cols-2 large:grid-cols-3`. Never write the wide layout first and undo it for small windows: no `max-width` queries and no `max-*` variants ([implementation-guidelines.md](./implementation-guidelines.md#6-responsive-implementation)).
4. **Check in the same order.** Look at 320px first, then at each breakpoint and at widths between them.

A component follows the same order against the width of its container: its narrowest form is the default, and container queries add to it.

---

## 2. Breakpoints

### 2.1 The five breakpoints [M3]

| Breakpoint | Window width | Typical windows |
| --- | --- | --- |
| Compact | below 600px | Phone in portrait |
| Medium | 600–839px | Tablet in portrait, unfolded foldable in portrait |
| Expanded | 840–1199px | Phone in landscape, tablet in landscape, small desktop window |
| Large | 1200–1599px | Desktop |
| Extra-large | 1600px and above | Desktop, ultra-wide monitor |

M3 states that these apply to Android and the web. It mentions height breakpoints on Android but gives no values on the site, and notes that they are rarely needed because most content scrolls vertically.

### 2.2 Breakpoint values in CSS [Project]

Breakpoints are written as `min-width` queries in rem, so a user who enlarges the browser's default font size gets the smaller layout earlier instead of a cramped large one.

| Breakpoint | Media query | Name used in code |
| --- | --- | --- |
| Compact | none (the base styles) | none |
| Medium | `(min-width: 37.5rem)` | `medium` |
| Expanded | `(min-width: 52.5rem)` | `expanded` |
| Large | `(min-width: 75rem)` | `large` |
| Extra-large | `(min-width: 100rem)` | `extra-large` |

- CSS custom properties cannot be used inside a media query condition, so these four numbers are the one place a foundation value is written as a literal. They are defined once (see [implementation-guidelines.md](./implementation-guidelines.md#6-responsive-implementation)) and never typed anywhere else.
- No other breakpoint exists. Do not add one to fix a single screen. If content breaks between two breakpoints, the layout is too rigid: fix it with flexible sizing, wrapping, or a container query.
- Queries are mobile-first. Do not write `max-width` queries or desktop-first overrides.

### 2.3 What changes at each breakpoint [M3]

| Breakpoint | Panes | Margins | Space between panes | Navigation | Supplemental selection | Dialogs |
| --- | --- | --- | --- | --- | --- | --- |
| Compact | 1 | 16px | not applicable | Navigation bar, or a modal expanded navigation rail | Bottom sheet | Basic or full-screen |
| Medium | 1 recommended, 2 possible | 24px | 24px | See section 4 | Menu | Basic |
| Expanded | 2 recommended, 1 possible | 24px | 24px | Navigation rail, collapsed or expanded | Menu | Basic |
| Large | 2 recommended, 1 possible | 24px | 24px | Navigation rail, collapsed or expanded | Menu | Basic |
| Extra-large | 2 recommended, 1 or 3 possible | 24px | 24px | Navigation rail, expanded suits this size best | Menu | Basic |

Two panes at the medium breakpoint are only for low-density content with clear actions, such as settings. Do not split dense content at that width.

---

## 3. Structure of a screen

### 3.1 The layout scaffold [M3]

Every screen is assembled from three kinds of region.

| Region | What it is | What goes in it |
| --- | --- | --- |
| **Bars** | Frame the screen at the top or bottom. May span one pane or the whole window. | The app bar (a title and one or two essential actions), the navigation bar |
| **Rails** | The perimeter space beside or around the panes, next to the bars. | The navigation rail on the leading side, toolbars, floating action buttons, supporting controls on the trailing side |
| **Panes** | Containers for content. | Everything else. All content sits inside a pane. |

A layout has one to three visible panes, never more than three.

### 3.2 Panes [M3]

| Term | Meaning |
| --- | --- |
| Fixed pane | Its width does not change with the window |
| Flexible pane | Grows and shrinks with the window. Every layout needs at least one. |
| Spacer | The space between two panes: 24px |
| Drag handle | A control that resizes flexible panes or collapses a fixed pane |

Pane arrangements:

| Arrangement | Description | Where |
| --- | --- | --- |
| Single pane | One flexible pane fills the width | Any breakpoint. Recommended for compact and medium, and for dense content or media at any size. |
| Split pane | Two flexible panes with the spacer visually centered. A navigation rail narrows only the pane beside it. | Expanded and above. At medium, each pane is 50% of the window. |
| Fixed and flexible | One fixed pane, one flexible pane, in either order | Expanded, large, extra-large |
| Three panes | A third pane, typically a standard side sheet | Extra-large only |

Fixed pane widths:

| Breakpoint | Fixed pane width |
| --- | --- |
| Expanded | 360px |
| Large, extra-large | 412px |
| Side sheet used as a third pane | 400px maximum |

How a pane is presented:

| Presentation | Meaning | Use for |
| --- | --- | --- |
| Co-planar | Side by side with other panes | Persistent content and tools |
| Floating | Above other panes, like a dialog | Temporary tasks. They stay floating at every breakpoint. |
| Docked | Above other content with one edge on a window edge, like a bottom sheet | Supplemental content in compact windows |

### 3.3 The three ways panes adapt [M3]

| Strategy | What happens | Example |
| --- | --- | --- |
| Show and hide | A pane appears when there is room and hides when there is not | The detail pane of a list-detail layout |
| Levitate | A pane floats or docks above the content instead of sitting beside it | A supporting pane becomes a bottom sheet in a compact window |
| Reflow | Panes change position | A supporting pane moves from beside the main pane to below it |

### 3.4 Containment [M3]

Panes can blend into the background and be grouped only by spacing (implicit grouping), or be set apart with a distinct surface color or an outline (explicit grouping). **[Project]** Use a surface container color for explicit grouping before an outline, and never a shadow for a co-planar pane. See [elevation-and-depth.md](./elevation-and-depth.md).

---

## 4. Navigation across breakpoints

### 4.1 What M3 says

**[M3]** The navigation component is swapped as the window grows, because the functions are equivalent: a navigation bar in compact windows, a navigation rail from medium upward, and an expanded navigation rail where there is room. The desktop guidance says to switch from a bar to a rail at medium and above, and to consider the expanded rail by default at extra-large.

The M3 pages disagree with each other about the medium breakpoint. The breakpoint overview lists a navigation bar or a modal expanded rail, its component table lists a collapsed rail, the medium page says a rail for one pane and a bar for two panes, and the desktop pages say a rail at medium and above.

### 4.2 The rule for this project [Project]

| Breakpoint | Primary navigation |
| --- | --- |
| Compact, medium | The sidebar in modal form: off screen until opened from the app bar, then over the content with a scrim. M3 lists the modal expanded rail for both breakpoints. |
| Expanded, large, extra-large | The sidebar inline, beside the content. It is expanded by default, and the user can collapse it to a rail of icons. |

The project uses one navigation component, the [Sidebar](./component-guidelines.md#sidebar), with one switch at the expanded breakpoint. A navigation bar remains an option for a compact, touch-first screen with three to five destinations, and is not built.

This resolves the M3 inconsistency about the medium breakpoint in favor of a single, predictable change, because this product is used mainly in browser windows.

- The destinations, their order, and their labels are identical in every navigation component. Only the presentation changes.
- Navigation sits on the leading edge: left in left-to-right languages, right in right-to-left ones.
- Secondary navigation inside a destination uses tabs or another component inside the pane, not a second rail.
- Navigation may be hidden on a secondary screen only when a back action returns to a primary destination.

Component specifications are in [component-guidelines.md](./component-guidelines.md#navigation).

---

## 5. Canonical layouts

**[M3]** Three layouts cover most screens. Start from one of them before designing a custom arrangement.

### 5.1 List-detail

**Use for** browsing a collection and opening one item: messages, files, records, settings.
**Do not use** when the second pane is not a child of the selected item. Use a supporting pane.

| Breakpoint | Visible panes |
| --- | --- |
| Compact | 1: the list, or the detail |
| Medium | 1 recommended. 2 when quick switching matters and content is light. |
| Expanded and above | 2 |

- A back action appears only in the detail view of the single-pane form.
- The selected state on a list item appears only in the two-pane form.
- With nothing selected, the single-pane form shows the list, and the two-pane form shows an empty state in the detail pane.
- When the window grows from one pane to two, show both with the current item selected. When it shrinks from two to one, show what the user was last working in, normally the detail.
- Keep state when moving between items: scroll position, read status.

### 5.2 Feed

**Use for** browsing and discovery: cards or tiles of content of similar kind.
**Do not use** for content the user reads in a fixed order, or for dense records. Use a list or a table.

- Compact: one column, items fill the pane.
- Medium: may use several columns and items of different widths.
- Expanded and above: more columns at expanded. At larger sizes columns may grow wider instead.
- Items reflow when the window changes. Size and position express importance and relationship.

M3 gives no column counts for a feed. **[Project]** Let the number of columns follow from a minimum item width with `repeat(auto-fill, minmax(<min>, 1fr))`, so the feed adapts to its pane and not to the window.

### 5.3 Supporting pane

**Use for** a main task with secondary content that only makes sense beside it: a document with comments, a record with its activity, a canvas with its properties.
**Do not use** for parent and child content. Use list-detail.

| Breakpoint | Supporting pane |
| --- | --- |
| Compact, medium | Below the main pane, flexible width. A bottom sheet can serve in compact windows. |
| Expanded | On the leading or trailing side, fixed at 360px |

The main pane takes most of the width, typically about two thirds. M3 does not state the behavior at large and extra-large. **[Project]** Keep the supporting pane beside the main pane at the large fixed-pane width of 412px.

---

## 6. Grid, margins, and content width

### 6.1 Margins and spacers [M3]

| Breakpoint | Leading and trailing margin | Spacer between panes |
| --- | --- | --- |
| Compact | 16px | not applicable |
| Medium and above | 24px | 24px |

A margin is the space between the edge of the window and the content. Different content may use a different margin where there is a reason, such as an image grid that runs to the edge.

### 6.2 Columns

**[M3]** M3 calls the grid the foundation of every layout: related information is grouped in columns, spacing is applied consistently, and bars, rails, and panes align to it. The site's text gives no column counts and no gutter width. One illustration on the grids page shows 4 columns for compact, 8 for medium and expanded, and 12 for large and extra-large.

**[Project]** Because M3 does not specify a gutter or spanning rules, this project uses the following.

| Breakpoint | Columns (from the M3 illustration) | Gutter (project) |
| --- | --- | --- |
| Compact | 4 | 16px |
| Medium, expanded | 8 | 24px |
| Large, extra-large | 12 | 24px |

- The gutter equals the margin at each breakpoint, so the two never need separate values.
- The column grid applies inside a pane, not across the window. A pane that is 360px wide is laid out as a compact pane even in an extra-large window.
- Prefer intrinsic layouts (flex wrapping, `auto-fill` grids) to fixed column spans. Use explicit spans when alignment across rows matters, as in a form or a dashboard.
- Order: place the bars and rails first, then the panes, then the content grid inside each pane.

### 6.3 Alignment rulers [M3]

M3 recommends a small set of global alignment lines: a title ruler that aligns the app bar title with the content below it, a first content ruler for headlines and primary components, secondary rulers for supplementary text and actions, and margin rulers. No values are given. **[Project]** In practice: the page title, the first line of content, and the leading edge of cards share one leading edge, which is the pane margin.

### 6.4 Content width

**[M3]** Keep text at 40 to 60 characters per line at every breakpoint, by adjusting margins and type styles. On desktop, a single-pane layout must have its content width capped and centered. M3 gives no cap in px. Do not stretch full-width buttons or text fields on desktop: keep their default widths and padding.

**[Project]**

| Content | Maximum width |
| --- | --- |
| Running text | `60ch` |
| A single-pane page | No maximum. See the deviation below. |
| A form field | Sized to its expected input, and never wider than its pane column |

**[Deviation]** A page is not capped and centered, whatever it holds. On 2026-12-26 every page was capped at 1600px and the form editor at 840px, both centered, and the product owner asked for both to be removed: a page uses the full width of the content area and starts at its leading edge, at every window size. Width is limited inside the page instead. Running text keeps to `60ch`, and a section of a form limits the width of its own fields.

**[Deviation]** The Directives page under Component deep dive does not limit its running text. On 2026-12-26 its article was built at `60ch` and the product owner asked for it to use the full width of the content area.

In code: the shell's `main` is a one-column grid as wide as the content area. The page fills the height of `main`, so a bar of actions with `mt-auto sticky bottom-0` rests at the bottom of the window on a short page too.

---

## 7. How to adapt a screen

**[M3]** Ask five questions when moving a layout to a larger breakpoint.

| Question | Meaning | Example |
| --- | --- | --- |
| What should be revealed? | Content hidden for lack of room | The second pane. An expanded navigation rail. |
| How should the screen be divided? | Number of panes | One pane to two at expanded |
| What should be resized? | Cards, feeds, lists, panes | Wider cards, more columns |
| What should be repositioned? | Elements moved to use the space | Actions from the bottom of a compact screen to the leading edge |
| What should be swapped? | Components replaced by an equivalent | Navigation bar to navigation rail. Bottom sheet to menu. |

Rules for swapping **[M3]**: swap only components that do the same job and only when it serves function or ergonomics. Do not swap a button for a chip or a button for a menu. Be careful swapping list items for cards.

How components adapt **[M3]**:

| Strategy | Example |
| --- | --- |
| Resizing | A button hugs its label, or spans the container in a compact window |
| Showing and hiding | A list item shows more supporting text as its container widens |
| Changing presentation | A floating action button becomes an extended one. A collapsed rail expands. |

**[Project]**

- A component adapts to the width of its container, not of the window, because the same component appears in panes of different widths. Use container queries for component-level adaptation and media queries only for the page scaffold.
- The compact layout must be complete: nothing cut off, no horizontal page scroll, no content or action that exists only in larger windows. A larger window may show more at once, but the compact window reaches the same information.
- Put the DOM in the compact reading order and reposition with grid or flex placement, so keyboard and screen reader order stay correct at every size.
- A region keeps its color roles at every breakpoint.
- Density does not change automatically with the breakpoint. See [spacing-and-density.md](./spacing-and-density.md#6-density).

---

## 8. Large screens and desktop use

**[M3]**

- Design for the desktop, not a stretched mobile layout. Use several panes or columns at medium and above.
- Apps typically open at medium or large and can grow to extra-large.
- Support mouse, trackpad, and keyboard as equals of touch: single-click controls, keyboard shortcuts, clear hover and focus states.
- Replace bottom sheets on desktop with context menus, side sheets, or dialogs. A bottom sheet that remains must be detached from the bottom edge.
- A side sheet without a scrim suits tools and configuration.
- Transitions are faster for small elements over short distances, and slower or simpler for large elements over long ones.
- Hover may reveal secondary actions, but never as the only way to reach them.

Reachability on touch devices **[M3]**: on a tablet held horizontally, the top quarter of the screen is hard to reach. Limit interactions there and keep essential controls away from the very bottom edge.

---

## 9. Right-to-left layouts

**[M3]** Name edges "leading" and "trailing", not left and right.

| Mirrors in right-to-left | Does not mirror |
| --- | --- |
| The whole layout, including the canonical layouts | Media player controls |
| Navigation rail and app bar (navigation on the right, arrows flipped) | Clocks, circular progress, refresh icons |
| Directional icons such as back and forward | Charts and graphs in Persian and Urdu |
| Text field leading and trailing icons, chip trailing icons | The order of an email address |
| Badge position, toolbar order | Phone numbers and URLs keep their own direction |
| Linear progress (except in Hebrew) | |

**[Project]** Use logical CSS properties and values everywhere (`margin-inline-start`, `padding-inline`, `inset-inline-end`, `text-align: start`) so that mirroring needs no extra styles.

---

## 10. Accessibility

- **Reflow.** Content must be usable at a width of 320 CSS px without scrolling in two directions (WCAG 1.4.10). Designing the compact window first, at 360px, with flexible sizing satisfies this. Data tables and similar two-dimensional content are the stated exception and scroll inside their own region.
- **Text resizing.** Layouts must hold at 200% text size. Spacing stays the same when text scales. See [typography.md](./typography.md#8-accessibility).
- **Orientation.** Do not lock a screen to one orientation (WCAG 1.3.4).
- **Focus order.** In a multi-pane layout, focus order follows the visual order of the panes **[M3]**.
- **Floating and docked panes.** A modal one makes the background inert, moves focus to its first element, and returns focus to the trigger on close. A non-modal one leaves the rest of the screen interactive **[M3]**.
- **Targets.** Larger windows do not make targets smaller. See [accessibility.md](./accessibility.md#6-target-size).

---

## 11. Tokens and examples

Breakpoints are constants, not custom properties (section 2.2). The layout values that can be tokens are extensions, listed in [design-tokens.md](./design-tokens.md#5-project-extension-tokens).

```css
:root {
  --osa-sys-layout-margin: var(--osa-sys-space200);
  --osa-sys-layout-gutter: var(--osa-sys-space200);
  --osa-sys-layout-pane-spacer: var(--osa-sys-space300);
  --osa-sys-layout-pane-fixed-width: 360px;
}

@media (min-width: 37.5rem) {
  :root {
    --osa-sys-layout-margin: var(--osa-sys-space300);
    --osa-sys-layout-gutter: var(--osa-sys-space300);
  }
}

@media (min-width: 75rem) {
  :root {
    --osa-sys-layout-pane-fixed-width: 412px;
  }
}
```

A fixed-and-flexible layout that is a single pane until the expanded breakpoint:

```css
.page {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--osa-sys-layout-pane-spacer);
  padding-inline: var(--osa-sys-layout-margin);
}

@media (min-width: 52.5rem) {
  .page {
    grid-template-columns: var(--osa-sys-layout-pane-fixed-width) minmax(0, 1fr);
  }
}
```

A component that adapts to its pane:

```css
.record-card-host {
  container-type: inline-size;
}

.record-card {
  display: grid;
  gap: var(--osa-sys-space200);
}

@container (min-width: 30rem) {
  .record-card {
    grid-template-columns: auto minmax(0, 1fr);
  }
}
```

Container query thresholds belong to the component and are not system breakpoints. Choose them from the content, in rem.

---

## 12. Do and do not

| Do | Do not |
| --- | --- |
| Design the compact window first, then each larger breakpoint in turn | Design the desktop layout and shrink it |
| Design for the width of the window | Design for a named device |
| Add panes as the window grows | Stretch one pane across a wide window |
| Keep lines at 40 to 60 characters | Let text run the full width of a monitor |
| Swap components for functional equivalents | Swap a button for a chip or a menu |
| Use the five breakpoints | Add a breakpoint for one screen |
| Use logical properties | Use `left` and `right` |
| Use container queries for components | Tie a reusable component to the window width |
| Keep every action reachable in the compact window | Hide actions on small screens |

---

## Not verified

- **Column counts.** The 4, 8, and 12 column counts come from an illustration on the M3 grids page, not from a written rule.
- **Gutter width and column spans.** Not stated by M3. The values in section 6.2 are project conventions.
- **Maximum content width.** M3 says to cap and center single-pane content on desktop and gives no value. The project does not cap a page: section 6.4 records the deviation.
- **Height breakpoints.** M3 mentions them for Android without values. This project defines none.
- **Supporting pane at large and extra-large.** Not stated by M3.
- **Drag handle dimensions.** Not stated on the layout pages.
- **Navigation at the medium breakpoint.** M3 pages conflict. Section 4.2 records the project's choice.
- **Number of panes at extra-large.** The breakpoint overview recommends up to three, and the panes page recommends two. This file follows the panes page.

## References

- Layout overview: https://m3.material.io/foundations/layout/layout-overview/overview
- Parts of layout: https://m3.material.io/foundations/layout/layout-overview/parts-of-layout
- Adaptive design: https://m3.material.io/foundations/layout/layout-overview/adaptive-design
- Breakpoints: https://m3.material.io/foundations/layout/breakpoints/overview (and `/compact`, `/medium`, `/expanded`, `/large-extra-large`)
- Grids: https://m3.material.io/foundations/layout/grids-spacing/grids
- Scaffold: https://m3.material.io/foundations/layout/scaffold/overview (and `/bars`, `/rails`, `/panes`)
- Canonical layouts: https://m3.material.io/foundations/layout/canonical-examples/overview (and `/list-detail`, `/feed`, `/supporting-pane`)
- Bidirectionality: https://m3.material.io/foundations/layout/bidirectionality-rtl
- Desktop: https://m3.material.io/foundations/desktop/overview (and `/layout`, `/interaction`, `/components`)
- WCAG 2.2, Reflow: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
