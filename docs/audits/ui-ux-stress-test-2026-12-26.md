# UI/UX stress test: Oak Soe Aung

Audit date: 2026-12-26. Branch `angular-material-setup` at `d6a5585`. The audit itself changed no code. The findings were then worked through on the same day: [section 8](#8-resolution) says what was done for each.

Evidence images are in [`ui-ux-stress-test-2026-12-26/`](./ui-ux-stress-test-2026-12-26/).

---

## 1. Overall assessment

The application is in good mechanical shape and has real problems in content resilience, focus management, and navigation edge cases.

**What holds up**

- **No page scrolls sideways.** 24 routes were loaded in 17 configurations each (408 passes): seven widths from 320 to 2560px in light and dark, plus high contrast, forced colors, and 200% zoom. None produced page-level horizontal scroll.
- **axe is almost clean.** Across all 408 passes axe reported three rules in total: one contrast failure that only appears under `prefers-contrast: more`, one target-size failure on the form editor, and a missing `h1` on unknown URLs.
- **Overlays behave correctly.** All 5 demo dialogs and 9 demo menus, at 1280 and 320px, take focus on open, trap it, close on Escape, and return focus to the trigger.
- **States exist.** The submission forms list and editor have loading skeletons, empty states, filtered-empty states, error states with retry, an unsaved-changes guard, and a validation summary.
- **Adaptation is real, not scaled.** The list becomes cards below 600px, the horizontal stepper becomes vertical, the larger dialogs go full screen, the sidebar becomes a modal drawer with a focus trap, and the breadcrumb collapses its middle levels.
- **Reduced motion and dark mode work.** The navigation drawer's transition measured 0s under `prefers-reduced-motion`, and axe found no contrast failure in dark mode.

**What does not**

- Long but realistic content breaks the main table (H2), and the table clips a date column at tablet widths by default (H3).
- Keyboard focus is dropped to the page body after several everyday actions (H5).
- There is no not-found page (H1).
- The high-contrast scheme makes the current navigation item unreadable (H4).
- Several things a production user expects are stubs or missing: account menu items, list state in the URL, a way to open a row directly.

**Finding count:** 0 critical, 6 high, 15 medium, 14 low.

**Readiness:** not production-ready until the six high findings are fixed. None of them is structural. The component showcase pages are solid; nearly every serious finding is in the shell or the submission-forms feature.

### How it was tested

| Method | Coverage |
| --- | --- |
| Automated sweep, headless Chrome through Playwright | 24 routes × 17 passes. Per pass: axe (WCAG 2.0, 2.1, 2.2 A and AA, best practice), page and region overflow, target sizes, truncated text, font sizes, heading outline, console errors, screenshots. Tab order at 320 and 1200px. |
| Scripted interaction scenarios | Shell, mobile navigation, list page, editor, and every component page. Real keyboard and pointer input, at 1280 and 320px. |
| Data variants, by intercepting the mock API | Empty list, 500 forms, long names and codes, missing deadlines and permissions, blank name, HTTP 500. |
| Hands-on in Chrome | Hover states, tooltips, row menu, sidebar collapse, toast stacking and pause-on-hover. |
| Static reading | Shell, list page, editor page and sections, dialogs, toast, and the design-system rules each finding is measured against. |

Severity scale: **Critical** blocks a core task or loses data. **High** causes wrong reading of data, a dead end, or a WCAG AA failure on a primary path. **Medium** is a clear usability or accessibility defect with a workaround. **Low** is polish, consistency, or a documented risk.

---

## 2. Pain points by severity

### Critical

None found.

### High

| ID | Finding | Where | Evidence |
| --- | --- | --- | --- |
| H1 | **No not-found page.** An unknown URL renders an empty content area with only the Home icon in the top bar. The URL is silently rewritten to `/`, the tab title falls back to `Oaksoeaung`, and the console logs `NG04002: Cannot match any routes`. `/components` and `/foundations` (valid prefixes with no page) are blank too, and keep their URL. The user gets no message and no way forward except the sidebar. | App routes | [01](./ui-ux-stress-test-2026-12-26/01-unknown-route-blank.png) |
| H2 | **A long form name makes the table unreadable.** The name cell does not wrap, and the name column is sticky. With a 110-character name the sticky column grows wider than the table region, so Type, Opens, and Closes slide underneath it and cannot be seen at any scroll position. One long name on a page hides those columns for every row on that page. With an unbroken 215-character name the first column measured 1929px and the table 2500px. Nothing limits name length in the editor or the clone dialog (see M10). | Submission forms list, 600px and wider | [02](./ui-ux-stress-test-2026-12-26/02-long-name-hides-columns.png), [03](./ui-ux-stress-test-2026-12-26/03-unbroken-name-and-toast-over-actions.png) |
| H3 | **The Closes column is cut mid-value at tablet widths, with seed data.** At 600px and 840px the sticky actions column covers the right part of Closes: dates read "31 Dec 2" and "15 Jan 202", and the badge reads "5 days l". The Access column is fully off-screen. There is no shadow, fade, or other hint that the table scrolls sideways, and the "Access: V view…" legend above refers to a column that is not visible. A clipped date looks like a wrong date. | Submission forms list, seen at 600 and 840px (1200px is fine) | [04](./ui-ux-stress-test-2026-12-26/04-list-840-closes-clipped.png), [05](./ui-ux-stress-test-2026-12-26/05-list-600-closes-clipped.png) |
| H4 | **High contrast makes the current page in the sidebar unreadable.** Under `prefers-contrast: more` the selected navigation item is white text on a pale blue fill: 1.59:1 against a 4.5:1 requirement (axe `color-contrast`, serious). It happens on every route. The mode a user turns on to see better removes "where am I". | Sidebar, all routes | [06](./ui-ux-stress-test-2026-12-26/06-more-contrast-selected-nav.png) |
| H5 | **Focus is dropped to `<body>` after common actions.** Measured after: confirming Delete (dialog opened from a row menu), saving in the Edit permissions dialog, pressing "Clear filters" in the empty state, choosing a form type, and confirming "Change type". A keyboard user has to tab from the top of the page again, and a screen reader loses its place (WCAG 2.4.3). The demo dialogs, which open from a button that stays on the page, return focus correctly, and so does "Keep editing" in the permissions dialog. | List page, editor | Section 3 |
| H6 | **Select fields with inline actions fail the target-size check.** On the editor, every `app-select` that carries Reload or New buttons is reported by axe (`target-size`, serious, WCAG 2.5.8): the combobox trigger is 16px high and sits against 24px action buttons. It fails in all 17 passes. This is the only page that fails axe in the default theme, and the project rule is that every page passes axe. | Editor. Reported for the three such fields in the open Basic details step; the other steps use the same field | Section 5 |

### Medium

| ID | Finding | Where |
| --- | --- | --- |
| M1 | **Browser Back with unsaved changes corrupts history.** List → New form → type something → Back shows the guard. Choosing "Keep editing" keeps the form, but the history position is not restored: the next Back skipped past the list and left the app. | Editor, unsaved-changes guard |
| M2 | **List state is not kept.** Search text, type filter, sort, page, and page size are lost when returning from the editor with Back, on reload, and cannot be shared as a link. A user editing the 40th of 500 forms starts from page 1 each time. | Submission forms list |
| M3 | **Validation summary links only half work.** Clicking an issue opens the right step. Focus moves to the field only when it is a text input in the step that is already open ("Enter a form name" works). For selects in another step ("Choose a deadline", "Choose an entry page", "Choose a billing mode") and for the radio group, focus stays on the link. | Editor |
| M4 | **A row cannot be opened directly.** The form name is not a link and clicking a row does nothing. Edit, the most common action, is two clicks away inside the ⋮ menu, next to Delete. | Submission forms list |
| M5 | **Controls that do nothing.** Profile, Settings, and Sign out close the menu and give no feedback. "New form", "New item set", and similar inline actions in the editor show a toast saying the builder "is not part of this prototype". Acceptable in a prototype, a defect in a release. | Account menu, editor |
| M6 | **Collapsed sidebar loses the current page for nested items.** On a Form field child page (Input, Select, Checkbox…) the collapsed rail highlights nothing, because the selected child is hidden and its parent is not marked. | Sidebar · [09](./ui-ux-stress-test-2026-12-26/09-collapsed-sidebar-no-current.png) |
| M7 | **No maximum content width.** At 2560px the tables stretch to 2256px, so the first and last cells of a row are about 2200px apart. `responsive-layout.md` §6.4 caps a dense data page at 1600px centered and a form page at 840px centered. Neither cap is applied anywhere. | All pages · [08](./ui-ux-stress-test-2026-12-26/08-ultrawide-2560-stretched.png) |
| M8 | **Forced colors: the selected navigation item has no indicator.** In Windows contrast themes the fill is removed and nothing replaces it. Other components (tabs, select options, access marks) do map to `Highlight`. | Sidebar · [07](./ui-ux-stress-test-2026-12-26/07-forced-colors-no-selected-nav.png) |
| M9 | **Toasts cannot be paused or closed from the keyboard unless they have an action.** A plain toast has no focusable element, so the focus-pauses-timer rule never applies to it. An error with an instruction ("It is part of the submission set… Take it out of the set first.") is gone after 6 seconds. Auto-close for every toast is a recorded product-owner decision; the residual risk is WCAG 2.2.1 for slow readers. Toasts also cover the "New form" button and access legend on desktop, and the whole top bar at 320px. | Toasts · [03](./ui-ux-stress-test-2026-12-26/03-unbroken-name-and-toast-over-actions.png), [15](./ui-ux-stress-test-2026-12-26/15-toast-320-covers-top-bar.png) |
| M10 | **No input limits.** Form name, form code, and description have no maximum length and no counter. Form code accepts spaces, symbols, and markup-like text. Amount accepts `-5` (caught), `99999999999999999999` (stored as `100000000000000000000`), and any number of decimals. The clone dialog has the same gaps. This is the cause of H2. | Editor, clone dialog |
| M11 | **Compact targets on touch.** On a coarse pointer the row menu items stay 28px high, with Delete directly under Clone and only a divider between them. The density is a recorded deviation and the docs say it is untested on touch. Separately, the breadcrumb Home link and "…" button are 14×14px. They pass WCAG 2.5.8 through the spacing exception, and break the project's own rule in `accessibility.md` §6 that nothing is smaller than 24×24. | Menus, breadcrumb |
| M12 | **Step status is misleading on a new form.** "Form owners" and "Item display" show a completed tick before the user has opened them, and "Unsaved changes" appears the moment a type is chosen, before anything is typed. | Editor · [11](./ui-ux-stress-test-2026-12-26/11-editor-unvisited-steps-ticked.png) |
| M13 | **Alert dialogs do not describe themselves.** Every `alertdialog` has `aria-labelledby` and no `aria-describedby`, so a screen reader announces "Delete this warehouse?" and not the consequence text. | Confirm dialog, all uses |
| M14 | **Likely zoom on iOS when a field takes focus.** Field text is 12px. Safari on iOS zooms the page when an input smaller than 16px is focused. Not verified on a device. | Every form field on phones |
| M15 | **Keyboard reordering is hidden and silent.** The column drag handle opens a Move up / Move down menu on Enter, which works, but its tooltip says only "Drag to reorder", and the move is not announced to a screen reader. | Editor, Item display |

### Low

| ID | Finding |
| --- | --- |
| L1 | **Page titles.** Titles are the bare page name ("Button") with no application name. The editor's title and breadcrumb say "Edit submission form" while the `h1` says "Edit Electrical Order". |
| L2 | **Sidebar state is not remembered.** A collapsed sidebar is expanded again after reload. |
| L3 | **Scroll position is not restored on Back.** It resets to the top correctly on forward navigation. |
| L4 | **No skip link.** Landmarks are present, and a desktop keyboard user passes 7 stops before the content. |
| L5 | **Paginator reads "0 of 0" while the list is loading.** [16](./ui-ux-stress-test-2026-12-26/16-list-loading-skeleton.png) |
| L6 | **Default order is unexplained.** The list opens sorted by closing date ("needs attention first") with no sort indicator. Within it, names are not sorted numerically: "Aqua Bath 1, 118, 131". |
| L7 | **Access marks.** The per-letter tooltip is hover-only, so it is unavailable on touch and keyboard (a screen-reader text alternative exists). The legend does not say that an outlined letter means "not allowed". |
| L8 | **Times appear on some rows only.** A time is shown only when it is not 00:00 or 23:59, and the time zone is not shown anywhere. |
| L9 | **Sidebar items are tree items, not links.** They cannot be opened in a new tab, middle-clicked, or copied as a link. The tree is a recorded decision; this is its cost. |
| L10 | **Save bar position.** On a short step the sticky Save bar sits under the content in the middle of the window, and moves as steps open and close. [13](./ui-ux-stress-test-2026-12-26/13-editor-save-bar-mid-page.png) |
| L11 | **Saving state.** While a save is in flight the fields stay editable and "Unsaved changes" stays visible. |
| L12 | **Blank name.** A form with an empty name renders a row with only its code, and its menu button is named "Actions for ". [17](./ui-ux-stress-test-2026-12-26/17-list-missing-data.png) |
| L13 | **Shortcut inconsistency (read from code, not tested on macOS).** Collapse responds to Ctrl+B and Cmd+B. Save responds to Ctrl+S only. |
| L14 | **Documentation drift.** `README.md` lists success, warning, and information colors as "names reserved, no values". `color-system.md` and `extensions.css` define them. |

---

## 3. Screen-by-screen results

All screens: no page-level sideways scroll at any width, no console errors, one `h1`, correct heading order. "Pass" below means nothing further was found.

### Shell (top bar, sidebar, account menu)

| Test | Result |
| --- | --- |
| Sidebar keyboard: arrows, Home, End, type-ahead, Right/Left on parent, Enter and Space | Pass |
| Ctrl+B collapse and expand, focus kept | Pass |
| Collapsed rail tooltips | Pass |
| Collapsed rail on a nested page | **Fail**, M6 |
| Modal drawer at 320 and 700px: opens focused, focus trapped (12 tabs), content inert, Escape closes and returns focus, closes on navigate | Pass |
| Drawer in a 640×320 landscape window | Pass, list scrolls |
| Account menu: roles, checked theme, focus return, stays on screen at 320px | Pass · [21](./ui-ux-stress-test-2026-12-26/21-mobile-nav-user-menu-320.png) |
| Account menu: Profile, Settings, Sign out | **Fail**, M5 |
| Theme switch: applies and persists | Pass |
| Breadcrumb collapse at 320px, "…" shows hidden levels | Pass. Targets 14×14, M11 |
| Unknown and partial URLs | **Fail**, H1 |
| High contrast | **Fail**, H4 |
| Forced colors | **Fail** for selected item, M8. Borders, focus, and icons survive. |

### Submission forms list (`/submission-forms`)

| Test | Result |
| --- | --- |
| Loading skeleton: table `aria-busy`, inert, labelled | Pass. L5 |
| Sort: three-state, `aria-sort` correct | Pass. L6 |
| Search: trims, case-insensitive, 300+ characters and markup-like input are harmless | Pass |
| Filtered-empty state with "Clear filters" | Pass visually. Focus lost after the button, H5 |
| Empty list (0 forms) | Pass, both layouts |
| 500 forms: paging, 50 per page, sticky header, inner scroll | Pass |
| Long names and codes | **Fail**, H2 |
| Missing deadlines, permissions, mode | Pass, shows "—". L12 for a blank name |
| HTTP 500: error state, retry recovers | Pass |
| Cards at 320 and 375px | Pass · [14](./ui-ux-stress-test-2026-12-26/14-list-320-cards.png) |
| Table at 600 and 840px | **Fail**, H3 |
| Table at 2560px | **Fail**, M7 |
| Row menu: focus on open, Escape returns focus | Pass |
| Open a row | **Fail**, M4 |
| Delete: `alertdialog`, focus starts on Cancel, in-use form shows the reason | Pass. H5 after confirm, M13, M9 for the 6-second error |
| Clone: required and duplicate checks, case-insensitive | Pass. M10. After a failed submit, focus stays on the button rather than the first invalid field |
| Edit permissions: View locked while other rights are on, discard confirm on Escape, focus back after "Keep editing" | Pass · [20](./ui-ux-stress-test-2026-12-26/20-permissions-dialog.png). H5 after Save |
| State after Back from the editor | **Fail**, M2 |
| Dark | Pass · [18](./ui-ux-stress-test-2026-12-26/18-list-dark.png) |

### Submission form editor (`/submission-forms/new`, `/submission-forms/:id`)

| Test | Result |
| --- | --- |
| Loading skeleton | Pass |
| Type picker: Continue disabled until a choice | Pass. Focus lost after Continue, H5 |
| Steps change with the type (Order 6, Data entry 4, Information 3) | Pass |
| Save with nothing filled: summary of 9 issues, focused, steps marked with counts | Pass · [10](./ui-ux-stress-test-2026-12-26/10-editor-error-summary.png) |
| Summary links | **Partial**, M3 |
| Duplicate code message, case-insensitive | Pass |
| Long name, 5600-character description | No layout break. M10 |
| Select with search, no-match text, Escape returns focus | Pass |
| Unsaved guard from sidebar click and from Cancel | Pass |
| Unsaved guard from browser Back | **Fail**, M1 |
| Change type: confirm, common fields kept | Pass. H5 |
| Stepper header keys: arrows, End | Pass |
| Reorder columns from the keyboard | Works. M15 |
| Ctrl+S save, toast, return to list | Pass. L11 |
| Unknown id: "This form no longer exists", Back to the list, Try again | Pass |
| 320px: every step | No overflow · [12](./ui-ux-stress-test-2026-12-26/12-editor-320-item-display.png). Stepper indent leaves 200px fields. Permissions and preview tables scroll inside their own region. |
| axe | **Fail**, H6 |

### Foundations

| Screen | Result |
| --- | --- |
| Typography | Pass at all widths. Truncation demos have tooltips and are keyboard-focusable. |
| Color | Pass. Swatch grid goes from 1 to 4 columns. |

### Component pages

| Page | Result |
| --- | --- |
| Badge | Pass. Lowest contrast measured: warning, about 4.8:1 at 11px. |
| Button | Pass. 27 tab stops on the page, all named, all with a visible focus indicator. |
| Card | Pass at 320 to 2560px. |
| Data table | Sort, filter, empty state with the search term, live count, paging: pass. At 320px 2.5 columns are visible and the rest scroll with no hint ([19](./ui-ux-stress-test-2026-12-26/19-data-table-320.png)). M7 at 2560px. |
| Dialog | All five pass focus, trap, Escape, and return, at both widths. Full screen at 320px. M13. |
| Input | Stress input caused no overflow. Counter, email validation, clear, and show-password work. Demo personal fields use `autocomplete="off"`, where WCAG 1.3.5 asks for a purpose on real ones. |
| Select | All seven open on screen at 320px, Escape returns focus, required error on blur. |
| Advance select | All 13 operable by keyboard, single and multiple. Panels stay on screen. `aria-required` is not set on the required "Owner" field. |
| Checkbox | Groups labelled, required message shown. |
| Radio | All seven groups labelled, arrows move and select. |
| Loading bar | Pass. |
| Menu | All nine pass, including nested and context menus, at both widths. |
| Skeleton | Pass. |
| Stepper | Horizontal becomes vertical at 320px. Arrows work. Linear stepper blocks skipping and shows errors. |
| Tabs | Arrows, End, Enter work. Wide tab lists paginate at 320px. |
| Toast | Stack of three, spread on hover, timers pause on hover, close button on persistent toasts. M9. |

---

## 4. Component-by-component results

| Component | Keyboard | Focus visible | Screen reader | Responsive | Long content | Issues |
| --- | --- | --- | --- | --- | --- | --- |
| Sidebar navigation | Pass | Pass | Tree roles, `aria-current` | Rail and drawer | Truncates with ellipsis | H4, M6, M8, L2, L9 |
| Breadcrumb | Pass | Pass | `nav`, `aria-current` | Collapses | Truncates | M11 |
| Account menu | Pass | Pass | `menuitemradio` for theme | Pass | Truncates | M5 |
| Button, icon button, FAB | Pass | Pass | Named | Pass | Not tested with long labels in place | — |
| Text input, textarea | Pass | Pass, ring on the field outline | Label, error by `aria-describedby` | Pass | Scrolls inside field | M10, M14 |
| Select (`mat-select`) | Pass | Pass | Combobox | Pass | — | — |
| Advance select (`app-select`) | Pass | Pass | Combobox and listbox, no `aria-required` | Pass | Value truncates; at 320px with two inline actions about 100px remains for the value | H6 |
| Checkbox, radio | Pass | Pass | Groups labelled | Pass | Labels wrap | — |
| Dialog, confirm dialog | Pass | Pass | Role and label, no description | Full screen on phones | Long titles wrap | H5, M13 |
| Menu | Pass | Pass | Roles correct | On screen at 320px | — | M11 on touch |
| Data table | Sort headers are buttons | Pass | Label, `aria-sort`, live count | Inner scroll | Does not wrap | H2, H3, M7 |
| Paginator | Pass | Pass | Labelled | Wraps at 320px | — | L5 |
| Stepper | Pass | Pass | Error text in header | Vertical on phones | Labels wrap | M12 |
| Tabs | Pass | Pass | Roles correct | Paginates | — | — |
| Toast | Only with an action | Pass | Polite status region | Width capped to the window | Wraps, including unbroken text | M9 |
| Tooltip | Hover verified, focus not verified | — | — | — | — | L7 |
| Badge | Not interactive | — | Text | No wrap | — | — |
| Card | Pass | Pass | — | Pass | Wraps | — |
| Loading bar, skeleton | — | — | `aria-busy`, labelled, inert | Pass | — | L5 |
| Access marks | Not focusable | — | Hidden text alternative | Pass | — | L7 |

---

## 5. Responsive and accessibility

### Responsive matrix

| Width | Class | Result |
| --- | --- | --- |
| 320 | Compact, small phone | No overflow on any route. Cards for the list. Toast covers the top bar (M9). |
| 375 | Compact, phone | Same as 320. |
| 600 | Medium, tablet portrait | List table clips Closes and hides Access (H3). |
| 840 | Expanded, sidebar inline | Same clip (H3). |
| 1200 | Large, laptop | Pass. |
| 1600 | Extra-large, desktop | Pass. |
| 2560 | Ultrawide | Content stretches without a cap (M7). |
| 640 at 2× | 200% zoom of 1280 | Pass on every route. |
| 1000×420, 640×320 | Short windows | Sidebar scrolls, drawer usable. |

Regions that scroll sideways inside themselves, all tables, which the design system allows: data table (320 to 840), list table (600, 840), permissions table and item preview (320), skeleton table (320). None shows a scroll hint.

### Typography

- Sizes in use: 11, 12, 13, 16, 18px on application screens. 12px is the default body size and 11px is used for badges, group labels, and access marks. This is the project's recorded compact scale; it is small for a phone, and see M14.
- No text below 11px was found.
- Truncated text found by measurement: breadcrumb levels at 375px (ellipsis, no tooltip), sidebar labels, account name and email. All use ellipsis.
- Long unbroken text wraps correctly in toasts, dialogs, cards, and the form-owner list. It does not wrap in table cells (H2).

### Accessibility summary

| Area | Result |
| --- | --- |
| axe, default theme, light and dark | Clean on 21 of 24 routes. The editor fails `target-size` (H6). The two blank URLs that were swept fail `page-has-heading-one` (H1). |
| axe, `prefers-contrast: more` | `color-contrast` fails on every route for the selected sidebar item (H4). |
| Forced colors | Usable. Selected sidebar item not indicated (M8). |
| Keyboard operability | Every control reached and operated. No keyboard trap. |
| Focus visibility | An indicator was detected on every tab stop at 1200px except text fields and selects, whose ring is drawn on the field outline. Those were spot-checked in screenshots. |
| Focus order and return | Fails after five actions (H5). |
| Names and roles | No unnamed tab stop on any route. Alert dialogs lack a description (M13). |
| Live regions | Result counts and toasts are announced politely. Column reorder is not (M15). |
| Forms | Labels bound, errors in text and tied by `aria-describedby`, required marked. Summary links partly broken (M3). |
| Target size | 24px minimum met except H6 and the breadcrumb (M11). |
| Timing | Toasts auto-close in 4 or 6 seconds (M9). |
| Reduced motion | Honoured for the navigation drawer (measured). Other animations were not measured. |
| Bypass blocks | Landmarks only, no skip link (L4). |

### Not checked

- A real screen reader (NVDA, VoiceOver, TalkBack). Roles, names, and live regions were read from the DOM only.
- Real phones and tablets. Touch was emulated, so M14 and the touch part of M11 are risks, not observations.
- Firefox and Safari. Everything ran in Chrome.
- Browser text-size settings and the WCAG 1.4.12 text-spacing override. Zoom was tested at 200% only.
- Right-to-left layout.
- Drag and drop with a real pointer for column reordering. The keyboard path was tested.
- Contrast of text over the card image, and of each color pair on the Color page, beyond what axe measures.
- Performance.

---

## 6. Evidence index

| File | Shows |
| --- | --- |
| `01-unknown-route-blank.png` | H1 |
| `02-long-name-hides-columns.png` | H2, 110-character names, table scrolled |
| `03-unbroken-name-and-toast-over-actions.png` | H2, M9 |
| `04-list-840-closes-clipped.png`, `05-list-600-closes-clipped.png` | H3 |
| `06-more-contrast-selected-nav.png` | H4 |
| `07-forced-colors-no-selected-nav.png` | M8 |
| `08-ultrawide-2560-stretched.png` | M7 |
| `09-collapsed-sidebar-no-current.png` | M6 |
| `10-editor-error-summary.png` | Validation summary |
| `11-editor-unvisited-steps-ticked.png` | M12 |
| `12-editor-320-item-display.png` | Editor at 320px |
| `13-editor-save-bar-mid-page.png` | L10 |
| `14-list-320-cards.png` | List as cards |
| `15-toast-320-covers-top-bar.png` | M9 |
| `16-list-loading-skeleton.png` | Loading state, L5 |
| `17-list-missing-data.png` | Missing data, L12 |
| `18-list-dark.png` | Dark theme |
| `19-data-table-320.png` | Table at 320px |
| `20-permissions-dialog.png` | Edit permissions dialog |
| `21-mobile-nav-user-menu-320.png` | Drawer and account menu at 320px |

The full set of 600 sweep screenshots and the raw measurements were written to a temporary folder and are not part of the repository.

---

## 7. Recommendations and priorities

### Priority 1: before release

1. **H2, H3 — make the list table robust.** Let the name cell wrap or truncate with a tooltip, and give the sticky column a maximum width. Decide which columns the table shows between 600 and 1000px, or switch to cards for longer, so no column is cut mid-value. Add an edge shadow when the region can scroll.
2. **H1 — add a not-found route.** A wildcard route with a heading, a sentence, and a link home. Redirect `/components` and `/foundations` to their first page.
3. **H5 — restore focus.** After a dialog opened from a menu closes, send focus to the row's ⋮ button. After "Clear filters", send it to the search field. After choosing or changing the type, send it to the first step header or the picker heading.
4. **H4 — fix the selected fill under high contrast.** Pair the selected container with its own on-color in the high-contrast overrides, then re-run axe with `prefers-contrast: more`.
5. **H6 — give the select trigger a 24px target.** Extend the trigger's hit area to the field height, or separate it from the inline actions.
6. **M10 — set limits.** Maximum lengths with counters on name, code, and description; an allowed pattern for the code; a range and step for amounts.

### Priority 2: next

7. **M1** — keep history correct when a navigation is cancelled (the router's computed resolution for cancelled navigations).
8. **M2** — keep search, filter, sort, and page in the URL query.
9. **M3** — move focus to the field after the target step has rendered, including selects and the radio group.
10. **M4** — make the form name a link to its editor.
11. **M6, M8** — mark the parent item as current in the collapsed rail, and give the selected item a `Highlight` fill or border in forced colors.
12. **M7** — apply the 1600px and 840px page caps from the design system.
13. **M13** — point `aria-describedby` at the message in the confirm dialog.
14. **M12** — show a neutral state for optional steps not yet visited, and mark the form dirty only after a real change.

### Priority 3: decisions and polish

15. **M9** — an owner's decision: keep 6 seconds for errors that carry an instruction, or keep those on the page. Consider a keyboard way to pause plain toasts.
16. **M11, M14** — test the compact density on real phones. Consider 16px field text and density 0 on coarse pointers, which the design system already allows for touch-first screens.
17. **M5** — remove or wire the stub controls before release.
18. **M15, L1 to L14** — as listed.

### Suggested regression checks

- Add a long-name and a 500-row fixture to the list page's checks, so H2 cannot return.
- Add `prefers-contrast: more` and forced-colors passes to the default `ui-check` run for shell changes; the sweep found H4 and M8 only there.
- Add an assertion that `document.activeElement` is not `body` after each dialog closes.

---

## 8. Resolution

Worked through on 2026-12-26, after the audit. Sections 1 to 7 describe the application as it was audited and are left as written.

**Result:** 27 of the 35 findings are fixed. 3 are partly fixed. 5 are not changed, because each contradicts a decision that is recorded in the design system.

### High

| ID | Status | What was done |
| --- | --- | --- |
| H1 | Fixed | A wildcard route shows a "Page not found" page with a title, a heading, and a way back. `/components`, `/components/form-field`, and `/foundations` redirect to their first page. [after](./ui-ux-stress-test-2026-12-26/after-01-not-found.png) |
| H2 | Fixed | The name and the code are one line, truncated at a maximum width, with the full text in a tooltip that opens on hover and on keyboard focus. The pinned column can no longer outgrow the table. Names are limited to 100 characters (M10). [after](./ui-ux-stress-test-2026-12-26/after-02-long-names-truncated.png), [tooltip](./ui-ux-stress-test-2026-12-26/after-02b-truncation-tooltip.png) |
| H3 | Fixed | Columns give way before the table scrolls: Access is dropped below a 55rem pane and Type below 42rem, by container query, and the Access legend is hidden with its column. No value is cut at 600, 700, 840, 1000, or 1200px. A pinned column now draws an edge when something is scrolled under it. [840](./ui-ux-stress-test-2026-12-26/after-04-list-840.png), [600](./ui-ux-stress-test-2026-12-26/after-05-list-600.png) |
| H4 | Fixed | Under `prefers-contrast: more` the selected fill is `secondary-container` at full strength. axe is clean in high contrast, light and dark. [after](./ui-ux-stress-test-2026-12-26/after-06-more-contrast.png) |
| H5 | Fixed | Dialogs opened from a row menu return focus to that row's actions button. After a successful delete focus goes to the page heading. "Clear filters" moves focus to the search field. Choosing a type moves focus to the first step, and changing the type moves it to the picker's heading. |
| H6 | Fixed | The select trigger is 24px high. axe is clean on the editor in every step that was opened. |

### Medium

| ID | Status | What was done |
| --- | --- | --- |
| M1 | Fixed | The router restores the history position when a navigation is cancelled. Back, "Keep editing", Back asks again instead of leaving the application. |
| M2 | Fixed | Search, type, sort, page, and page size are kept in the URL query. They survive Back from the editor and a reload, and a page number past the end shows the last page. |
| M3 | Fixed | Every link in the validation summary opens its step and moves focus to the field: text fields, selects, the radio group, and the permissions table. |
| M4 | Not changed | The name as a link was tried and reverted at the product owner's request, and that is recorded in the Tables guideline. |
| M5 | Partly fixed | Profile, Settings, and Sign out now answer with a toast that says the feature is not part of this prototype. The features themselves do not exist. |
| M6 | Fixed | In the collapsed rail the parent of the current page takes the selected fill. [after](./ui-ux-stress-test-2026-12-26/after-09-collapsed-current-parent.png) |
| M7 | Not changed | Caps of 1600px for every page and 840px for the form editor were added, and both were removed at the product owner's request. A page uses the full width of the content area, and that is now recorded as a deviation in `responsive-layout.md`. |
| M8 | Fixed | In forced-colors mode the selected item, and the current parent in the collapsed rail, are `Highlight` with `HighlightText`. |
| M9 | Not changed | Duration and position of toasts are recorded product-owner decisions. A keyboard way to pause a plain toast needs a design: the toast container is the last element of the page, so making a toast focusable would not make it reachable in six seconds. |
| M10 | Fixed | Name 100 characters, code 20 characters of letters, numbers, hyphens, and underscores, description 1000 characters with a counter, amounts up to 1,000,000 with two decimals. The clone dialog has the same limits. **These numbers are assumptions** and should be checked against the real rules. |
| M11 | Partly fixed | The breadcrumb's home link and ellipsis button are 26px targets. The 28px menu rows on touch are the recorded density and are not changed. |
| M12 | Fixed | On a new form a step shows a tick only after it has been opened or the form has been submitted. Choosing a type no longer marks the form as changed. [after](./ui-ux-stress-test-2026-12-26/after-11-editor-new-steps.png) |
| M13 | Fixed | Every confirm dialog has `aria-describedby` pointing at its message. |
| M14 | Fixed, not verified | On iOS only, field text is 16px. It could not be checked on a device. |
| M15 | Fixed | The handle's tooltip is "Reorder" and the column's name, and a move is announced: "Serial number moved to position 2 of 5". |

### Low

| ID | Status | What was done |
| --- | --- | --- |
| L1 | Fixed | Titles read "Button · Oak Soe Aung". The editor's title and breadcrumb take the form's name once it has loaded. |
| L2 | Fixed | The collapsed state is remembered. |
| L3 | Fixed | Scroll position is restored on Back and Forward. A page that loads its content after the navigation, such as the list, can only restore as far as it is tall at that moment. |
| L4 | Fixed | A "Skip to content" link is the first tab stop. |
| L5 | Fixed | The paginator is hidden, and keeps its space, during the first load. |
| L6 | Partly fixed | The default order now sorts names numerically. It still has no label; the Tables guideline keeps describing text out by default. |
| L7 | Fixed | The legend ends with "A filled letter is allowed." Tooltips also open on a long press, which is Angular Material's default. |
| L8 | Not changed | A "Time zone" line was added and then removed at the product owner's request. A time is shown only when it is not the implied one, which is the recorded rule. |
| L9 | Not changed | The tree is a recorded decision. |
| L10 | Fixed | The page fills the content area, so the Save bar rests at the bottom of the window on a short step. |
| L11 | Fixed | While a save is in flight the steps are inert and "Unsaved changes" is hidden. |
| L12 | Fixed | A form with no name is listed as "Untitled form". |
| L13 | Fixed | Save responds to Cmd+S as well as Ctrl+S. |
| L14 | Fixed | The outdated row is removed from the README. |

### Also fixed

- A skipped heading level inside the editor's steps (`h1` to `h3`), which axe reports only when a step with a sub-heading is open. The first sweep never opened one.
- After a failed submit, the clone dialog moves focus to the first invalid field.
- The data table, skeleton table, permissions table, and item preview fade at the trailing edge while there is more to scroll to. [after](./ui-ux-stress-test-2026-12-26/after-19-data-table-320-scroll-hint.png)

### Verification

- `npm run lint` and `npx ng build --configuration development` pass.
- The `ui-check` script passes on `/submission-forms`, `/submission-forms/new`, `/submission-forms/sf-007`, and an unknown URL: no sideways scroll, no axe violation, every tab stop named.
- Each fix was exercised with the same scripted scenarios that found it.
- A regression pass loaded all 24 routes at 320, 1200, and 2560px in light, at 1200px in dark, and at 1200px with `prefers-contrast: more`: 120 passes with no sideways scroll, no axe violation, no console error, and one `h1` on every page. It ran while the 1600px cap was still in place. The full 17-configuration sweep of the audit was not repeated.
- Not re-checked after the fixes: forced colors beyond the list and one component page, the hands-on pass in Chrome, and every item under "Not checked" in section 5.
- The decisions are recorded in `docs/design-system/`: color system, typography, responsive layout, accessibility, design tokens, and the component guidelines for tables, sidebar, breadcrumb, dialogs, stepper, select, and reorderable lists.
