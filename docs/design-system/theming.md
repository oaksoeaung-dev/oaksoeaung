# Theming

How the theme is built, how light and dark schemes work, how a brand color becomes a full scheme, and how the theme can be changed at build time and at runtime.

Source labels used in this file are defined in the [README](./README.md#source-labels): **[M3]** is the Material 3 specification, **[AM]** is Angular Material 22 behavior verified in the installed package, **[Project]** is a convention of this project.

Related: [design-tokens.md](./design-tokens.md) for names and layers, [color-system.md](./color-system.md) for what each color role means.

---

## 1. What a theme is

A theme is the complete set of values assigned to the system tokens: every color role, every type style, every corner step, every elevation level, every state opacity. Components never hold these values. They read tokens, so changing the theme changes every component at once.

**Why it exists.** One product needs several appearances (light, dark, higher contrast, possibly a different brand) without a second copy of the styles. Keeping values in one place is what makes that possible.

**When to touch the theme.** When a value should change everywhere: the brand color, the typeface, a corner step, a shadow.

**When not to.** When one component in one place should look different. That is a component token override (section 7), not a theme change.

---

## 2. Architecture

```
Reference values      Sass palettes (tones 0–100), font families, font weights
        │             compile time only, not CSS variables            [AM]
        ▼
System tokens         --mat-sys-*   emitted by mat.theme()            [AM]
                      --osa-sys-*   project extensions                [Project]
        │
        ▼
Component tokens      --mat-<component>-*   Angular Material          [AM]
                      --osa-<component>-*   project components        [Project]
        │
        ▼
Usage                 component styles and Tailwind utilities that
                      alias the system tokens                         [Project]
```

Each layer reads only the layer above it. A component style never reads a palette tone, and a theme file never targets a component's internal DOM.

---

## 3. The theme file

**[AM]** The theme is declared once, in Sass, with the `mat.theme` mixin on `html`. The mixin emits CSS custom properties and nothing else.

```scss
@use '@angular/material' as mat;
@use './theme-colors';

html {
  color-scheme: light dark;

  @include mat.theme(
    (
      color: (
        primary: theme-colors.$primary-palette,
        tertiary: theme-colors.$tertiary-palette,
      ),
      typography: (
        plain-family: Roboto,
        brand-family: Roboto,
        regular-weight: 400,
        medium-weight: 500,
        bold-weight: 700,
      ),
      density: -5,
    )
  );
}
```

### 3.1 Configuration keys [AM]

| Key | Accepts | Effect |
| --- | --- | --- |
| `color` | One palette, or a map with `primary`, optional `tertiary`, optional `theme-type` | Emits the color roles and the elevation levels. A single palette is used for primary and tertiary alike. |
| `color.theme-type` | `color-scheme` (default), `light`, `dark` | `color-scheme` emits every role as `light-dark(<light>, <dark>)`. `light` or `dark` emits one value per role. |
| `typography` | One font family, or a map with `plain-family`, `brand-family`, `regular-weight`, `medium-weight`, `bold-weight` | Emits the fifteen type styles. Defaults: weights 400, 500, 700, and `brand-family` equal to `plain-family`. |
| `density` | An integer from `0` to `-5`, or a map with `scale` | At `0` nothing is emitted. Below `0` the mixin emits component density tokens. Each step removes 4px from the affected sizes. |

Shape tokens and state-layer opacities are always emitted. A category that is missing from the map is not emitted: without `typography`, no type tokens exist.

### 3.2 What `mat.theme` emits [AM]

Verified by compiling the mixin with Angular Material 22.3.5:

| Category | Count | Example |
| --- | --- | --- |
| Color roles | 49 | `--mat-sys-primary`, `--mat-sys-surface-container-high` |
| Palette tones exposed for internal use | 2 | `--mat-sys-neutral10`, `--mat-sys-neutral-variant20` |
| Elevation | 6 | `--mat-sys-level0` to `--mat-sys-level5` |
| Shape | 12 | `--mat-sys-corner-medium` |
| State | 4 | `--mat-sys-hover-state-layer-opacity` |
| Typography | 92 | `--mat-sys-body-large`, `--mat-sys-body-large-size` |
| **Total** | **165** | |

`mat.theme` does not emit motion, spacing, breakpoint, focus-ring, or icon-size tokens. Those are project extensions under `--osa-sys-*`. See [design-tokens.md](./design-tokens.md#5-project-extension-tokens).

### 3.3 Rules [Project]

- One theme file declares `mat.theme`. No component, page, or feature declares its own root theme.
- `html` is the only selector that carries the root theme, so every token is visible to overlays, which Angular Material renders outside the application root.
- The root theme is at `density: -5`, the project's compact default. This removes Angular Material's 48px touch targets everywhere. The resulting sizes, the reasons, and how to raise density for a touch-first region are in [spacing-and-density.md](./spacing-and-density.md#63-density-rules-for-this-project-project).
- Use only the current theming API: `mat.theme`, `mat.theme-overrides`, `mat.<component>-overrides`. Section 11 lists what not to use.

---

## 4. Light and dark themes

### 4.1 How it works

**[M3]** A light scheme and a dark scheme are two assignments of the same tonal palettes to the same roles. `primary` is tone 40 in light and tone 80 in dark. The role names do not change, so a component that uses roles correctly works in both without any extra style. The full mapping is in [color-system.md](./color-system.md#5-how-roles-map-to-tones).

**[AM]** With `theme-type: color-scheme`, each color token is one declaration holding both values:

```css
--mat-sys-primary: light-dark(#005cbb, #abc7ff);
```

The CSS `color-scheme` property decides which value applies. If `color-scheme` is never set, the light value always applies.

| `color-scheme` on `html` | Result |
| --- | --- |
| `light dark` | Follows the operating system preference |
| `light` | Always light |
| `dark` | Always dark |

Angular Material does not react to `prefers-color-scheme` or `prefers-contrast` by itself. The application decides.

### 4.2 Rules [Project]

- `html` defaults to `color-scheme: light dark`, so the first paint follows the system.
- A user choice of light, dark, or system is applied by setting `color-scheme` on `html`, from one place in the code. Nothing else sets `color-scheme`.
- Do not write a second set of colors for dark mode. Do not use `prefers-color-scheme` media queries, `.dark` selectors, or Tailwind `dark:` variants to change a color. If a color looks wrong in one scheme, the wrong role was chosen.
- An extension color token must also be declared with `light-dark()`, so it switches with the rest.
- A region may force a scheme by setting `color-scheme` on its own element. Every `light-dark()` token resolved inside that region follows it. Use this only for content that must stay in one scheme, such as a preview of the other mode.

```css
.theme-preview-dark {
  color-scheme: dark;
}
```

### 4.3 Browser support

`light-dark()` is available in all current major browsers. If the product must support a browser without it, set `theme-type` to `light` or `dark` and emit the second scheme under a selector. Record that decision here before doing it.

---

## 5. Contrast levels

**[M3]** Material 3 defines three contrast levels for a scheme: standard, medium, and high. A higher level moves the tones of the roles further apart. See [color-system.md](./color-system.md#8-contrast).

**[AM]** Angular Material generates the standard scheme, and optionally a high-contrast set of overrides. It does not generate a medium level. The `theme-color` schematic with `includeHighContrast` writes a `high-contrast-overrides($theme-type)` mixin that reassigns the color roles through `mat.theme-overrides`.

**[Project]** High contrast follows the user's system setting:

```scss
@use './theme-colors';

html {
  @media (prefers-contrast: more) {
    @include theme-colors.high-contrast-overrides(color-scheme);
  }
}
```

- Pass `color-scheme` so the overrides also use `light-dark()`.
- The standard scheme must already meet the contrast requirements in [accessibility.md](./accessibility.md). High contrast is an enhancement, not the way the product passes.
- A medium level is not part of this project. Adding one means generating a third set of role values and is a decision to record here.

---

## 6. Custom color schemes

### 6.1 From brand colors to palettes

**[M3]** A scheme starts from source colors. Each becomes a tonal palette: the same hue and chroma at thirteen or more tones from 0 (black) to 100 (white). Roles are then assigned tones from those palettes.

**[AM]** The schematic `ng generate @angular/material:theme-color` generates the palettes.

| Option | Required | Meaning |
| --- | --- | --- |
| `primaryColor` | Yes | Hex color for the primary palette. Every other palette is derived from it when not given. |
| `secondaryColor`, `tertiaryColor`, `neutralColor`, `neutralVariantColor`, `errorColor` | No | Hex color for that palette |
| `includeHighContrast` | No, default `false` | Also write the high-contrast override mixin |
| `directory` | No | Where to write the file |
| `isScss` | No, default `true` | Write Sass (recommended). `false` writes a CSS file of system variables |

The generated Sass file exports two maps, `$primary-palette` and `$tertiary-palette`. Each carries its own tones plus the shared `secondary`, `neutral`, `neutral-variant`, and `error` palettes, which is the shape `mat.theme` expects.

Tones generated per palette: 0, 10, 20, 25, 30, 35, 40, 50, 60, 70, 80, 90, 95, 98, 99, 100. The neutral palette also has 4, 6, 12, 17, 22, 24, 87, 92, 94, 96, which the surface roles use.

**[AM]** Twelve prebuilt palettes also exist: `$red-palette`, `$green-palette`, `$blue-palette`, `$yellow-palette`, `$cyan-palette`, `$magenta-palette`, `$orange-palette`, `$chartreuse-palette`, `$spring-green-palette`, `$azure-palette`, `$violet-palette`, `$rose-palette`.

### 6.2 Rules [Project]

- The generated palette file is generated code. Do not edit tones by hand. To change a color, run the schematic again with new source colors.
- Record the source colors beside the palette (the schematic writes them in a header note) and in [color-system.md](./color-system.md#3-source-colors).
- Do not pick role values by hand to "fix" one role. A hand-picked value breaks the tone relationships that guarantee contrast. If one role must differ, use `mat.theme-overrides` for that role, check its contrast in both schemes, and record it as a customization.
- Colors that are not part of the scheme (success, warning, information, chart colors) are extension tokens. See [color-system.md](./color-system.md#9-semantic-and-custom-colors).

### 6.3 Current state

As of 2026-12-24, `src/theme/material/material-theme.scss` builds the theme from the generated palettes in `src/theme/material/_theme-colors.scss` (primary source `#081F44`) and includes that file's high-contrast overrides under `prefers-contrast: more`. `html` sets `color-scheme: light dark`, so the page follows the operating system's light or dark setting, and `src/index.html` declares the same in a `color-scheme` meta tag. The account menu can override it: see section 9.3.

---

## 7. Theme overrides

Overrides change token values without touching component styles. There are two levels.

### 7.1 System token overrides [AM]

`mat.theme-overrides` redefines system tokens for the selector it is included in, and for everything inside it.

```scss
html {
  @include mat.theme((color: theme-colors.$primary-palette, typography: Roboto, density: -5));
}

.promo-region {
  @include mat.theme-overrides(
    (
      primary-container: light-dark(#ffdbcb, #723600),
      on-primary-container: light-dark(#341100, #ffdbcb),
    )
  );
}
```

The same map can be passed as `$overrides` to `mat.theme`.

Verified behavior worth knowing:

- Keys are system token names without the prefix: `primary`, `corner-medium`, `level1`, `body-large`, `hover-state-layer-opacity`.
- A key that is not a system token is silently ignored. A typo produces no error and no output, so check the compiled CSS after adding one.
- The value is written as given. `level1` must therefore be a complete `box-shadow` value, not a number. `body-large` must be a complete `font` shorthand, and its parts (`body-large-size` and the rest) are separate keys that must be kept consistent with it.

When to use: one role, shape step, or level must differ app-wide or inside one region.
When not to use: to restyle a single component. Use a component token.

### 7.2 Component token overrides [AM]

Every Angular Material component has a `mat.<component>-overrides` mixin that sets its tokens. The mixin validates the names, so a misspelled token fails the build.

```scss
:root {
  @include mat.card-overrides(
    (
      elevated-container-color: var(--mat-sys-surface-container),
      elevated-container-shape: var(--mat-sys-corner-large),
    )
  );
}
```

This emits `--mat-card-elevated-container-color` and `--mat-card-elevated-container-shape`. Inside the component, each token is read with a system fallback, for example `var(--mat-card-elevated-container-color, var(--mat-sys-surface-container-low))`, which is why a component follows the theme until a token is set.

Rules **[Project]**:

- Set component tokens only through the `overrides` mixins. Do not write `--mat-<component>-*` properties by hand: the mixin is what protects against renamed tokens.
- The value of an override is a system token whenever one fits. A literal is allowed only for a property that has no system token, such as a height.
- App-wide overrides for one component live together, one file per component, and are included under `:root`.
- Overrides for one feature are included under that component's `:host`, so they reach only its subtree.
- Do not style Angular Material's internal DOM or classes (`.mat-mdc-*`, `.mdc-*`) and do not use `::ng-deep`. Angular Material treats its DOM and class names as private.

### 7.3 Density [AM]

`density` in `mat.theme` changes every density-aware component. A non-zero scale emits component tokens such as `--mat-button-filled-container-height: 32px` and `--mat-button-filled-touch-target-display: none` at `-2`. Note the second token: below `0`, several components drop their 48px touch target.

Components with density tokens: button, icon button, FAB, checkbox, radio, chips, form field, select, list, tabs, button toggle, expansion panel, stepper, paginator, table, toolbar, tree.

Density does not affect components that open in a temporary surface, such as the date picker.

Project rules for density are in [spacing-and-density.md](./spacing-and-density.md#6-density).

---

## 8. Several themes in one application

**[AM]** `mat.theme` can be included more than once. A second include under a selector gives that region its own token values.

```scss
.partner-area {
  @include mat.theme((color: partner-colors.$primary-palette));
}
```

Only the categories passed are re-emitted. The example changes colors and elevation and leaves typography alone.

**[Project]** Use a second theme only for a region that belongs to a different brand or product. For emphasis inside the same brand, use the color roles (`tertiary`, `error`, a container role), which exist for that purpose.

---

## 9. Dynamic theming and runtime customization

### 9.1 What Material 3 means by dynamic color

**[M3]** Dynamic color builds the scheme from a source the user or the content provides, such as a wallpaper or an image, instead of a fixed brand color. On Android the operating system supplies it. On the web there is no system source, so "dynamic" means generating a scheme in the browser from a color the user picks or one extracted from content. See [color-system.md](./color-system.md#7-static-and-dynamic-color).

### 9.2 What can change at runtime

Every token is a CSS custom property, so all of them can change without a rebuild.

| Change | Mechanism | Notes |
| --- | --- | --- |
| Light, dark, system | Set `color-scheme` on `html` | No token changes |
| High contrast | `prefers-contrast` media query, or a class that includes the override mixin | Section 5 |
| Brand colors | Set the color role tokens on `html` | Set every role of the scheme, never a few |
| Typeface | Set the type tokens on `html` | Every style has a shorthand and five part tokens that must agree |
| Density | A class that includes the component density mixins | Compiled in advance, switched by class. `mat.theme((density: 0))` emits nothing, so it cannot restore the default sizes. |
| Shape, elevation, state, motion | Set the tokens on a scope | Rarely needed |

### 9.3 Strategy [Project]

- One service owns runtime theming. It is the only code that writes theme tokens or `color-scheme` to `html`.
- A generated scheme must come from the same algorithm as the compiled one. Angular Material's schematic uses the Material color utilities. Generating with a different method gives roles that no longer hold the contrast relationships.
- A runtime color value must cover both schemes, either as `light-dark(a, b)` or by setting the light and dark values according to the active scheme.
- Runtime values are written as inline custom properties on `html`. Removing them returns to the compiled theme, which stays the fallback.
- The service is `ThemeStore` in `src/app/core/theme/store/theme-store.ts`. It owns two things: the light, dark, or system choice, and the brand colors. The user makes both in the account menu.
- The choice is stored, in `localStorage` under `osa-theme`, since 2026-12-25. Light and dark are stored. System is the default, so choosing it removes the entry and the inline `color-scheme`, and the compiled `light dark` applies again. A choice made in one tab reaches the others through the `storage` event.
- `src/index.html` has a short inline script that reads the same entry and sets `color-scheme` before the first paint. Without it a stored dark choice would show a light page until the application starts. It is the one place besides the service that writes `color-scheme`, and it must use the same key and values.
- **Brand colors, since 2026-12-26.** "Theme colors" in the account menu opens a dialog that asks what `ng generate @angular/material:theme-color` asks, less the directory and the file type: a primary color, which is required, the secondary, tertiary, neutral, neutral variant, and error colors, each of which may be left blank for Material to generate, and whether to include high contrast colors. Saving generates all 51 color roles as `light-dark()` values and the store writes them inline on `html`. The generator is that schematic, copied unchanged to `src/app/core/theme/utils/material-theme-color/`, and `theme-generator.utils.ts` calls it as the schematic does for its CSS output. For the same options the roles are the ones the installed schematic prints. It is loaded with the dialog, not with the application.
- The defaults in the dialog are the options the compiled theme was generated with (section 6.3): its five source colors, no error color, and high contrast included. Saving the defaults, or pressing Reset and saving, removes the inline roles and the stored entry, and the compiled theme applies again.
- The compiled theme overrides four roles after `mat.theme`: `background`, `surface`, `surface-bright`, and `outline-variant`. A generated scheme gets the same four, from its own neutral palette, in `theme-overrides.utils.ts`, so a new brand color does not turn the white page grey or darken the dividers. Change the two places together.
- With high contrast included, the high contrast roles are generated too, at contrast level 1 as the schematic does. An inline value cannot sit in a media query, so the store adds them over the others while `prefers-contrast: more` matches, and takes them away when it stops. Without the option a custom scheme has no high contrast form.
- The options and the generated roles are stored in `localStorage` under `osa-theme-colors`, and a change reaches other tabs through the `storage` event. The inline script in `src/index.html` applies the stored roles before the first paint, the high contrast ones included, as it does the scheme. It writes only names that start with `--mat-sys-`.
- One known limit. The schematic gives the `on-` color of each container tone 10 in light, where the Sass theme of Angular Material 22 gives tone 30, so text on a container is darker under a custom scheme.
- Never accept an arbitrary color for a single role from user input. Accept a source color and generate the scheme.

```ts
const root = document.documentElement;
root.style.setProperty('color-scheme', 'dark');
root.style.setProperty('--mat-sys-primary', 'light-dark(#4b5e86, #b3c6f4)');
root.style.removeProperty('--mat-sys-primary');
```

Setting `--mat-sys-*` by hand is allowed only in that one service, and only for runtime theming. Everywhere else, system tokens change through `mat.theme` and `mat.theme-overrides`.

---

## 10. Focus indicators

**[AM]** By default most Angular Material components show focus with a state layer, a change of background. That can fall short of WCAG requirements for a visible focus indicator. `mat.strong-focus-indicators()` adds an outline to focused components.

```scss
html {
  @include mat.strong-focus-indicators(
    (
      border-color: var(--osa-sys-focus-indicator-color),
      border-style: solid,
      border-width: var(--osa-sys-focus-indicator-thickness),
      border-radius: calc(var(--mat-sys-corner-small) + var(--osa-sys-focus-indicator-outer-offset)),
    )
  );
}
```

The configuration accepts `border-color`, `border-style`, `border-width`, and `border-radius`. The default color is the theme's secondary color.

**[Project]** Strong focus indicators are on. The focus ring specification is in [interaction-and-motion.md](./interaction-and-motion.md#5-focus-indicator) and [accessibility.md](./accessibility.md#5-focus).

---

## 11. What not to use

| Do not use | Why | Use instead |
| --- | --- | --- |
| `mat.m2-*` functions and mixins, the `deeppurple-amber`, `indigo-pink`, `pink-bluegrey`, `purple-green` prebuilt themes | Material 2. Kept for backwards compatibility and marked for removal. | `mat.theme` |
| `mat.define-theme`, `mat.define-light-theme`, `mat.define-dark-theme`, and the per-component `mat.<component>-theme`, `-color`, `-typography` mixins | The theme-object API that `mat.theme` replaced in v19. | `mat.theme` and the `overrides` mixins |
| The `color="primary"` / `color="accent"` / `color="warn"` inputs | A Material 2 idea. In M3 themes they do nothing unless extra color-variant styles are generated. | Color roles through tokens |
| `::ng-deep`, selectors on `.mat-mdc-*` or `.mdc-*` | Private DOM that changes between versions. | Component token overrides |
| Hand-written `--mat-<component>-*` or `--mat-sys-*` declarations | Skips name validation and scatters the theme. | The mixins. The one exception is the runtime theme service (section 9.3). |
| Hex, `rgb()`, or named colors in component styles | Does not follow the scheme, the mode, or the contrast level. | A color role |
| `dark:` variants and `prefers-color-scheme` queries for color | Creates a second, parallel theme. | `light-dark()` through the tokens |

`mat.define-theme((density: (scale: n)))` passed directly to a `mat.<component>-density` mixin is the one supported way to give a single component its own density, and is the only allowed use of `define-theme`.

---

## 12. Shadow DOM

**[AM]** Angular Material expects theme styles to be global. A component that uses Shadow DOM encapsulation does not inherit global styles for Angular Material components rendered inside its shadow root, although inherited custom properties still cross the boundary. Avoid `ViewEncapsulation.ShadowDom` for components that contain Angular Material components.

---

## 13. Procedures

### Change the brand color

1. Run `ng generate @angular/material:theme-color` with the new source colors and `includeHighContrast`.
2. Replace the palette file. Do not merge by hand.
3. Update the source colors in [color-system.md](./color-system.md#3-source-colors).
4. Check the contrast pairs listed in [color-system.md](./color-system.md#8-contrast) in light, dark, and high contrast.
5. Check any extension color that was harmonized with the old primary.

### Add a themed region

1. Decide whether a color role already expresses the intent. If yes, stop and use the role.
2. If one or two roles must differ, include `mat.theme-overrides` under the region's selector.
3. If the region is a different brand, include `mat.theme` with its palettes under the selector.
4. Record the region and its reason in this file.

### Restyle one Angular Material component

1. Find the token on the component's Styling tab at material.angular.dev.
2. Include `mat.<component>-overrides` with system tokens as values, under `:root` for the whole application or `:host` for one feature.
3. Record app-wide overrides in [component-guidelines.md](./component-guidelines.md).

---

## References

- Angular Material, Theming: https://material.angular.dev/guide/theming
- Angular Material, Theming your components: https://material.angular.dev/guide/theming-your-components
- Angular Material, theme-color schematic: https://github.com/angular/components/blob/main/src/material/schematics/ng-generate/theme-color/README.md
- Material 3, Color system: https://m3.material.io/styles/color/system/overview
- Material 3, Design tokens: https://m3.material.io/foundations/design-tokens/overview
- MDN, `light-dark()`: https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark
- MDN, `color-scheme`: https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme
