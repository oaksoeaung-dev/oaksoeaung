# Typography

The type scale, the fonts, and the rules for choosing, setting, wrapping, and scaling text.

Source labels are defined in the [README](./README.md#source-labels). M3 gives type sizes in sp. On the web 16sp equals 1rem. Tables show px at the browser's default font size next to the rem value the token holds.

Related: [color-system.md](./color-system.md) for text color, [spacing-and-density.md](./spacing-and-density.md#5-vertical-rhythm) for spacing between text blocks, [accessibility.md](./accessibility.md).

---

## 1. What the type system is

**[M3]** The type scale is a fixed set of text styles. It has five roles (display, headline, title, body, label), each in three sizes (large, medium, small), which gives fifteen baseline styles. M3 Expressive added an emphasized form of each, for thirty in total. A style sets font, weight, size, line height, and tracking together.

**Why it exists.** A reader understands a screen by comparing text: what is bigger, what is bolder, what repeats. If sizes are picked one at a time, those comparisons stop meaning anything. A scale makes "this is a section title" one decision, made once.

**When to use it.** For every piece of text in the interface.

**When not to.** Never set font size, line height, or tracking separately from a style. The one exception M3 describes is an editorial treatment: a standalone, type-driven moment with a custom size, which must get its own token (section 9.3).

No product uses all the styles. M3 expects a product to choose the subset that gives it a clear hierarchy.

---

## 2. Font families

### 2.1 Reference tokens [M3]

| M3 token | Value | Used for |
| --- | --- | --- |
| `md.ref.typeface.brand` | Roboto | Larger styles (display, headline), where expression matters |
| `md.ref.typeface.plain` | Roboto | Smaller styles (body, label), where readability matters |
| `md.ref.typeface.weight-regular` | 400 | |
| `md.ref.typeface.weight-medium` | 500 | |
| `md.ref.typeface.weight-semibold` | 600 | |
| `md.ref.typeface.weight-bold` | 700 | |

Static Roboto is the default for every M3 component. Variable fonts such as Roboto Flex can be used but are not yet part of the M3 type scale. Roboto Mono suits code and aligned numbers, Roboto Serif long reading, and Noto Sans is the fallback for scripts Roboto does not cover.

### 2.2 In Angular Material [AM]

The families and weights are the `typography` configuration of `mat.theme`. They are Sass values, not CSS variables.

| Configuration key | Default | Feeds |
| --- | --- | --- |
| `plain-family` | `Roboto, sans-serif` when omitted from a map. A bare string is used exactly as given. | Body, label, title medium, title small |
| `brand-family` | Same as `plain-family` | Display, headline, title large |
| `regular-weight` | 400 | Display, headline, title large, body |
| `medium-weight` | 500 | Title medium, title small, label |
| `bold-weight` | 700 | `label-large-weight-prominent`, `label-medium-weight-prominent` |

Angular Material has no semibold weight and no emphasized type tokens beyond the two prominent label weights.

### 2.3 In this project [Project]

- Typeface: **Roboto** for both brand and plain, at weights 400, 500, and 700. These three weights, and no others, must be loaded.
- `src/index.html` loads exactly these three weights.
- Declare the family with a generic fallback so text renders before the font loads and when it fails to: `plain-family: (Roboto, sans-serif)`. Passing the bare string `Roboto` emits no fallback.
- A brand typeface may replace `brand-family` later. It changes display, headline, and title large only, which is the purpose of the split.
- Monospace text (code, identifiers) uses the browser's `ui-monospace` stack through one extension token, `--oem-sys-typeface-mono`. It keeps the size, line height, and color of the style around it.
- Changing a typeface **[M3]**: adjust line height and tracking for the new font, and avoid changing type sizes, because sizes drive how components render and reflow.

---

## 3. The type scale

### 3.1 Baseline styles

Values are identical in M3 and Angular Material. The M3 token is `md.sys.typescale.<style>`. The Angular Material token is `--mat-sys-<style>`. This project replaces nine of the sizes with smaller ones: see section 3.3. The table below is the baseline they are measured against.

| Style | Token | Weight | Size | Line height | Tracking | Family |
| --- | --- | --- | --- | --- | --- | --- |
| Display large | `--mat-sys-display-large` | 400 | 57px (3.562rem) | 64px (4rem) | -0.25px (-0.016rem) | Brand |
| Display medium | `--mat-sys-display-medium` | 400 | 45px (2.812rem) | 52px (3.25rem) | 0 | Brand |
| Display small | `--mat-sys-display-small` | 400 | 36px (2.25rem) | 44px (2.75rem) | 0 | Brand |
| Headline large | `--mat-sys-headline-large` | 400 | 32px (2rem) | 40px (2.5rem) | 0 | Brand |
| Headline medium | `--mat-sys-headline-medium` | 400 | 28px (1.75rem) | 36px (2.25rem) | 0 | Brand |
| Headline small | `--mat-sys-headline-small` | 400 | 24px (1.5rem) | 32px (2rem) | 0 | Brand |
| Title large | `--mat-sys-title-large` | 400 | 22px (1.375rem) | 28px (1.75rem) | 0 | Brand |
| Title medium | `--mat-sys-title-medium` | 500 | 16px (1rem) | 24px (1.5rem) | 0.15px (0.009rem) | Plain |
| Title small | `--mat-sys-title-small` | 500 | 14px (0.875rem) | 20px (1.25rem) | 0.1px (0.006rem) | Plain |
| Body large | `--mat-sys-body-large` | 400 | 16px (1rem) | 24px (1.5rem) | 0.5px (0.031rem) | Plain |
| Body medium | `--mat-sys-body-medium` | 400 | 14px (0.875rem) | 20px (1.25rem) | 0.25px (0.016rem) | Plain |
| Body small | `--mat-sys-body-small` | 400 | 12px (0.75rem) | 16px (1rem) | 0.4px (0.025rem) | Plain |
| Label large | `--mat-sys-label-large` | 500 | 14px (0.875rem) | 20px (1.25rem) | 0.1px (0.006rem) | Plain |
| Label medium | `--mat-sys-label-medium` | 500 | 12px (0.75rem) | 16px (1rem) | 0.5px (0.031rem) | Plain |
| Label small | `--mat-sys-label-small` | 500 | 11px (0.688rem) | 16px (1rem) | 0.5px (0.031rem) | Plain |

**[M3]** The scale is built on a major second ratio (1.125) with 14 as its base size. The recommended line height is about 1.2 times the size for display, headline, and title, and about 1.5 times for body and label.

### 3.2 Tokens per style [AM]

Each style has a shorthand token and five part tokens.

| Token | Holds | Example for body large |
| --- | --- | --- |
| `--mat-sys-body-large` | A complete `font` shorthand | `400 1rem / 1.5rem Roboto, sans-serif` |
| `--mat-sys-body-large-font` | Family | `Roboto, sans-serif` |
| `--mat-sys-body-large-size` | Size | `1rem` |
| `--mat-sys-body-large-line-height` | Line height | `1.5rem` |
| `--mat-sys-body-large-weight` | Weight | `400` |
| `--mat-sys-body-large-tracking` | Letter spacing | `0.031rem` |

The `font` shorthand cannot carry letter spacing, so applying a style always takes two declarations:

```css
.summary {
  font: var(--mat-sys-body-large);
  letter-spacing: var(--mat-sys-body-large-tracking);
}
```

Two more tokens exist: `--mat-sys-label-large-weight-prominent` and `--mat-sys-label-medium-weight-prominent`, both 700.

That is 15 styles times 6 tokens, plus 2, for 92 typography tokens.

### 3.3 The compact scale of this project [Deviation]

The product owner asked on 2026-12-25 for a smaller, denser interface, after comparing it with the Supabase and Vercel dashboards. Measured in their own pages, Supabase sets most text at 12px and 13px with 13px headings, and Vercel sets it at 14px. The owner chose Supabase's sizes. This product is a data-heavy tool of the same kind, and at Material 3's sizes it showed fewer rows and fields in a window than either.

Nine styles are smaller than Material 3's. Weight, tracking, and family are unchanged. The display styles, body small, label medium, and label small keep their Material 3 values.

| Style | Material 3 | This project |
| --- | --- | --- |
| Headline large | 32px / 40px | 24px (1.5rem) / 32px (2rem) |
| Headline medium | 28px / 36px | 20px (1.25rem) / 28px (1.75rem) |
| Headline small | 24px / 32px | 18px (1.125rem) / 24px (1.5rem) |
| Title large | 22px / 28px | 16px (1rem) / 24px (1.5rem) |
| Title medium | 16px / 24px | 13px (0.8125rem) / 20px (1.25rem) |
| Title small | 14px / 20px | 12px (0.75rem) / 16px (1rem) |
| Body large | 16px / 24px | 13px (0.8125rem) / 20px (1.25rem) |
| Body medium | 14px / 20px | 12px (0.75rem) / 16px (1rem) |
| Label large | 14px / 20px | 12px (0.75rem) / 16px (1rem) |

- The default text of the interface, body medium, is 12px. Buttons, menu items, and table rows are 12px with it.
- **[Deviation]** On iOS the text inside a field is 16px (`--oem-sys-touch-field-text-size`), not 12px. Safari zooms the page when a field with smaller text takes focus. The rule is behind `@supports (-webkit-touch-callout: none)`, in `_form-field.scss` and for the search box of `app-select`, so no other browser is affected. Not verified on a device.
- Five styles now share 12px on a 16px line: body medium, body small, title small, label large, and label medium. They differ by weight only: body small takes the tracking of body medium, and label medium the tracking of label large, in the `$type-tracking` map beside the scale, so that a table header and its cells, or a field and its hint, are not spaced differently at the same size. Tell default text from supporting text by color (`on-surface` and `on-surface-variant`), and a label from a value by weight. Size no longer separates them.
- Body large and title medium are 13px. Use title medium for a section heading, and body large where a passage is read at length.
- Every line height is still a multiple of 4px, so the vertical rhythm in [spacing-and-density.md](./spacing-and-density.md#5-vertical-rhythm) holds.
- The smallest text is still label small at 11px. Nothing was made smaller than Material 3's smallest style.
- The sizes are set once, in the `$type-scale` map of `src/theme/material/material-theme.scss`, which passes the shorthand, the size, and the line height of each style to `mat.theme-overrides`. Change a size there and nowhere else.
- Where this file or another names a style, the style is meant, not Material 3's pixel size for it.

---

## 4. Which style to use

### 4.1 Roles [M3]

| Role | Purpose | Guidance |
| --- | --- | --- |
| **Display** | The largest text on screen. Short, important text or numerals. | Works best on large screens. Never for long text. |
| **Headline** | Short, high-emphasis text that marks a primary passage or an important region. | Suited to smaller screens where display is too large. Example: a dialog headline. |
| **Title** | Medium-emphasis text that stays short and divides secondary passages or regions. | Examples: an app bar title, a category header. |
| **Body** | Longer passages of text. | No decorative or expressive fonts. |
| **Label** | Small, utilitarian text inside components, and very small text such as captions. | Buttons use label large. Examples: a timecode, a navigation destination. |

### 4.2 Usage in this project [Project]

| Content | Style |
| --- | --- |
| Hero numerals, a marketing or empty-state statement on a large screen | Display small, medium, or large |
| Page title in an expanded or larger window | Headline small or medium |
| Page title in a compact window, app bar title | Title large |
| Dialog headline | Headline small |
| Section heading inside a page | Title large or title medium |
| Card title | Title medium |
| List group header, table header | Title small or label medium |
| Sidebar group label | Label small |
| Default text of the interface | **Body medium** |
| Long-form reading, introductory paragraph, form input text | Body large |
| Supporting text, captions, helper and error text under a field, metadata | Body small |
| Button, tab, chip, and menu labels | Label large |
| Navigation destinations, small tags | Label medium |
| Badges, overlines, the smallest annotations | Label small |

Rules:

- Body medium is the default and is set on `body`. An element needs a type style only when it differs from that.
- One screen normally needs five or six styles. If two neighboring sizes barely differ, use one of them. The exception is the Typography page under Foundations in the sidebar (`src/app/features/foundations/pages/typography-page/`), a specimen that shows all fifteen styles with their utility, token, and the size, line height, weight, and tracking read from the running theme. Its list of styles and uses is `src/app/features/foundations/type-scale.ts`: update it when section 3.3 or this table changes.
- Similar content uses the same style everywhere. A card title is the same style on every card.
- Do not use display or headline styles for text that wraps over more than two or three lines.
- Label small (11px) is the smallest text in the system. Use it sparingly and never for anything a user must read to complete a task.
- The style is chosen for appearance. The HTML element is chosen for meaning. A page's `h1` may look like title large in a compact window and headline medium in a large one, and it stays an `h1`. See [accessibility.md](./accessibility.md#3-structure-and-semantics).

### 4.3 Where Angular Material uses the styles [AM]

| Style | Angular Material uses it for |
| --- | --- |
| Headline small | Dialog headline |
| Title large | Card title, toolbar title |
| Title medium | Card subtitle, expansion panel header |
| Title small | Table header, option group label |
| Body large | List item text, select trigger |
| Body medium | Table row text, dialog supporting text |
| Body small | Form field subscript (hint and error), paginator |
| Label large | Buttons, chips, menu items |
| Label medium | Slider value label |
| Label small | Badge |

A custom component that sits beside these should match them.

---

## 5. Emphasized styles

**[M3]** Every baseline style has an emphasized form with the same size, line height, and tracking and a heavier weight. The token is `md.sys.typescale.emphasized.<style>`.

| Styles | Baseline weight | Emphasized weight |
| --- | --- | --- |
| Display, headline, title large, body (all sizes) | 400 | 500 |
| Title medium, title small | 500 | 700 |
| Label large, medium, small | 500 | 700 |

For the five styles in the last two rows, the M3 token table lists weight 700 and, for the variable font axis, `wght` 600. With static Roboto at 400, 500, and 700, the project uses 700.

When to use **[M3]**: selection, actions, headlines, and editorial moments. Specifically: selected list and menu items, primary action buttons, extended FABs, badges, unread items, key numbers. Components do not use emphasized styles by default.

When not to: as the general weight of the interface. Emphasis works only against a baseline.

**[AM]** Angular Material ships emphasized weight only for label large and label medium, as the two `-weight-prominent` tokens. M3 lists the web implementation of expressive typography as unavailable.

**[Project]** An emphasized style is the baseline style with its weight replaced:

```css
.nav-item[aria-current='page'] {
  font: var(--mat-sys-label-large);
  letter-spacing: var(--mat-sys-label-large-tracking);
  font-weight: var(--mat-sys-label-large-weight-prominent);
}

.stat__value {
  font: var(--mat-sys-headline-small);
  letter-spacing: var(--mat-sys-headline-small-tracking);
  font-weight: var(--mat-sys-label-large-weight);
}
```

The medium weight is read from `--mat-sys-label-large-weight` (500) and the bold weight from `--mat-sys-label-large-weight-prominent` (700), so the values follow the theme's weight configuration. Do not write `500` or `700`.

---

## 6. Setting text

### 6.1 Weight

- Weights come only from the style, from its emphasized form (section 5), or from emphasis inside a passage (`<strong>` at the bold weight).
- Do not use weight alone to mark something important. Pair it with position, size, or color.
- Italic is for citations and titles of works inside running text, not for emphasis of interface text.

### 6.2 Line length and alignment

- **[M3]** Keep lines at 40 to 60 characters, by adjusting margins and type style across breakpoints.
- **[Project]** Limit running text with `max-inline-size: 60ch`. Align text to the start. Center only short, standalone text such as an empty-state message. Do not justify.

### 6.3 Numbers [M3]

Use tabular (monospaced) figures in tables and for values that change often, such as clocks and counters, so that digits do not shift the layout. In CSS: `font-variant-numeric: tabular-nums`. Align numeric columns to the end.

### 6.4 Links [M3]

A link on a surface uses the primary color, or tertiary for a less prominent link, and must also be underlined. Color alone is not enough.

### 6.5 Case

**[Project]** Sentence case for all interface text, including buttons, titles, and labels. No all-caps styling. Angular Material applies no text transform to button labels by default.

### 6.6 Language height [M3]

Scripts differ in height. M3 groups them: small (Latin except Vietnamese, Cyrillic, Greek, Hebrew), medium at about 7% taller (Arabic, Chinese, Japanese, Korean, Hindi, Thai, Vietnamese, and most others), large at about 30% taller (Burmese, Telugu), and extra large at about 100% taller (Nastaliq). Line height should adapt to the language, and components with vertical padding adapt with it, while fixed-height components may clip.

**[Project]** This product currently targets Latin-script languages and keeps the token line heights. Because text containers never have a fixed height (section 7.2), adding a taller script later means changing line-height tokens for that locale, not redesigning components. Record that change here when a non-Latin locale is added.

---

## 7. Responsive typography, wrapping, and truncation

### 7.1 Type across breakpoints

**[M3]** M3 does not scale the type tokens by breakpoint. It describes roles by screen size instead: display works best on large screens, headline suits smaller screens.

**[Project]**

- Token values are the same at every breakpoint. Do not redefine a type token inside a media query, and do not use fluid sizing (`clamp()` with viewport units) on a type token.
- Type adapts by **choosing a different style** at a larger breakpoint. A page title is title large in compact and medium windows and headline small from expanded.
- Only the page title and display-level text change style across breakpoints. Body, label, and component text do not.

```css
.page-title {
  font: var(--mat-sys-title-large);
  letter-spacing: var(--mat-sys-title-large-tracking);
}

@media (min-width: 52.5rem) {
  .page-title {
    font: var(--mat-sys-headline-small);
    letter-spacing: var(--mat-sys-headline-small-tracking);
  }
}
```

### 7.2 Wrapping and truncation [M3]

- Content, meaning, and function must survive a change in the user's type settings. Designs must hold at any viewport size and zoom level.
- **Wrap** when the text is critical, needed for understanding, or when there is room. If it still does not fit, give a way to see the rest.
- Use flexible containers. Do not limit text size to make it fit.
- **Truncate with an ellipsis only if the full text is available** through a tooltip or a link. An ellipsis with no way to read the rest is not accessible.

**[Project]**

| Text | Behavior |
| --- | --- |
| Body text, descriptions, error messages, field labels | Wrap. Never truncate. |
| Button labels | Keep short enough to fit on one line. If a label must wrap in a compact window, the button grows taller. Never truncate. |
| Titles in cards and list items | Wrap up to two lines, then truncate, with the full text available on the detail view |
| Table cells, navigation labels, tabs, chips | One line, truncated, with the full text in a tooltip that also opens on keyboard focus |
| Identifiers, emails, URLs | Allow breaking anywhere (`overflow-wrap: anywhere`) rather than overflowing |

- Never give an element that holds text a fixed `height`. Use `min-height`.
- `body` sets `overflow-wrap: break-word` in `src/theme/base/document.css`, so one very long word breaks instead of leaving its container. It only applies where the container can shrink: a flex or grid child that holds text still needs `min-inline-size: 0`.
- A flex or grid child that holds truncating text needs `min-inline-size: 0`, or it will not shrink.

```css
.cell-text {
  min-inline-size: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card-title {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  overflow: hidden;
}
```

---

## 8. Accessibility

- **Contrast [M3].** Small text needs at least 4.5:1 against its background. Large text needs at least 3:1. Large text is 18pt (24px) and above at regular weight, or 14pt (about 18.7px) and above at bold. Using the color role pairs in [color-system.md](./color-system.md#4-color-roles) meets this.
- **Default text color [M3].** `on-surface`. `on-surface-variant` is the lower-emphasis alternative.
- **Resizing [M3].** The interface must support text enlarged to at least 200%. Text and line height scale together, containers grow, layouts reflow, and scrolling stays in one direction. Components without text, such as checkboxes and progress indicators, do not resize. For components that cannot grow (app bar, navigation bar, navigation rail, fixed tabs), M3 suggests a tooltip showing the enlarged text.
- **Units [AM].** Type tokens are in rem, so they follow the user's browser font size. Never set a font size in px.
- **Text spacing.** Content must survive the WCAG 1.4.12 text-spacing overrides. See [spacing-and-density.md](./spacing-and-density.md#7-accessibility).
- **Headings.** Heading levels follow the content hierarchy, not the visual style: one `h1`, no skipped levels.
- **Minimum size [Project].** No text below 11px (label small). M3 states no minimum.
- **Text in images.** Do not put essential text in an image. See [iconography-and-imagery.md](./iconography-and-imagery.md#8-alternative-text).

---

## 9. Tokens and examples

### 9.1 Applying a style

```css
.card__title {
  font: var(--mat-sys-title-medium);
  letter-spacing: var(--mat-sys-title-medium-tracking);
  color: var(--mat-sys-on-surface);
}

.card__meta {
  font: var(--mat-sys-body-small);
  letter-spacing: var(--mat-sys-body-small-tracking);
  color: var(--mat-sys-on-surface-variant);
}
```

Angular Material also offers utility classes through `mat.system-classes()`: `mat-font-display-lg`, `mat-font-headline-md`, `mat-font-title-sm`, `mat-font-body-md`, `mat-font-label-lg`, and so on, for all fifteen styles. Each sets `font` and `letter-spacing`.

### 9.2 Changing the scale

- A different typeface or weight set: the `typography` configuration of `mat.theme`. See [theming.md](./theming.md#31-configuration-keys-am).
- One style app-wide: `mat.theme-overrides`. The shorthand and its parts are separate keys and must be changed together.

```scss
@include mat.theme-overrides(
  (
    title-large: 500 1.375rem / 1.75rem Roboto,
    title-large-weight: 500,
  )
);
```

### 9.3 Editorial treatments [M3]

A type-driven moment that departs from the scale: a celebration, a large quoted figure, a bespoke feature. M3's rules: create a token for it, match the tone to the task, do not mix clashing styles in one layout, and do not use it in labels or to simply present information.

**[Project]** An editorial size is a component token of the component that owns it, for example `--oem-hero-headline-text-size`. It is never an inline value. See [design-tokens.md](./design-tokens.md#6-component-tokens).

---

## 10. Do and do not

| Do | Do not |
| --- | --- |
| Apply one type style per text element | Set size, line height, or tracking separately |
| Apply `font` and `letter-spacing` together | Forget the tracking token |
| Choose a different style at a larger breakpoint | Scale a token with the viewport |
| Use the emphasized weight for selection and key actions | Make everything medium weight |
| Wrap text, and truncate only when the full text is reachable | Truncate with no way to read the rest |
| Use tabular figures for changing numbers and table columns | Let digits shift the layout |
| Underline links | Mark links with color only |
| Pick heading levels by structure | Pick heading levels by size |

---

## Not verified

- **Line length, paragraph spacing, and text alignment** are not stated on the M3 typography pages. The 40 to 60 character line length comes from the M3 breakpoints page. Alignment and paragraph spacing rules here are project conventions.
- **Type by breakpoint.** M3 publishes no breakpoint-specific type sizes. Section 7.1 is a project convention.
- **Minimum font size.** Not stated by M3.
- **Emphasized weight of title medium, title small, and labels.** The M3 token table gives 700 for the weight token and 600 for the variable `wght` axis token.
- **Tracking unit.** M3's type page labels the unit conversion inconsistently. The rem values in this file are what Angular Material emits.
- **Semibold (600).** Defined as an M3 reference weight. Not configurable in Angular Material and not loaded in this project.

## References

- Typography overview: https://m3.material.io/styles/typography/overview
- Fonts: https://m3.material.io/styles/typography/fonts
- Type scale and tokens: https://m3.material.io/styles/typography/type-scale-tokens
- Applying type: https://m3.material.io/styles/typography/applying-type
- Editorial treatments: https://m3.material.io/styles/typography/editorial-treatments
- Text resizing: https://m3.material.io/foundations/writing/text-resizing
- Text truncation: https://m3.material.io/foundations/writing/text-truncation
- Color and contrast: https://m3.material.io/foundations/designing/color-contrast
- Angular Material, Theming your components (Typography): https://material.angular.dev/guide/theming-your-components#typography
