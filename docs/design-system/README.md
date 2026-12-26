# Oak Soe Aung Design System

The design-system guideline for this project. It adopts the foundations of Material Design 3 (M3) and uses Angular Material's token names and theming architecture as its vocabulary.

This directory is the source of truth for every UI decision: color, type, layout, spacing, shape, elevation, interaction, motion, icons, accessibility, components, tokens, and theming. Read the relevant file before designing or building any interface.

Last verified against the sources on 2026-12-24: m3.material.io (read live) and Angular Material 22.3.5 (the installed package).

---

## What this design system is

- **A set of foundations, not a component library.** It defines the decisions every screen shares: which color means what, which type style goes where, how layouts adapt, how elements respond. Components are built on those decisions.
- **Material 3 in principle, not in appearance by obligation.** The project adopts M3's systems (color roles, type scale, shape scale, elevation levels, state layers, window size classes). It does not have to use an M3 component where a different one serves the product better, and it records every place it departs from M3.
- **One vocabulary.** System tokens carry Angular Material's names (`--mat-sys-primary`, `--mat-sys-body-large`, `--mat-sys-corner-medium`). Where Angular Material has no token, the project extends the same naming under its own prefix (`--osa-sys-*`), so nothing pretends to be an official token.
- **Framework-independent at the foundation level.** Every foundation is expressed as CSS custom properties and plain rules. [implementation-guidelines.md](./implementation-guidelines.md) is the only file that speaks about Angular and Tailwind.

## Design philosophy

1. **Decisions live in tokens.** A value is chosen once, named for its purpose, and referenced everywhere. Changing the theme never means editing components.
2. **Meaning before appearance.** A color is chosen for its role (the main action, a container, an error), never for its hue. The same holds for type, shape, and elevation.
3. **Accessible by construction.** Contrast comes from pairing roles correctly, target sizes from the layout rules, focus from the interaction rules. Accessibility is not a later pass.
4. **Adaptive, not scaled.** A layout changes what it shows and where as the window grows. It does not stretch the phone layout.
5. **Quiet by default.** Tone separates surfaces before shadow does, and emphasis is spent on the one thing that matters most on a screen.

The full statement is in [design-principles.md](./design-principles.md).

---

## Documentation map

Start with the three files marked ★ if you are new to the system.

### Orientation

| File | Covers |
| --- | --- |
| ★ [design-principles.md](./design-principles.md) | Philosophy, consistency, hierarchy, simplicity, usability, accessibility, visual balance |
| ★ [design-tokens.md](./design-tokens.md) | Token layers, naming rules, the full list of system tokens, extension tokens, component tokens, rules for adding tokens |
| ★ [implementation-guidelines.md](./implementation-guidelines.md) | How to apply the system in code: CSS conventions, token usage, component styling rules, responsive implementation, anti-patterns |

### Foundations

| File | Covers |
| --- | --- |
| [color-system.md](./color-system.md) | Color roles, pairing, tonal palettes, light and dark, contrast, semantic colors |
| [typography.md](./typography.md) | Type scale, families, weights, sizes, line heights, tracking, usage |
| [responsive-layout.md](./responsive-layout.md) | Window size classes, breakpoints, panes, grid, margins, adaptive behavior |
| [spacing-and-density.md](./spacing-and-density.md) | Spacing scale, padding, gaps, density, vertical rhythm |
| [shape-system.md](./shape-system.md) | Corner radius scale, shape tokens, shape usage |
| [elevation-and-depth.md](./elevation-and-depth.md) | Elevation levels, shadows, surface hierarchy, tonal elevation |
| [interaction-and-motion.md](./interaction-and-motion.md) | Interaction states, state layers, focus, easing, duration, transitions, reduced motion |
| [iconography-and-imagery.md](./iconography-and-imagery.md) | Icon sizing and alignment, images, illustration |
| [accessibility.md](./accessibility.md) | Standards, keyboard, screen readers, contrast, focus, targets, forms |

### Application

| File | Covers |
| --- | --- |
| [component-guidelines.md](./component-guidelines.md) | Component principles, and for each component: purpose, anatomy, variants, states, behavior, accessibility, responsiveness |
| [theming.md](./theming.md) | Theme architecture, light and dark, contrast levels, custom schemes, overrides, runtime customization |
| [design-review-checklist.md](./design-review-checklist.md) | Checklists for consistency, accessibility, responsiveness, type, color, components, interaction |

### Which file answers which question

