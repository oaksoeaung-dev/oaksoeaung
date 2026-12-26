# Accessibility

The accessibility standard this project meets and the rules that follow from it: structure, contrast, focus, targets, keyboard, screen readers, forms, and motion.

Source labels are defined in the [README](./README.md#source-labels). **[WCAG]** marks a requirement of the Web Content Accessibility Guidelines 2.2, with its success criterion number.

Accessibility is a requirement of every change, not a later pass. A component that fails a rule in this file is not finished.

---

## 1. Standard and principles

### 1.1 The standard [Project]

- **WCAG 2.2, level AA.** Every screen meets all level A and AA success criteria.
- **Automated checks pass.** Every screen passes axe with no violations. Automated checks find a minority of problems, so passing them is necessary and not sufficient.
- **Material 3 guidance is followed where it asks for more than WCAG**, with one recorded exception: target size, where the project's compact density keeps to the WCAG minimum (section 6.2).

M3 states that its accessibility framework draws on WCAG and industry best practice, without naming a version or level. The version and level above are this project's decision, and match the project's engineering rules.

### 1.2 Material 3's principles [M3]

| Principle | Meaning |
| --- | --- |
| Honor individuals | Defaults rarely fit everyone. Offer ways to adapt the interface. |
| Learn before, not after | Understand needs across abilities before designing, not during repair |
| Requirements as a starting point | The minimums are a floor that prompts better solutions |

M3 names who this is for: people with low vision, blindness, hearing, cognitive, and motor disabilities, and situational ones such as bright light or one free hand.

### 1.3 The four tests [WCAG]

| Principle | The question to ask |
| --- | --- |
| Perceivable | Can everyone perceive the content: by sight, by a screen reader, at 200% text, in high contrast? |
| Operable | Can everyone operate it: by keyboard, by touch, by voice, without time pressure? |
| Understandable | Is it predictable and clear, with errors explained? |
| Robust | Does it expose correct names, roles, and states to assistive technology? |

---

## 2. Assistive technology

**[M3]** Design for people using:

| Technology | What it needs |
| --- | --- |
| Keyboards, including directional pads and switch devices | Everything reachable and operable in a linear, logical order |
| Screen readers, including braille displays | Text for everything meaningful, real headings and landmarks, correct roles and states |
| Switch access | Items that can be scanned and highlighted one at a time |
| Magnifiers and zoom | Layouts that reflow, and related content kept close together |
| Voice input | Visible labels that match accessible names |

**[M3]** Use native platform controls and semantic HTML. Be wary of non-standard elements: a custom control needs additional testing with assistive technology.

**[Project]** The order of preference for any control:

1. A native HTML element (`button`, `a`, `input`, `select`, `dialog`, `details`).
2. An Angular Material component, or an Angular CDK or Angular Aria primitive, which implement the keyboard and ARIA patterns.
3. A custom element following the matching pattern in the ARIA Authoring Practices Guide, tested with a keyboard and a screen reader.

Never build a clickable `div`. If it acts like a button, it is a `button`.

---

## 3. Structure and semantics

### 3.1 Reading order [M3]

A screen reader follows the order of the HTML, not the visual layout. The HTML order must match the intended reading order.

**[Project]** Write the DOM in the compact-window reading order, and rearrange for larger windows with grid or flex placement only where the visual order still matches the DOM order **[WCAG 1.3.2, 2.4.3]**. Do not use `order`, `flex-direction: row-reverse`, or absolute positioning to move interactive content away from its DOM position.

### 3.2 Landmarks [M3]

The eight landmark roles: navigation, search, main, banner, complementary, contentinfo, region, and form.

- Exactly one `main`, one `banner`, and one `contentinfo` per page.
- Label a region, and label any landmark that appears more than once, with a unique name. Do not repeat the role in the label: "Primary", not "Primary navigation", on a `nav`.

| Landmark | Element | Used for |
| --- | --- | --- |
| banner | `header` at the top level | The app bar |
| navigation | `nav` | The navigation rail or bar, breadcrumbs, a table of contents |
| main | `main` | The page's panes |
| complementary | `aside` | A supporting pane |
| search | `search` | The search field and its results |
| contentinfo | `footer` at the top level | Footer information |

**[Project]** Provide a "Skip to main content" link as the first focusable element **[WCAG 2.4.1]**.

### 3.3 Headings [M3]

- Headings follow the hierarchy of the content, not its visual style.
- Do not skip levels. Go from `h1` to `h2` to `h3` in order. A step of a stepper is a button, not a heading, so a heading inside a step is an `h2`.
- **[Project]** The first tab stop of every page is a "Skip to content" link, hidden until it has focus. It moves focus to `main`. It is a link whose click is handled in script: a real `#` link would be taken by the router as a navigation.
- **[Project]** An address that matches no page shows a "Page not found" page with a way back, never an empty content area. A parent address with no page of its own redirects to its first page.
- One `h1` per page is recommended.

**[Project]** The type style is chosen for appearance and the heading level for structure. They are independent. See [typography.md](./typography.md#42-usage-in-this-project-project). Every page has an `h1` that names it, and the document title matches it **[WCAG 2.4.2]**.

### 3.4 Other semantics [Project]

- Lists are `ul`, `ol`, or `dl`. Tabular data is a `table` with `th` and `scope`, or the grid pattern when cells are interactive.
- Set `lang` on `html`, and on any passage in another language **[WCAG 3.1.1, 3.1.2]**.
- Use multiple cues for anything important: color, shape, text, and motion together **[M3]**.

---

## 4. Color and contrast

### 4.1 Required ratios

| Content | Minimum | Source |
| --- | --- | --- |
| Small text | 4.5:1 | [M3], [WCAG 1.4.3] |
| Large text: 24px and above regular, about 18.7px and above bold | 3:1 | [M3], [WCAG 1.4.3] |
| Graphics and icons needed to understand content | 3:1 | [M3], [WCAG 1.4.11] |
| The boundary of a control, and its states, against adjacent colors | 3:1 | [WCAG 1.4.11] |
| A container that must be told apart from the background, such as each button in a group | 3:1 | [M3] |
| A focus indicator against adjacent colors | 3:1 | [WCAG 1.4.11] |
| Disabled elements | No requirement | [M3], [WCAG] |
| Decorative elements, logos | No requirement | [M3], [WCAG] |

M3 adds that a standalone prominent element such as a FAB does not need 3:1 between its container and the background.

### 4.2 How the system meets them

The color roles are built so that a fill and its `on-` role have sufficient contrast. Following the pairing rule in [color-system.md](./color-system.md#42-the-pairing-rule-m3) is what makes text readable. A hand-picked color has no such guarantee.

Things the pairing rule does not cover, to check by measuring:

- An accent color used as text on a surface container.
- `outline-variant` used as the only boundary of a control. It is below 3:1 by design. Use `outline`.
- Placeholder text. It must still meet 4.5:1. `on-surface-variant` does.
- Text over an image. Put a solid container or a scrim behind it.
- Any semantic or chart color added to the system.

### 4.3 Color is never the only signal [WCAG 1.4.1]

| Meaning | Also needs |
| --- | --- |
| Error | An icon and a text message |
| Selected | An icon, a check mark, or a change of shape or weight |
| Link in text | An underline **[M3]** |
| Required field | Text or an explained asterisk |
| Status (success, warning) | A label or an icon |
| Chart series | A pattern, a direct label, or a different shape |

### 4.4 User preferences [Project]

| Preference | Response |
| --- | --- |
| `prefers-color-scheme` | Light or dark, through `color-scheme` |
| `prefers-contrast: more` | The high-contrast scheme. See [theming.md](./theming.md#5-contrast-levels). |
| `forced-colors: active` | The system's colors replace the theme. Borders and outlines survive. Backgrounds and shadows do not. Give surfaces a transparent border, use `outline` for focus, and use real text and SVG with `currentColor`. |
| `prefers-reduced-motion` | See [interaction-and-motion.md](./interaction-and-motion.md#9-reduced-motion) |
| `prefers-reduced-transparency` | Avoid relying on translucent surfaces. The system uses opaque surfaces by default. |

Do not override these preferences with a setting that cannot be turned off.

---

## 5. Focus

### 5.1 Visibility [WCAG 2.4.7, 2.4.11]

- Every interactive element shows a visible focus indicator when focused by keyboard.
- The indicator is the M3 focus ring: 3px, in `secondary`, offset 2px. See [interaction-and-motion.md](./interaction-and-motion.md#5-focus-indicator).
- The focused element is never entirely hidden by a sticky header, a footer, or an overlay. Use `scroll-padding` on scroll containers.

### 5.2 Order [WCAG 2.4.3]

**[M3]** Prefer the default order, which follows the DOM: generally left to right, top to bottom. Order tab stops deliberately and keep pages simple.

- Never use a positive `tabindex`. Use `0` to add an element to the order and `-1` to make it focusable by script only.
- A composite widget (tabs, a menu, a toolbar, a radio group, a grid) is **one tab stop**. Arrow keys move inside it **[M3]**.
- In a multi-pane layout, focus order follows the visual order of the panes **[M3]**.
- Decide where focus starts when a screen loads: on the element for the most common goal **[M3]**. After a route change, move focus to the new page's `h1` or main region, so keyboard and screen reader users are not left at the old position.

### 5.3 Focus management for overlays

| Surface | On open | While open | On close |
| --- | --- | --- | --- |
| Modal dialog, modal sheet | Focus moves inside, to the first interactive element, or to a specific control **[M3]** | Focus is trapped. Tab wraps from last to first **[M3]**. The background is inert. | Focus returns to the element that opened it **[M3]** |
| Menu | Focus moves to the first item **[M3]** | Arrow keys move. Tab leaves. | Focus returns to the trigger |
| Dialog opened from a menu item **[Project]** | As a modal dialog | As a modal dialog | The menu item is gone when the dialog closes, so focus returns to the menu's trigger: pass its selector as `restoreFocus`. If the action removed the record, focus goes to the page heading. |
| Non-modal sheet, supporting pane | Focus may move in | Focus moves in and out freely **[M3]** | Focus goes to a logical place |
| Snackbar | Focus does not move **[M3]** | Not trapped | No change, or back to the trigger if it had focus |
| Tooltip | Focus stays on the trigger | Not trapped **[M3]** | No change |

If the element that opened an overlay no longer exists when it closes (a deleted row, for example), move focus to the next logical element, never to the top of the document.

**[AM]** `MatDialog`, `MatBottomSheet`, and `MatMenu` implement these behaviors. Use them, or the CDK's focus trap and overlay, instead of writing your own.

### 5.4 No focus surprises [WCAG 3.2.1, 3.2.2]

Receiving focus does not trigger a change of context. Changing a value does not submit a form or navigate, unless the user was told beforehand.

---

## 6. Target size

### 6.1 Requirements

| Rule | Value | Source |
| --- | --- | --- |
| Touch target | At least 48 by 48 px, about 9mm | [M3] |
| Pointer target (mouse, stylus) | At least 44 by 44 px | [M3] |
| Space between targets | 8px or more in most cases | [M3] |
| Absolute minimum | 24 by 24 px, or enough spacing that a 24px circle on each target does not overlap another | [WCAG 2.5.8] |

The target may be larger than what is visible. M3's example: a 24px icon inside a 40px state layer inside a 48px target.

### 6.2 In this project [Project]

**[Deviation]** The product runs at density `-5` ([spacing-and-density.md](./spacing-and-density.md#63-density-rules-for-this-project-project)), so Angular Material's 48px touch targets are removed and controls are at their most compact. The project does not meet M3's 48px recommendation. It holds to the WCAG minimum.

- **Minimum: 24 by 24 px for every interactive element** (WCAG 2.5.8, level AA). Nothing is smaller.
- **Typical sizes:** buttons 28px high, checkboxes and radio buttons 28px, icon buttons 28px, chips and one-line list items 24px, form fields 28px, table rows 36px, tabs 32px. Menu items and navigation items are 28px. A FAB is 40px. Switches keep their default size.
- **Spacing:** keep 8px or more between adjacent small targets.
- A visual smaller than 24px extends its target with padding or a pseudo-element.

```css
.icon-action {
  position: relative;
  inline-size: 20px;
  block-size: 20px;
}

.icon-action::after {
  content: '';
  position: absolute;
  inset: -2px;
}
```

- WCAG's own exceptions apply: a link inside a sentence, and a control whose size the browser determines.
- **Touch-first screens** raise density back to `0` for themselves, which restores the 48px targets.
- **[M3]** M3 says not to apply density by default to checkboxes, radio buttons, switches, chips, icon buttons, or tabs, because it takes them below 48px. The project does so knowingly.
- Level AAA (2.5.5, 44 by 44 px) is not met and is not a project requirement.

---

## 7. Pointer and touch

- **Hover is never the only way** to reveal content or actions. Whatever appears on hover also appears on focus and has a touch equivalent **[M3]**.
- **Content shown on hover or focus** (tooltips, popovers) can be dismissed without moving the pointer, usually with Escape. The pointer can move onto it without it disappearing, and it stays until dismissed or no longer valid **[WCAG 1.4.13]**.
- **Gestures have alternatives.** Any action done by dragging, swiping, or a multi-point gesture can also be done with a single tap or click **[WCAG 2.5.1, 2.5.7]**, **[M3]**.
- **Activation on release.** Actions fire when the pointer is released, so a press can be cancelled by moving away **[WCAG 2.5.2]**. Native buttons do this.
- **Label in name.** The accessible name of a control contains its visible label, so voice users can say what they see **[WCAG 2.5.3]**.
- **Reach [M3].** Put important actions at the top or bottom of the screen. On a horizontal tablet, the top quarter is hard to reach.

---

## 8. Keyboard

### 8.1 Everything works from the keyboard [WCAG 2.1.1, 2.1.2]

**[M3]** Every goal can be achieved with Tab, the arrow keys, and other common keys, with no mouse or touch. Focus is never trapped except inside a modal surface, and that always has a keyboard exit.

### 8.2 Standard keys

| Key | Action | Source |
| --- | --- | --- |
| Tab, Shift + Tab | Next and previous focusable element or widget | [M3] |
| Arrow keys | Move within a widget: tabs, menu items, radio buttons, chips, grid cells | [M3] |
| Enter | Activate a link or button, submit a form | [M3] |
| Space | Activate a button, toggle a checkbox or switch | [M3] |
| Escape | Close a menu, dialog, sheet, popover, or tooltip | [M3] |
| Home, End | First and last item in a widget | ARIA Authoring Practices |
| Page Up, Page Down | Scroll, or the previous and next month in a date picker | [M3] for date pickers |

Per-component keys are in [component-guidelines.md](./component-guidelines.md).

M3's component pages give keys but no ARIA roles for the web. **[Project]** Roles, states, and any key M3 leaves out come from the ARIA Authoring Practices Guide, which Angular Material and the CDK implement.

### 8.3 Shortcuts [M3]

- A custom shortcut uses two or more keys by default.
- Document every custom shortcut where users can find it.
- A single-key shortcut must offer at least one of: remapping to include a modifier key, being active only when the relevant component has focus, or a way to turn it off **[WCAG 2.1.4]**.
- Show a shortcut in the tooltip of the control it triggers.

**[Project]** Shortcuts defined so far:

| Shortcut | Action |
| --- | --- |
| `Ctrl + B`, or `Cmd + B` on macOS | Toggle the sidebar |

### 8.4 Scrollable regions [Project]

A region that scrolls and contains no focusable element gets `tabindex="0"`, a role, and a label, so keyboard users can scroll it.

---

## 9. Screen readers

### 9.1 Names [M3]

| Needs an accessible name | Does not need one |
| --- | --- |
| Icon-only buttons | Non-interactive text |
| Buttons whose text lacks context: a repeated "Save" or "Edit" | Buttons with sufficient text |
| Generic links such as "Learn more" | Decorative images and icons, which are hidden |
| Interactive images | |
| Meaningful icons and images | |
| Status visuals: progress bars, error icons | |

Rules:

- A name describes content, purpose, or behavior, not appearance. "Add to favorites", not "Heart".
- Do not put the role in the name. "Close", not "Close button". The screen reader adds the role.
- Prefer visible text. Use `aria-label` or visually hidden text only when there is no visible label.
- Disambiguate repeated controls: "Edit shipping address", "Delete invoice 1042".
- A form field's name is its visible `label` **[WCAG 3.3.2]**.

### 9.2 Roles and states [WCAG 4.1.2]

- Every interactive element exposes a role, a name, and its current state.
- States use the matching attribute: `aria-expanded`, `aria-selected`, `aria-checked`, `aria-pressed`, `aria-current`, `aria-disabled`, `aria-invalid`, `aria-busy`.
- The first rule of ARIA: do not use it when a native element does the job. A wrong role is worse than none.
- Mark decorative content as hidden: `alt=""` on images, `aria-hidden="true"` on decorative icons.

### 9.3 Announcing changes [WCAG 4.1.3]

A change that happens without moving focus is announced through a live region.

| Change | Announcement |
| --- | --- |
| A snackbar or a status message | Polite. M3 says snackbars use a polite live region, not an assertive one, and do not take focus. |
| Results loaded, a filter applied, an item count changed | Polite |
| A form error summary, an urgent error | Assertive, or by moving focus to it |
| Loading | `aria-busy` on the region, and a named progress indicator |

**[AM]** `MatSnackBar` announces itself, and the CDK `LiveAnnouncer` announces arbitrary messages.

### 9.4 Text alternatives

See [iconography-and-imagery.md](./iconography-and-imagery.md#8-alternative-text).

---

## 10. Forms and errors

### 10.1 Labels and instructions [WCAG 1.3.1, 3.3.2]

- Every field has a visible, persistent label. A placeholder is not a label: it disappears on input and often fails contrast.
- **[M3]** The label is always visible, never truncated and never wrapped, short and clear.
- **[M3]** Required fields are identified clearly: by a note that all fields are required or optional, by "Required" or "Optional" as supporting text, or by an asterisk with an explanation. If most fields are required, mark the optional ones.
- Helper text and format hints are linked to the field with `aria-describedby` **[M3]**.
- Group related controls in a `fieldset` with a `legend`, or with `role="group"` and a label. A radio group is labelled by its title **[M3]**.
- Set `autocomplete` on fields that collect the user's own information **[WCAG 1.3.5]**, and the right `type` and `inputmode`.
- Do not use input masks that fight typing. M3's date guidance: format after Enter or blur, not while typing, and accept common separators.

### 10.2 Errors [WCAG 3.3.1, 3.3.3]

- **[M3]** An error message replaces the field's supporting text. Do not show both.
- **[M3]** The message says how to fix the problem. If several causes are possible, address the most likely.
- **[M3]** An error icon accompanies the color as a second indicator.
- **[M3]** Field errors are shown inline. Show all errors at once, not one at a time.
- The field is marked `aria-invalid="true"` and the message is linked with `aria-describedby`.
- M3 does not say when to validate. **[Project]** Validate a field when the user leaves it and on submit. Do not show an error while the user is still typing a first entry. Once an error is shown, clear it as soon as the input becomes valid.
- On a failed submit, move focus to the first invalid field or to an error summary that links to each field.
- A general failure, such as a lost connection, is reported in a dialog or a banner, not only in a field **[M3]**.

### 10.3 Preventing mistakes

- Legal, financial, and data-deleting actions can be reviewed, confirmed, or undone **[WCAG 3.3.4]**. Prefer undo to a confirmation dialog.
- Do not ask for the same information twice in one process **[WCAG 3.3.7]**.
- Authentication does not depend on a memory or puzzle test. Allow paste and password managers **[WCAG 3.3.8]**.
- Help, where offered, is in the same place on every page **[WCAG 3.2.6]**.

### 10.4 Selection controls [M3]

- Checkboxes, radio buttons, and switches are toggled by their label as well as the control.
- A radio group cannot be deselected once selected. Provide a "None" option or a "Clear selection" action.
- A switch takes effect immediately. If a change needs saving, use a checkbox.

---

## 11. Text, motion, and time

### 11.1 Text

- Text scales to 200% without loss of content or function **[WCAG 1.4.4]**, **[M3]**. Type is in rem.
- Content reflows at 320 CSS px wide without two-dimensional scrolling **[WCAG 1.4.10]**.
- Content survives user text-spacing overrides **[WCAG 1.4.12]**.
- Truncated text is always available in full **[M3]**. See [typography.md](./typography.md#72-wrapping-and-truncation-m3).
- No images of text **[WCAG 1.4.5]**.

### 11.2 Motion

See [interaction-and-motion.md](./interaction-and-motion.md#9-reduced-motion): reduced motion, no flashing, and pausable auto-playing content.

### 11.3 Time

- Do not time out a user without warning and a way to extend **[WCAG 2.2.1]**.
- **[M3]** A snackbar with an action does not dismiss by itself. One without an action may dismiss after 4 to 10 seconds, and on the web should not auto-dismiss unless the same information also appears inline.
- **[M3]** A tooltip stays long enough to read, and disappears 1.5 seconds after the pointer leaves.

---

## 12. Testing

Every change to the interface is checked this way before merging.

| Check | How |
| --- | --- |
| Automated | axe, with no violations. The `ui-check` script runs it on each route at every width and scheme it captures ([implementation-guidelines.md](./implementation-guidelines.md#12-automated-checks)). |
| Keyboard | Complete the screen's task with the keyboard alone. Every control reachable, order logical, focus always visible, no trap. |
| Screen reader | Read the screen with NVDA or VoiceOver. Headings, landmarks, names, states, and announcements make sense without sight. |
| Zoom and text | 200% and 400% zoom, and a 200% default font size. No clipping, overlap, or two-way scrolling. |
| Contrast | Light, dark, and `prefers-contrast: more` |
| Forced colors | Windows contrast themes. Boundaries, focus, and icons remain visible. |
| Reduced motion | `prefers-reduced-motion: reduce`. No movement, feedback intact. |
| Pointer | Targets of at least 24 by 24 px with 8px between small ones, and nothing reachable only by hover |
| Touch | On a touch device, the compact controls can be operated without mis-taps |
| Compact window | 320px wide |

The full list is in [design-review-checklist.md](./design-review-checklist.md#2-accessibility).

---

## Not verified

- **WCAG version and level.** M3 cites WCAG without a version or level. WCAG 2.2 AA is this project's decision.
- **ARIA roles.** M3's component pages state keyboard behavior and, in a few cases, a role, but generally not web ARIA roles. Roles come from the ARIA Authoring Practices Guide.
- **Validation timing.** Not stated by M3. Section 10.2 is a project convention.
- **Target size.** M3 says to "consider" 44 by 44 px for pointer input and 48 by 48 px for touch. The project runs at density `-5` and meets neither. It meets the WCAG 2.5.8 minimum of 24 by 24 px. The compact sizes have not been tested with users or on touch devices.
- **Time limits, flashing, and color-alone** are not stated as explicit rules on the M3 pages read. They are WCAG requirements.
- **Checkbox keyboard behavior.** The M3 checkbox accessibility page shows a key table that describes chips. Checkbox keys in this project follow the native element: Space toggles.

## References

- M3 accessibility principles: https://m3.material.io/foundations/overview/principles
- Assistive technology: https://m3.material.io/foundations/overview/assistive-technology
- Accessible design, structure: https://m3.material.io/foundations/designing/structure
- Accessible design, flow: https://m3.material.io/foundations/designing/flow
- Accessible design, elements: https://m3.material.io/foundations/designing/elements
- Color and contrast: https://m3.material.io/foundations/designing/color-contrast
- Text resizing: https://m3.material.io/foundations/writing/text-resizing
- Text truncation: https://m3.material.io/foundations/writing/text-truncation
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- ARIA Authoring Practices Guide: https://www.w3.org/WAI/ARIA/apg/
- Angular CDK accessibility: https://material.angular.dev/cdk/a11y/overview
