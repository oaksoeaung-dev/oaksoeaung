# Iconography and Imagery

Icon sizes, styles, alignment, and color, and the rules for images, illustration, and text alternatives.

Source labels are defined in the [README](./README.md#source-labels).

Related: [color-system.md](./color-system.md), [accessibility.md](./accessibility.md), [shape-system.md](./shape-system.md), [component-guidelines.md](./component-guidelines.md).

---

## 1. What icons and images are for

**Icons** stand for an action, an object, or a status in a small space. They work when their meaning is familiar and fail when the user has to guess. **Images** show content: a product, a person, a place, data. **Illustrations** explain or set tone where there is no content to show, as in an empty state.

**When to use an icon.** For a common action or object with a widely understood symbol, as a companion to a text label, or to mark a status.

**When not to.** For an abstract or product-specific concept without a label. M3: use labels for abstract symbols, be cautious with unlabeled icons, and make sure the meaning is unambiguous. An icon nobody recognizes is decoration that costs attention.

---

## 2. The icon set

### 2.1 Material Symbols [M3]

For reference. The project does not use this set (section 2.2).

Material Symbols is M3's default icon set, delivered as a variable font. The older Material Icons set remains available without variable axes.

| Style | Suits |
| --- | --- |
| Outlined | Dense interfaces |
| Rounded | Heavier type and brands with curved shapes |
| Sharp | Crisp, rectangular brands |

Four variable axes:

| Axis | Range | Default | Use |
| --- | --- | --- | --- |
| Weight | 100 to 700 | 400 (regular) | Stroke thickness. Match the weight of the adjacent text. Do not mix weights. At 24px do not go below 200. |
| Fill | 0 to 1 | 0 | 1 is fully filled. Conveys a state change, such as an unselected and a selected navigation item. |
| Grade | Fine adjustment | 0 for a dark icon on a light background | Thickness changes smaller than a weight step. M3 suggests -25 for a light icon on a dark background, and a positive grade for emphasis. |
| Optical size | 20 to 48 | Matches the rendered size | Adjusts stroke for the size at which the icon is drawn |

### 2.2 In this project [Project]

**[Deviation] The icon set is Hugeicons, not Material Symbols.** The project owner chose it on 2026-12-24. Material 3's guidance on size, alignment, color, and accessibility in this file still applies. Its guidance on the Material Symbols font axes (section 2.1) does not, and is kept for reference only.

- **Packages:** `@hugeicons/angular` for the component and `@hugeicons/core-free-icons` for the icons. This is the free pack, in the stroke rounded style.
- **Usage:** import each icon by name and pass it to the component. Do not use `import *` on the icon package, which would defeat tree shaking.

```ts
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Home01Icon } from '@hugeicons/core-free-icons';
```

```html
<hugeicons-icon [icon]="homeIcon" class="size-5" aria-hidden="true" />
```

- **One set, one style.** Do not use `mat-icon`, Material Symbols, another icon font, or hand-drawn inline SVG icons beside it. No icon font is loaded.
- **Color:** leave the `color` input at its default of `currentColor`, so the icon takes the color of the text around it.
- **Size:** set it with a size utility in `class`, which the component passes to its `svg`: `size-5` for 20px, `size-6` for 24px. The default without a class is 24px. Do not use the `size` input, which writes a pixel value into the template.
- **Stroke:** do not set the `strokeWidth` input. Each icon carries its own stroke width of 1.5, and overriding it for some icons makes the set uneven.
- **Selection:** the free pack has stroke icons only, so there is no filled form to switch to. A selected item is marked by its container color and the prominent type weight, not by a different icon.
- **Inside an Angular Material icon button:** do not size the icon. The button sizes any `svg` inside it from its own token, which is 14px in this project.
- **Inside a labelled button or a FAB:** add the `matButtonIcon` attribute to the icon and nothing else: `<hugeicons-icon matButtonIcon [icon]="editIcon" aria-hidden="true" />`. The theme sizes and spaces it. Add `iconPositionEnd` for a trailing icon. Without `matButtonIcon` the icon lands inside the label, where it gets no spacing and sits above center.
- **Inside a form field:** add `matIconPrefix` or `matIconSuffix` to the icon and nothing else. The theme sizes it at 14px and spaces it. An icon button in a field is 24px with a 14px icon, smaller than the 28px icon button elsewhere.
- **No margin or padding utilities on the icon.** The component copies its `class` onto the inner `svg`, so `mx-3` is applied twice and can squeeze the `svg` to no width. Size and display utilities are safe. For space around an icon, use the parent's `gap`, or a theme rule as buttons and form fields do.
- **Accessibility:** the component adds no accessible name and does not hide itself. Add `aria-hidden="true"` to a decorative icon, and name the control that holds it.
- **Icons that are not in the set** (a product logo, a domain-specific symbol) are drawn on a 24px grid with a 1.5px stroke to match, and delivered as SVG with `currentColor`. The product logo is `public/images/logo.svg`. The sidebar header shows it as a mask, so it takes its color from the theme.

---

## 3. Icon sizes

### 3.1 Sizes [M3]

| Size | Use |
| --- | --- |
| 20px | Desktop and dense layouts |
| **24px** | The standard size |
| 40px | With display or headline type, and on larger screens |
| 48px | With display or headline type, and to highlight a primary action |

The optical size should match the rendered size.

Sizes M3 specifies inside components:

| Component | Icon size |
| --- | --- |
| Buttons, small and extra small | 20px |
| Icon buttons, small | 24px in a 40px container |
| FAB | 24px |
| Chips | 18px. Avatar 24px. |
| Navigation bar and rail items | 24px |
| List items | 24px (20px in the Expressive list) |
| Text field leading and trailing icons | 24px |
| Menu items | 24px baseline, 20px in the Expressive vertical menu |
| Switch | 16px |
| Checkbox | 18px |

### 3.2 In this project [Project]

| Size | Use |
| --- | --- |
| 12px | Inside badges, beside the 11px label |
| 14px | Inside a control, beside 12px text: labelled buttons, icon buttons, icons and icon buttons in form fields, the select arrow, items in a menu and their submenu chevrons, the paginator's arrows, sidebar menu items and their chevrons, the breadcrumb, and the sort arrow of a table header |
| 16px | The status icon of a toast, and inside a FAB |
| 18px | Inside chips only |
| 20px | In dense rows, beside title text |
| 24px | Everywhere else. The default. |
| 40px, 48px | Beside display and headline text, in empty states, in feature highlights |

- No other icon size. An icon is not scaled to an arbitrary size to fit a layout.
- **[Project]** 14px is not a Material 3 size. It was added on 2026-12-25 with the smaller type scale. Measured in the Supabase dashboard, which the product owner gave as the reference, the icon in a 26px button is 14px, with or without a label, as are the icons in its fields and lists. The icons in its sidebar lists are 14px to 15px. Only its top bar and its icon-only navigation rail are larger, at 16px to 20px. The project uses 14px inside controls, in the sidebar, and in the top bar, so the sidebar toggle and the breadcrumb beside it match.
- **Icon beside text [M3]:** the icon has the same size as the text and the same optical weight. M3 suggests shifting the symbol's baseline down by about 11.5% of the text size. **[Project]** In practice, center the icon and the text on the cross axis of a flex row. An icon inline in body medium text is 16px, next to the 16px line height.
- An icon inside an Angular Material button, icon button, or FAB is sized by the theme. Do not size it yourself.

Target size is independent of icon size **[M3]**: a 24px icon has a 48px target by default. **[Project]** The project's icon button is 28px with a 14px icon, which is also its whole target. See [accessibility.md](./accessibility.md#6-target-size).

---

## 4. Icon alignment and spacing

- An icon sits on the leading side of its label, and mirrors to the other side in right-to-left layouts **[M3]**. A trailing icon is for a status, a disclosure arrow, or a remove action.
- Never put two icons in one button, and never stack an icon above a button label **[M3]**.
- Gap between an icon and its label:

  | Component | Gap [M3] |
  | --- | --- |
  | Button, small | 8px |
  | Button, extra small | 4px |
  | Chip | 4px in the Expressive specification, 8px in the baseline |
  | Navigation item, icon above label | 4px |
  | Navigation item, icon beside label | 8px |
  | List item | 12px |
  | Menu item | 12px |

  **[Project]** For a custom element, use `space100` (8px) between an icon and its label.
- An icon and its label stay grouped and centered together when a button changes width **[M3]**.
- Icons in a column (a list, a menu, a navigation rail) align on a shared vertical axis, in a fixed-width slot, so labels start at the same position whether or not a row has an icon.
- In a set of similar items, all have icons or none do **[M3, for navigation and tabs]**.

Directional icons in right-to-left layouts **[M3]**: mirror icons that show direction or progress (back, forward, send). Do not mirror clocks, circular progress and refresh icons, or media playback controls.

---

## 5. Icon color

M3's icon pages do not assign color roles. The roles come from each component's specification.

**[Project]**

- An icon takes the color of the text it accompanies. Icons are drawn with `currentColor`, so this happens by default.
- An icon on a surface, without its own emphasis, is `on-surface-variant`. A leading icon beside a primary label may be `on-surface`.
- An icon on a filled container takes that container's `on-` role.
- `primary` marks an active or selected icon, or an interactive one on a surface.
- `error` marks an error icon, always with text.
- Disabled icons are `on-surface` at 38%.
- An icon needed to understand or operate the interface has 3:1 contrast against its background **[M3]**.
- Do not color icons decoratively. Multi-color icons are not part of this system.

```css
.status__icon {
  color: var(--mat-sys-on-surface-variant);
}

.status--error .status__icon {
  color: var(--mat-sys-error);
}
```

---

## 6. Designing a custom icon [M3]

Rules for an icon the set does not have, so it matches the set.

| Property | Specification |
| --- | --- |
| Canvas | 24 by 24 px, designed at 100% scale |
| Live area | 20 by 20 px, with 2px of padding on every side. Content may reach into the padding for visual weight, never past the 24px edge. |
| Keyline shapes | Square 18 by 18 px. Circle 20px in diameter. Vertical rectangle 20px high by 16px wide. Horizontal rectangle 16px high by 20px wide. |
| Stroke | 2px, regular weight. Consistent throughout, with squared stroke ends. 1.5px is allowed for optical corrections. |
| Corner radius | 2px outside. In the outlined style, interior corners are square, and strokes of 2px or less are not rounded. |
| Alignment | On the pixel grid |

Principles: simple, bold, and consistent with the rest of the set. Face-forward: no tilt, no rotation, no depth. Not overly literal or complex, and not thin or organic.

---

## 7. Images

### 7.1 What M3 says

M3 has no dedicated guidance on photography, image aspect ratios, or image treatment. What it does state:

- Component specifications give sizes for media inside components (section 7.3).
- Shape can be used to crop photos and mask avatars. Decorative uses are the most flexible uses of shape.
- Avoid text and icons on images. If they are needed, ensure contrast with a translucent scrim or a bounding shape.
- Essential information in an image needs 4.5:1 for small text and 3:1 for large text. Decorative elements do not.
- Screen readers cannot read text embedded in an image.

Everything else in this section is a project convention.

### 7.2 Aspect ratios [Project]

Images sit in containers with a fixed aspect ratio, so the layout does not shift while they load.

| Ratio | Use |
| --- | --- |
| 1:1 | Avatars, thumbnails, product tiles |
| 4:3 | Photos in cards and lists |
| 3:2 | Photos where the subject needs width |
| 16:9 | Video, hero images, wide media |
| 2:1 and wider | Banners only |

- Use these ratios and no others. Mixed ratios in one grid look accidental.
- All items in one collection use the same ratio.
- Set the ratio with `aspect-ratio` on the container and fill it with `object-fit: cover`. Set `object-position` when the subject is off-center.
- Always provide `width` and `height` attributes, or an `aspect-ratio`, so the browser reserves the space.

### 7.3 Sizes inside components [M3]

| Element | Size |
| --- | --- |
| Avatar in a list item | 40px circle |
| Avatar in a chip | 24px circle |
| Avatar in an app bar or search bar | 30 to 32px |
| Leading image in a list item | 56 by 56 px. Square in the baseline list, 8px corners in the Expressive list. |
| Video thumbnail in a list item | 100 by 56 px or 114 by 64 px, 8px corners |
| Image in a text field's trailing slot | 24px high |

### 7.4 Placement and treatment [Project]

- **Shape.** An image takes a corner step from the shape scale: `full` for avatars, `small` for thumbnails, `medium` for media in cards. An image that fills its container to the edge is clipped by the container and has no radius of its own. See [shape-system.md](./shape-system.md#4-nested-shapes).
- **Avatars** of people and entities are circular. Other content is square or rectangular **[M3, for lists]**.
- **Placement.** Media goes at the top of a card or on its leading side, never between the title and its supporting text.
- **Text on an image** is avoided. When required, it sits in a solid container, or on a scrim of the `scrim` role, and its contrast is measured on the lightest part of the image.
- **No filters by default.** Images are shown as they are: no tints, no duotones, no shadows inside the image.
- **Dark mode.** Photos are not dimmed or inverted. Diagrams and illustrations with transparent backgrounds have a dark variant or use `currentColor`. A logo or screenshot with a white background gets a `surface-container-lowest` backing so it does not glare.
- **Loading.** Reserve the space, show a `surface-container-highest` placeholder, and fade the image in. Never let an image push content down when it arrives.
- **Failure.** A broken image shows a placeholder with an icon, and its alternative text still applies.
- **Performance.** Serve images at the size they are displayed, in a modern format, lazy-loaded below the fold. Static images in the application use Angular's `NgOptimizedImage`, which enforces dimensions and priority. See [implementation-guidelines.md](./implementation-guidelines.md).

---

## 8. Alternative text

### 8.1 Decorative or informative [M3]

The test: if removing the image loses no information, it is decorative. A decorative image needs no alternative text and no caption, and in HTML gets an empty `alt=""`. An informative image gets alternative text that describes its meaning.

| Image | Alternative text |
| --- | --- |
| Decorative: a flourish, a background, an icon beside its own label | `alt=""`, or `aria-hidden="true"` for an icon |
| Informative: a photo, a diagram, a chart | A description of its meaning in context |
| Functional: an image or icon that is a link or a button | The action or the destination, not the picture |
| Text in an image | The text itself. Avoid images of text. |

### 8.2 Writing it [M3]

- Describe meaning and context, not incidental detail. The same image can need different text in different places.
- Keep it short. M3's alt-text page recommends at most 140 characters, and its writing page says up to 125. **[Project]** Aim for 125 or fewer.
- Do not start with "image of" or "picture of". Do not use a file name.
- Do not repeat the caption. Stay consistent with its wording.
- Name the kind of image when that helps: chart, map, screenshot, diagram.

Charts **[M3]**: summarize the type of data and the reason for showing it. Give the takeaway and the key figures, not every point, and link to the source data. For complex visualizations, prefer an interactive chart, and provide the data as a table.

Video and motion **[M3]**: an informative animation needs alternative text that summarizes it. Long video uses a video description and captions.

### 8.3 Icons [Project]

| Icon | Markup |
| --- | --- |
| Beside a visible label that says the same thing | Hidden: `aria-hidden="true"` |
| The only content of a button or link | Hidden, and the control has an accessible name describing the action: `aria-label`, or visually hidden text |
| Conveys a status with no text | A text alternative, such as visually hidden text. Prefer adding visible text. |

- The name describes the action, not the picture: "Add to favorites", not "Heart" **[M3]**.
- **[M3]** An icon-only button on the web shows a tooltip on hover and focus that describes its action.
- **[M3]** Navigation items always have visible labels. Below 20px, complex icons and icons for key actions need a text label.
- `hugeicons-icon` is not hidden from assistive technology by default. Add `aria-hidden="true"`, and give an icon-only button its own label.

---

## 9. Illustration

M3 has no illustration guidelines. Its usability guidance mentions illustration only as one of the tactics for emphasis, to be used with restraint. **[Project]** conventions:

- **Purpose.** An illustration explains, orients, or softens a moment with no content: an empty state, onboarding, an error page, a success confirmation. It is not decoration for a screen that already has content.
- **One per screen**, at most. It supports the message and does not compete with the primary action.
- **Color.** Illustrations use the theme's color roles through CSS variables or `currentColor`, so they follow light, dark, and high-contrast schemes. An illustration with fixed colors needs a variant for each scheme.
- **Style.** One consistent style: the same stroke weight as the icon set, the same corner softness as the shape scale, flat fills, no gradients or drop shadows.
- **Size.** Scales with its container up to a maximum, and never forces scrolling in a compact window. In an empty state it is followed by a headline, one sentence, and one action.
- **Format.** SVG, inline when it must take theme colors.
- **Accessibility.** Decorative illustrations are hidden. The message is always in text.
- **Motion.** An animated illustration plays once, does not loop, and is static under reduced motion.

No illustration set exists yet. When one is commissioned, record its style rules here.

---

## 10. Do and do not

| Do | Do not |
| --- | --- |
| Use Hugeicons at one stroke width | Mix in `mat-icon`, icon fonts, or other sets |
| Use 20, 24, 40, or 48px | Scale icons to arbitrary sizes |
| Pair unfamiliar icons with a label | Rely on an abstract icon alone |
| Draw icons with `currentColor` | Hard-code an icon color |
| Mark selection with container color and type weight | Show selection by icon color only |
| Give icon-only buttons a name and a tooltip | Leave an icon button unlabeled |
| Reserve space for images with an aspect ratio | Let images shift the layout |
| Write alternative text for meaning | Start with "image of" |
| Mark decorative images with `alt=""` | Describe decoration to screen reader users |
| Make illustrations follow the theme | Ship an illustration that only works in light mode |

---

## Not verified

- **Image guidance.** M3 has no pages on photography, aspect ratios, image treatment, or illustration. Sections 7.2, 7.4, and 9 are project conventions.
- **Icon color roles** are not on the M3 icon pages. Section 5 is a project convention consistent with component specifications.
- **Grade range.** M3 gives example values and no minimum or maximum.
- **Default optical size.** Not stated on the pages read.
- **Baseline shift of 11.5%** is M3's suggestion for icons inline with text. The project centers instead.
- **Alternative text length.** Two M3 pages disagree: 125 and 140 characters.
- **Hugeicons and Material 3.** Hugeicons is not a Material icon set, so M3's rules about fill, grade, and optical size have no equivalent. Stroke width 1.5 at 24px is the pack's default, not an M3 value.
- **Filled icons for selection.** Hugeicons offers solid styles in its paid packs. The free pack used here has none.

## References

- Icons overview: https://m3.material.io/styles/icons/overview
- Designing icons: https://m3.material.io/styles/icons/designing-icons
- Applying icons: https://m3.material.io/styles/icons/applying-icons
- Alt text: https://m3.material.io/foundations/content-design/alt-text
- Writing best practices: https://m3.material.io/foundations/writing/best-practices
- Bidirectionality: https://m3.material.io/foundations/layout/bidirectionality-rtl
- Hugeicons: https://hugeicons.com
- Hugeicons for Angular: https://www.npmjs.com/package/@hugeicons/angular
- Material Symbols, for reference: https://fonts.google.com/icons
- WCAG 2.2, Non-text Content: https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