| Question | Read |
| --- | --- |
| Which color do I use for this? | [color-system.md](./color-system.md), section 4 |
| Which text style do I use? | [typography.md](./typography.md), section 4 |
| How should this screen change on a tablet or a wide monitor? | [responsive-layout.md](./responsive-layout.md) |
| How much space goes between these? | [spacing-and-density.md](./spacing-and-density.md) |
| How round should this be? Does it need a shadow? | [shape-system.md](./shape-system.md), [elevation-and-depth.md](./elevation-and-depth.md) |
| What happens on hover, focus, press, disabled? | [interaction-and-motion.md](./interaction-and-motion.md) |
| Which component fits, and how is it specified? | [component-guidelines.md](./component-guidelines.md) |
| What do I show while something loads? | [component-guidelines.md](./component-guidelines.md#loading-states) |
| What is this token called? May I add one? | [design-tokens.md](./design-tokens.md) |
| How do I change the brand color or add dark mode? | [theming.md](./theming.md) |
| How do I write the CSS? | [implementation-guidelines.md](./implementation-guidelines.md) |
| Is this ready to merge? | [design-review-checklist.md](./design-review-checklist.md) |

---

## Source labels

Every specification in these files carries one of four labels. They tell you how much freedom you have.

| Label | Meaning | May it be changed? |
| --- | --- | --- |
| **[M3]** | An official Material 3 specification, read from m3.material.io | Only as a recorded deviation with a reason |
| **[AM]** | Angular Material 22 behavior or naming, verified in the installed package or its guides | No. It is how the library works |
| **[Project]** | A convention this project chose where M3 and Angular Material leave room, or where they say nothing | Yes, by updating the file |
| **[Deviation]** | A place where this project knowingly departs from M3, with the reason | Yes, by updating the file |

A value without a label inside a table belongs to the label in that table's heading. A statement marked **Not verified** could not be confirmed against an official source. Treat it as provisional and verify it before relying on it. Each file ends its uncertain items in a "Not verified" list, and [the summary below](#known-gaps) collects them.

Units: M3 specifies sizes in dp and type in sp. On the web, 1dp = 1 CSS px and 16sp = 1rem. These files write px for dp, and rem for type.

---

## Core principles for everyday work

1. Use a token for every color, type style, corner, shadow, spacing step, duration, and easing. If no token fits, do not invent a value. Follow [the process for gaps](#when-the-documentation-does-not-cover-something).
2. Pair every fill with its own `on-` color.
3. Give each text element exactly one type style.
4. Design mobile first: the compact window first, then each larger breakpoint in turn, adding to it. See [responsive-layout.md](./responsive-layout.md#11-mobile-first-project).
5. Separate surfaces by tone before using a shadow.
6. Every interactive element has hover, focus, pressed, and disabled states, a visible keyboard focus indicator, and a target of at least 24 by 24 px.
7. Never rely on color alone, on hover alone, or on motion alone to communicate.
8. Reuse before creating: an existing token, an existing component, an existing pattern.

---

## How developers and agents use this documentation

### Before UI work

1. Read the files for the foundations you will touch. For a new screen that is usually [responsive-layout.md](./responsive-layout.md), [color-system.md](./color-system.md), [typography.md](./typography.md), [spacing-and-density.md](./spacing-and-density.md), and the relevant section of [component-guidelines.md](./component-guidelines.md).
2. Read [implementation-guidelines.md](./implementation-guidelines.md) for how the rules are written in code.

### During UI work

- Follow the documented roles, scales, and patterns. Do not hard-code a color, a size, a radius, a shadow, a duration, or a curve.
- Reuse existing tokens and components. Do not add a token to make one design work.
- Keep visual hierarchy, interaction states, and accessibility in every change, including small ones.

### When the documentation does not cover something

1. Check the official Material 3 guideline for the topic (https://m3.material.io).
2. Decide what serves usability and the product, using the principles in [design-principles.md](./design-principles.md).
3. Record the decision in the relevant file, with its label, before or together with the code that uses it.
4. If the decision adds a token, follow [the rules for adding tokens](./design-tokens.md#8-rules-for-adding-tokens).

### When Material 3 is the wrong answer

Do not follow M3 where it conflicts with usability, accessibility, or what the product needs. Choose the better solution, mark it **[Deviation]** in the relevant file, and state the reason in one or two sentences. An undocumented deviation is a defect. A documented one is a decision.

### Before merging

Run [design-review-checklist.md](./design-review-checklist.md).

---

## Keeping this documentation current

- A change to a token, a scale, a breakpoint, or a component rule changes the file that defines it in the same commit.
- When Angular Material is upgraded, re-check the token list in [design-tokens.md](./design-tokens.md#4-system-tokens) against the compiled theme, since token names can be added or renamed between major versions.
- Material 3 is revised often. Component specifications in particular changed with M3 Expressive. When a file cites a specification, it cites the page it was read from, so the page can be read again.

## Decisions that shape everything

Seven project decisions affect most files. Each is explained where it is made.

| Decision | Where |
| --- | --- |
| **Baseline Material 3, not M3 Expressive.** The project follows the baseline as Angular Material 22 implements it. Expressive specifications are recorded and not adopted. | [design-principles.md](./design-principles.md#12-baseline-not-expressive-project) |
| **Angular Material's values win where they differ from the M3 site.** State-layer opacities, corner steps, and component defaults are what the library ships. | [design-tokens.md](./design-tokens.md#4-system-tokens) |
| **Extensions use the `--osa-` prefix.** `--mat-*` is Angular Material's. Nothing the project adds is named as if it were official. | [design-tokens.md](./design-tokens.md#34-naming-rules-for-project-tokens-project) |
| **Easing and duration for motion, not springs.** | [interaction-and-motion.md](./interaction-and-motion.md#71-the-two-m3-motion-systems-m3) |
| **Hugeicons as the icon set,** not Material Symbols. | [iconography-and-imagery.md](./iconography-and-imagery.md#22-in-this-project-project) |
| **Density `-5` everywhere.** The product is compact by default. Targets keep to the WCAG minimum of 24px, not M3's 48px. | [spacing-and-density.md](./spacing-and-density.md#63-density-rules-for-this-project-project) |
| **A smaller type scale.** Default text is 12px, not Material 3's 14px, and titles and headlines are two to three steps smaller. | [typography.md](./typography.md#33-the-compact-scale-of-this-project-deviation) |

## Open decisions

These need an owner's decision. Until then the files state the default they assume.

| Decision | Default assumed | Where |
| --- | --- | --- |
| Whether primary actions must show the exact brand navy `#081F44` | No. `primary` is tone 40 of the generated palette. | [color-system.md](./color-system.md#3-source-colors) |
| A medium contrast level | Not implemented | [theming.md](./theming.md#5-contrast-levels) |
| An illustration style | None exists | [iconography-and-imagery.md](./iconography-and-imagery.md#9-illustration) |

## Implementation status

The foundations are wired under `src/theme/`: `mat.theme` uses the generated brand palettes and their high-contrast overrides, the `--osa-sys-*` extension tokens are declared, and Tailwind's theme is replaced by aliases of the tokens. The page follows the system's light or dark setting. The sidebar is the first project component. Strong focus indicators are on. The account menu switches between light, dark, and the system setting. Two reference pages under Foundations in the sidebar, Typography and Color, show the type scale and the color roles as the running theme renders them. The setup tasks are listed in [implementation-guidelines.md](./implementation-guidelines.md#12-what-exists-today).

## Known gaps

Things that could not be verified against an official source. Each file ends with its own "Not verified" list. The most important:

| Gap | Detail |
| --- | --- |
| Material 3 has no table component | The table specification is this project's own. [component-guidelines.md](./component-guidelines.md#tables) |
| Material 3 has no image or illustration guidance | Aspect ratios, treatment, and illustration rules are project conventions. [iconography-and-imagery.md](./iconography-and-imagery.md#7-images) |
| Material 3 gives no grid gutter, column spans, or maximum content width | Column counts come from one illustration. The rest are project conventions. [responsive-layout.md](./responsive-layout.md#6-grid-margins-and-content-width) |
| Material 3 gives no mapping from spacing steps to uses, and no vertical rhythm | Project conventions. [spacing-and-density.md](./spacing-and-density.md#23-choosing-a-step-project) |
| Material 3 states no ARIA roles for most components | Roles come from the ARIA Authoring Practices Guide. [accessibility.md](./accessibility.md#82-standard-keys) |
| Material 3 cites WCAG without a version or level | WCAG 2.2 AA is the project's choice. [accessibility.md](./accessibility.md#11-the-standard-project) |
| Material 3 gives no shadow values, z-index values, or semantic color values | Angular Material's shadows are used. The others are project conventions or reserved. |
| The M3 site contradicts itself in places | Navigation at the medium breakpoint, panes at extra-large, several component measurements. Both values are recorded where they occur. [component-guidelines.md](./component-guidelines.md#not-verified) |
| The compact density has not been tested with users or on touch devices | It meets WCAG 2.5.8 and is far below M3's recommended target size. [spacing-and-density.md](./spacing-and-density.md#63-density-rules-for-this-project-project) |
| Angular Material and the M3 site differ | Focus and pressed state-layer opacity (12% and 10%), disabled container opacity, outlined button colors, dialog surface, list item heights, one dark-mode tone. Each is noted where it occurs. |
| Component tokens were read in the light, default-contrast context only | Dark and high-contrast component values were not checked individually. |
| Ten components were read at overview level only | Sliders, time pickers, badges, carousel, button groups, split button, FAB menu, toolbars, loading indicator, scroll fields. |
| The contrast of this project's generated scheme has not been measured pair by pair | It follows from the tone mapping, and should be measured when the theme is wired. [color-system.md](./color-system.md#8-contrast) |
