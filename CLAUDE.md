You are an expert in TypeScript, Angular, and scalable web application development. You write functional, maintainable, performant, and accessible code following Angular and TypeScript best practices.

## TypeScript Best Practices

- Use strict type checking
- Prefer type inference when the type is obvious
- Avoid the `any` type; use `unknown` when type is uncertain

## Comments

- Do NOT add comments to code. This covers TypeScript, HTML templates, and CSS.

## Git Commits

- A commit message is a single subject line. Do NOT add a description or body.
- Do NOT mention Claude or any AI agent in a commit message. No `Co-Authored-By` line and no "Generated with" line.

## Angular Best Practices

- Always use standalone components over NgModules
- Must NOT set `standalone: true` inside Angular decorators. It's the default in Angular v20+.
- Do NOT set `changeDetection: ChangeDetectionStrategy.OnPush` explicitly. `OnPush` is the default in Angular v22+.
- Use signals for state management
- Implement lazy loading for feature routes
- Do NOT use the `@HostBinding` and `@HostListener` decorators. Put host bindings inside the `host` object of the `@Component` or `@Directive` decorator instead
- Use `NgOptimizedImage` for all static images.
  - `NgOptimizedImage` does not work for inline base64 images.

## File and Class Naming

- Do NOT use the `Component`, `Directive`, or `Service` suffixes in class names or file names. Write `UserList` in `user-list.ts`, not `UserListComponent` in `user-list.component.ts`.
- Name a file after what it does, not after its Angular artifact type. Dropping the suffix makes lazy names collide (`UserComponent`, `UserService`, and the `User` type would all become `User`), so the name must carry the role.
- File names are the kebab-case form of the class name, and a component's template and style files share that base name: `UserPage` lives in `user-page.ts`, `user-page.html`, `user-page.css`.
- Always create components, services, directives, pipes, guards, resolvers, and interceptors with the Angular CLI (`ng generate`). Do NOT hand-write these files. Fill in the generated files afterwards.
- Generate into the feature folder: `ng generate component features/user/components/user-list-filters`, `ng generate service features/user/user-api`.
- Every component, page components included, gets its own folder named exactly like its files, which is what the CLI creates by default. `ng generate component features/auth/pages/login-page` creates `pages/login-page/login-page.ts`, and `.../components/user-list-filters` creates `components/user-list-filters/user-list-filters.ts`. Do NOT use `--flat` for components, and do NOT put several components flat in one folder.

### Types and interfaces

- The plain domain name belongs to the type: `User`, `Product`, `Order`.
- Do NOT prefix with `I` (`IUser`) or suffix with `Model` or `Data` (`UserModel`, `UserData`).
- `Dto` is allowed only for types that mirror a backend request or response payload.

### Components

- Name a component by what it shows: `UserList`, `UserTable`.
- Sub-components extend the parent's base name: `UserListFilters`, `UserListPagination`, `UserTableFilters`.
- A component that composes several of these gets its own descriptive name, such as `UserExplorer` wrapping `UserList` and `UserListFilters`.
- Forms: `UserCreateForm` for creation, `UserEditForm` for editing, `UserForm` when one form does both.
- Routed, full-screen components take the `Page` suffix: `UserListPage`, `UserDetailsPage`, `UserProfilePage`, `DashboardPage`.
- Routed components that fill only part of the screen (a nested `router-outlet`) take a specific name such as `ProductFormEditor`, or the `Panel` suffix when several of them share a purpose.

### Services

- HTTP / backend access takes the `Api` suffix: `UserApi` in `user-api.ts`. Do NOT write `UserApiService`, and do not mix in `Client` or `Gateway` for the same role.
- State takes the `Store` suffix, with its scope in the name: `UserStore` for global state, `UserPageStore` for state owned by one page.

### Directives

- No suffix: `Highlight` in `highlight.ts`, not `HighlightDirective`.

### Pipes, guards, resolvers, interceptors

- These KEEP their type suffix, joined with a hyphen, not a dot: `date-pipe.ts`, `auth-guard.ts`, `api-interceptor.ts`. Do NOT write `auth.guard.ts`.

### Other files

- Types for a feature live in `<name>.model.ts` inside a `models` folder (`auth/models/auth.model.ts`), even when there is only one model file. The `.model` part is only the file name; the types inside still follow the rules above (`User`, not `UserModel`).
- Stores live in a `store` folder (`auth/store/auth-store.ts`), even when there is only one store.
- Helper functions live in `<name>.utils.ts` inside a `utils` folder (`checkout/utils/price.utils.ts`, `shared/utils/array.utils.ts`), even when there is only one utils file.
- Routes live in `<name>.routes.ts` (`checkout.routes.ts`).

## Folder Structure

`src/app` holds the root files (`app.ts`, `app.html`, `app.css`, `app.config.ts`, `app.routes.ts`) and exactly three folders: `core`, `features`, `shared`.

```
src/app
├── app.ts
├── app.html
├── app.config.ts
├── app.routes.ts
├── core
│   ├── layout
│   │   └── components
│   │       └── app-shell
│   │           ├── app-shell.ts
│   │           └── app-shell.html
│   ├── auth
│   │   ├── auth-guard.ts
│   │   ├── auth.routes.ts
│   │   ├── models
│   │   │   └── auth.model.ts
│   │   ├── store
│   │   │   └── auth-store.ts
│   │   └── pages
│   │       ├── login-page
│   │       │   ├── login-page.ts
│   │       │   ├── login-page.html
│   │       │   └── login-page.css
│   │       ├── register-page
│   │       └── password-recovery-page
│   ├── services
│   │   └── notification-api.ts
│   └── interceptors
│       └── api-interceptor.ts
├── features
│   ├── product
│   ├── cart
│   ├── posts
│   │   ├── models
│   │   │   └── post.model.ts
│   │   ├── post-list
│   │   └── post-creation
│   └── checkout
│       ├── checkout-api.ts
│       ├── checkout-guard.ts
│       ├── checkout.routes.ts
│       ├── components
│       │   ├── address-form
│       │   │   ├── address-form.ts
│       │   │   └── address-form.html
│       │   └── address-summary
│       │       ├── address-summary.ts
│       │       └── address-summary.html
│       ├── models
│       │   └── checkout.model.ts
│       ├── store
│       │   └── checkout-store.ts
│       ├── utils
│       │   └── price.utils.ts
│       └── pages
│           ├── address-page
│           │   ├── address-page.ts
│           │   └── address-page.html
│           └── payment-page
│               ├── payment-page.ts
│               └── payment-page.html
└── shared
    ├── components
    │   └── notification
    │       ├── notification.ts
    │       └── notification.html
    ├── pipes
    │   └── date-pipe.ts
    └── utils
        └── array.utils.ts
```

How each file gets there:

| File | Created with | Lands in |
| --- | --- | --- |
| Page component | `ng g c features/checkout/pages/address-page` | `pages/address-page/address-page.ts`, `.html` |
| Feature component | `ng g c features/checkout/components/address-form` | `checkout/components/address-form/address-form.ts`, `.html` |
| Shared component | `ng g c shared/components/notification` | `shared/components/notification/notification.ts`, `.html` |
| Feature service | `ng g s features/checkout/checkout-api` | `checkout/checkout-api.ts` |
| Store | `ng g s features/checkout/store/checkout-store` | `checkout/store/checkout-store.ts` |
| Guard | `ng g g features/checkout/checkout --implements=CanActivate` | `checkout/checkout-guard.ts` |
| Pipe | `ng g p shared/pipes/date` | `shared/pipes/date-pipe.ts` |
| Model | written by hand | `checkout/models/checkout.model.ts` |
| Routes | written by hand | `checkout/checkout.routes.ts` |
| Utils | written by hand | `checkout/utils/price.utils.ts` |

- The CLI writes no spec and no stylesheet by default (`angular.json` schematics). A `.css` file exists only when a component has styles, as `login-page.css` does above.

### `core`

- Holds non-business features the whole app needs, one folder each: `layout`, `auth`, global notifications.
- A stand-alone piece that belongs to no such feature (a single app-wide service or interceptor) goes in a folder named for its kind at the `core` root: `core/services`, `core/interceptors`.
- Do NOT put business code in `core`.

### `features`

- Holds business code, grouped by domain: `features/product`, `features/cart`, `features/checkout`.
- Do NOT list every business feature flat under `features` (`post-creation`, `post-list`, `group-card`, `group-form`, ...). Group them under their domain: `features/posts/post-creation`, `features/posts/post-list`, `features/groups/group-form`.
- Code shared by several features of one domain sits at that domain's root: `features/posts/models/post.model.ts`.
- Do NOT put loose files at the `features` root. Every file belongs to a domain.

### `shared`

- Holds dumb code only, with no business logic: presentational components, pipes, utils, in `shared/components`, `shared/pipes`, `shared/utils`. Each shared component has its own folder: `shared/components/notification/notification.ts`.
- Inputs of a shared component are generic (`title`, `message`), never business-named (`productTitle`, `productMessage`).
- Smart code used by more than one feature (`ProductCard`, `ProductApi`, `product.model.ts`) does NOT go in `shared`. It stays in its owning domain folder under `features`.

### Inside a feature

- Routed components go in the feature's `pages` folder, one folder per page. The folder is named exactly like the page files, `-page` included: `pages/address-page/address-page.ts`.
- A page folder holds only the page component's own files. Do NOT add `components` or any other sub-folder under a page.
- Non-routed components go in the feature's `components` folder, each in its own folder, even when only one page uses them: `features/checkout/components/address-form/address-form.ts`.
- All other feature code (store, utils, API, guard, directive, pipe) sits at the feature level, whether one page or several use it.
- Models, stores, and utils always go in their own folder, even a single file: `models/checkout.model.ts`, `store/checkout-store.ts`, `utils/price.utils.ts`.
- For other kinds, start flat at the feature root and create per-kind folders (`guards`, `services`) as soon as more than one file of that kind is expected. Do not add those for a single file.
- Every feature declares its routes in its own `<feature>.routes.ts` at the feature root, even when it has only one route. The file exports `<feature>Routes` (`typographyRoutes` in `typography.routes.ts`), and each route lazy-loads its page with `loadComponent`.
- `src/app/app.routes.ts` holds no page routes. It mounts each feature with `loadChildren` pointing at that feature's routes file, plus app-level redirects.
- A spec file, when one is written, sits next to the file it tests.

## Design System

The UI follows Material Design 3 (M3). Angular Material supplies the components and the M3 tokens. Tailwind supplies the utility classes, and its theme is mapped onto those tokens.

References:

- M3: https://m3.material.io/
- Color roles: https://m3.material.io/styles/color/roles
- Typography: https://m3.material.io/styles/typography/applying-type
- Shape: https://m3.material.io/styles/shape/corner-radius-scale
- Elevation: https://m3.material.io/styles/elevation/applying-elevation
- States: https://m3.material.io/foundations/interaction/states/state-layers
- Motion: https://m3.material.io/styles/motion/easing-and-duration/applying-easing-and-duration
- Breakpoints: https://m3.material.io/foundations/layout/breakpoints/overview
- Spacing: https://m3.material.io/foundations/layout/grids-spacing/spacing
- Angular Material theming: https://material.angular.dev/guide/theming
- Tailwind theme: https://tailwindcss.com/docs/theme

### Tailwind theme

- Tailwind's default theme is replaced in `src/theme/` by the M3 tokens (`--mat-sys-*`) that the Angular Material theme defines. Tailwind's own palette, type scale, radii, shadows, easings, and breakpoints do not exist in this project. Classes such as `bg-blue-500`, `text-white`, `text-lg`, `font-semibold`, `rounded-2xl`, `shadow-md`, and `md:flex` produce nothing.
- Style in templates with Tailwind utilities. Color, type, radius, shadow, easing, and breakpoint utilities take only the M3 names listed below.
- Do NOT use arbitrary values for color, typography, corner radius, or shadow, such as a hex color or a pixel font size in square brackets. Do NOT hard-code them in component styles either.
- The theme is one file per concern in `src/theme/`: `colors.css`, `states.css`, `typography.css`, `shape.css`, `elevation.css`, `motion.css`, `breakpoints.css`, `scrollbar.css`, `selection.css`. `src/styles.css` only imports them. Do NOT put theme variables in `src/styles.css`.
- Do NOT add a value to a file in `src/theme/` unless it is an M3 token or an M3 value.
- Tokens switch between light and dark by themselves. Do NOT use `dark:` variants.
- Spacing and sizing use Tailwind's default scale, which steps in 4px.

### Color roles

Apply colors only in the pairs below. A fill and the content on it are a matched pair, and mixing pairs breaks contrast.

| Fill | Text and icons on it | Use for |
| --- | --- | --- |
| `bg-primary` | `text-on-primary` | The most prominent components: high-emphasis buttons and active states |
| `bg-primary-container` | `text-on-primary-container` | A standout fill against the surface for key components, such as a floating action button |
| `bg-secondary` | `text-on-secondary` | Less prominent components that need no immediate attention |
| `bg-secondary-container` | `text-on-secondary-container` | Recessive components: tonal buttons, filter chips, the selected state of a navigation item |
| `bg-tertiary` | `text-on-tertiary` | Small accents that need special emphasis without urgency, such as a badge |
| `bg-tertiary-container` | `text-on-tertiary-container` | A contrasting container that draws attention to one element, such as an input field |
| `bg-error` | `text-on-error` | Error states that must grab attention |
| `bg-error-container` | `text-on-error-container` | An error fill against the surface, such as a box holding error text |
| `bg-surface` | `text-on-surface` | The default background |
| `bg-surface-container-lowest`, `-low`, `bg-surface-container`, `-high`, `-highest` | `text-on-surface` | Containers such as cards, sheets, dialogs, and navigation areas. `bg-surface-container` is the default. The other four add hierarchy and nesting |
| `bg-inverse-surface` | `text-inverse-on-surface` | Elements that must contrast with the surrounding UI, such as a snackbar |

- Do NOT put an `on-` color on any fill other than its own. `text-on-primary` goes only on `bg-primary`.
- `container` roles are fills. Do NOT use a container color for text or icons.
- Primary is for the most important actions. Secondary is for elements that need less emphasis. Tertiary is for small accents that need special emphasis without urgency, such as a badge.
- Every role works with every color utility: `bg-`, `text-`, `border-`, `fill-`, `stroke-`, `outline-`, `ring-`, `decoration-`.
- On `surface` and every surface container, main text and icons are `text-on-surface`. Lower-emphasis text and icons are `text-on-surface-variant`.
- The usual page uses `surface` for the body area and `surface-container` for the navigation area. A region keeps the same color roles at every breakpoint.
- Overlapping areas and components use different surface roles so they read as separate.
- `text-primary` is for high-emphasis text and icons on a surface. `text-error` is for error text and icons.
- A link on a surface uses the primary color and is underlined.
- On `inverse-surface`, actionable text such as a text button uses `text-inverse-primary`.
- `border-outline` is for important boundaries, such as the outline of a text field. Do NOT use it for dividers or for a component that holds several elements, such as a card.
- `border-outline-variant` is for dividers, decorative lines, and card borders. Do NOT use it as the only boundary of an interactive target unless the text or icon inside the target has 4.5:1 contrast.
- Do NOT use the add-on roles (`primary-fixed`, `primary-fixed-dim`, `surface-dim`, `surface-bright`, and the like) unless asked.
- `background`, `on-background`, `surface-variant`, `surface-tint`, `neutral10`, and `neutral-variant20` are in the theme only because Angular Material uses them internally. Do NOT use them in app code. Use the surface roles instead.

### Interaction states

- Hover, focus, pressed, and dragged states are a state layer: an overlay in the element's content color at the token opacity. Write it as an opacity modifier on the content color: `/hover`, `/focus`, `/pressed`, `/dragged`. For example, an element with no fill and `text-on-surface` content takes `hover:bg-on-surface/hover`.
- An element shows one state layer at a time.
- Disabled content uses `bg-on-surface/12` for the fill and `text-on-surface/38` for text and icons. Do NOT use any other opacity for it.
- A disabled element cannot be focused, pressed, or dragged, and shows no hover state.
- An element reached by keyboard shows a visible focus ring.
- An interactive target is at least 48 by 48 px.

### Typography

The type scale has five roles, each in three sizes. Sizes below are font size / line height in px, for large, medium, small.

| Role | Classes | Sizes | Use for |
| --- | --- | --- | --- |
| Display | `text-display-lg`, `-md`, `-sm` | 57/64, 45/52, 36/44 | Short, important text or numerals. The largest text on screen, best on large screens |
| Headline | `text-headline-lg`, `-md`, `-sm` | 32/40, 28/36, 24/32 | Short, high-emphasis text that marks a primary passage or an important region, such as a dialog headline |
| Title | `text-title-lg`, `-md`, `-sm` | 22/28, 16/24, 14/20 | Medium-emphasis text that stays short and divides secondary passages or regions, such as an app bar title or a category header |
| Body | `text-body-lg`, `-md`, `-sm` | 16/24, 14/20, 12/16 | Longer passages of text. `text-body-md` is the default and is already set on `body` |
| Label | `text-label-lg`, `-md`, `-sm` | 14/20, 12/16, 11/16 | Text inside components and very small text such as captions. Buttons use `text-label-lg` |

- Text takes exactly one type role class. The class sets size, line height, letter spacing, and weight together. Do NOT change any of them separately.
- The only weight changes allowed are `font-medium` and `font-bold` for emphasis inside a passage, and `font-label-lg-prominent` and `font-label-md-prominent` for a selected or active label.
- Display, headline, and `text-title-lg` text also takes `font-brand`. Every other role uses `font-plain`, which is the page default. Each role also has its own family class, such as `font-title-lg`, for the case where one role's font is overridden in the theme.
- Pick the heading element (`h1` to `h6`) for document structure and the type role class for appearance. The two are independent.
- A screen does not need all fifteen styles. Use the few that give clear hierarchy, and avoid neighbouring sizes that barely differ.
- Text color defaults to `text-on-surface`, with `text-on-surface-variant` as the lower-emphasis alternative.
- Numbers in tables and values that change often, such as clocks and counters, use tabular figures (`tabular-nums`).

### Shape

- Corner radius comes from `rounded-xs` (4px), `rounded-sm` (8px), `rounded-md` (12px), `rounded-lg` (16px), `rounded-xl` (28px), `rounded-full`.
- One-sided shapes come from `rounded-xs-top`, `rounded-lg-top`, `rounded-lg-start`, `rounded-lg-end`, and `rounded-xl-top`.
- M3 also defines 20px, 32px, and 48px steps. Angular Material does not ship them, so do not use them.
- Match the Angular Material component the element most resembles: `xs` for snackbar-like and tooltip-like elements, `md` for cards, `lg` for floating-action-button-like elements, `xl` for dialogs, `full` for buttons, avatars, and pills.
- Do NOT put `lg`, `xl`, or `full` corners on an information-dense container, since large corners clip its content.
- A rounded element nested inside another does not reuse the outer radius. Its radius is the outer radius minus the padding between them, written with `calc()` from the outer token, such as `var(--mat-sys-corner-large)` minus 8px. This is the one allowed arbitrary radius.

### Elevation

- Separate surfaces by tone first: give overlapping areas different surface roles. That is the M3 default.
- Add a shadow only when the background is busy or patterned, when an element floats above the content, or when an element lifts on interaction. Use as few elevation levels as possible.
- Shadows come from `shadow-1` to `shadow-5`. An element at rest uses no shadow or `shadow-1` to `shadow-3`.
- `shadow-4` and `shadow-5` are reserved for interaction states such as hover and drag.
- A scrim under a modal element uses `bg-scrim/32`.

### Motion

| Transition | Small or utility | Large or expressive |
| --- | --- | --- |
| Begins and ends on screen | `ease-standard duration-300` | `ease-standard duration-500` |
| Enters the screen | `ease-standard-decelerate duration-250` | `ease-emphasized-decelerate duration-400` |
| Exits the screen | `ease-standard-accelerate duration-200` | `ease-emphasized-accelerate duration-200` |

- A bare `transition` class already uses the standard easing at 200ms.
- Scale the duration with the area the transition covers: up to 200ms for small changes, 250–400ms for medium ones, 450–600ms for large ones.
- An exit is shorter than the matching enter.
- Do NOT use a transition without easing.

### Layout and spacing

The responsive variants are the M3 breakpoints:

| M3 breakpoint | Width | Tailwind variant |
| --- | --- | --- |
| Compact | under 600px | none (the base styles) |
| Medium | 600–839px | `medium:` |
| Expanded | 840–1199px | `expanded:` |
| Large | 1200–1599px | `large:` |
| Extra-large | 1600px and up | `extra-large:` |

- Tailwind's default `sm:`, `md:`, `lg:`, `xl:`, and `2xl:` variants do not exist in this project.
- Use one pane below 840px, two panes from 840px, and up to three from 1600px. Two panes between 600px and 839px are allowed only for low-density content.
- A larger window reveals, divides, or repositions content. It does not just scale the same layout up.
- Keep text at 40–60 characters per line at every breakpoint.
- Swap a component for another across breakpoints only when the two do the same job.
- Similar elements get the same spacing and size.
- Related elements sit closer together than unrelated ones, and an action sits next to the content it affects.
- Give the most important content the most space.

### Scrollbar

- Every scrollbar in the app is styled globally by `src/theme/scrollbar.css`. Do NOT style scrollbars in components or templates.
- The thumb is `secondary` on a transparent track, since a scrollbar is a less prominent component that needs no immediate attention. It is `on-surface` when the user prefers more contrast. Both keep at least 3:1 contrast against the surface.
- Chromium and Safari use `::-webkit-scrollbar`: a 12px slot with a pill thumb that is 4px wide at rest and 8px on hover or drag, with no arrow buttons. The thumb grows by shrinking its transparent border, so the slot width never changes and layout does not shift.
- Firefox uses `scrollbar-width: thin` and `scrollbar-color`, applied only where `::-webkit-scrollbar` is unsupported. Setting either property disables `::-webkit-scrollbar` in Chromium, so do NOT set them outside that `@supports` block.
- Do NOT transition or animate scrollbar colors or sizes.
- Do NOT hide a scrollbar with `scrollbar-width: none` or `display: none` on a region that scrolls. A scrollable region that holds no focusable element takes `tabindex="0"` so keyboard users can scroll it.

### Text selection

- Text selection is styled globally by `src/theme/selection.css`. Do NOT style `::selection` in components or templates.
- Selected text is an active state, so it takes the primary family as a matched pair: `primary-container` fill with `on-primary-container` text. It is `primary` with `on-primary` when the user prefers more contrast.
- Always set the fill and the text color together. Do NOT use a translucent primary overlay, since it drops text below 4.5:1 in dark mode.

### Icons

- Every icon is a Hugeicons icon: `<hugeicons-icon [icon]="..." />` from `@hugeicons/angular`, with the icon imported by name from `@hugeicons/core-free-icons` (`import { Mail01Icon } from '@hugeicons/core-free-icons'`).
- Do NOT use `mat-icon`, Material Symbols, icon fonts, or inline SVG icons.
- Import each icon by name. Do NOT use `import * as` on the icon package.
- Leave `color` at its `currentColor` default so the icon takes the text color role of its container.
- An icon-only button has visible or visually hidden (`sr-only`) text that names it.

### Angular Material components

- Use an Angular Material component whenever one exists for the job. Build a custom element only when none fits, and style it with the tokens above.
- The theme lives in `src/theme/material-theme.scss` and is defined with `mat.theme`.
- Change a system token with `mat.theme-overrides`. Change one component's tokens with its own mixin, `mat.<component>-overrides` (for example `mat.card-overrides`). Both go in `src/theme/material-theme.scss`.
- Do NOT style Angular Material's internal DOM or classes (`.mat-mdc-*`, `.mdc-*`), do NOT use `::ng-deep`, and do NOT set `--mat-*` component variables by hand.
- On an Angular Material component, Tailwind classes may only place and size the host: margin, width, and flex or grid placement.
- Use the M3 APIs only. Do NOT use the M2 ones (`mat.m2-*`, `mat.define-theme`, `mat.define-light-theme`, `mat.define-dark-theme`).
- Keep `density: -4`. Ask before changing it, since smaller controls can fail accessibility.

## Accessibility Requirements

- It MUST pass all AXE checks.
- It MUST follow all WCAG AA minimums, including focus management and color contrast.
- Do NOT add ARIA attributes (`aria-*`, `role`). Get semantics and accessible names from native HTML instead: the right element (`button`, `nav`, `label`), `alt` text, and visible or visually hidden text.
- If an AXE check cannot pass without an ARIA attribute, ask before adding one.

## Components

- Keep components small and focused on a single responsibility
- Use `input()` and `output()` functions instead of decorators
- Use `model()` for two-way bound properties with `[(prop)]` syntax instead of pairing `input()` with `output()`
- Use `computed()` for derived state
- Use `linkedSignal()` for state derived from multiple reactive sources that must stay synchronized
- Never mix a template or styles into the `.ts` file, however small the component. Do NOT use `template` or `styles` in the decorator. The template goes in `<name>.html` with `templateUrl`, and styles, when the component has any, go in `<name>.css` with `styleUrl`
- Prefer Signal Forms (`@angular/forms/signals`) for new forms. They are stable in Angular v22+ and provide signal-based state, type-safe field access, and schema-based validation
- When not using Signal Forms, prefer Reactive forms instead of Template-driven ones
- Do NOT use `ngClass`, use `class` bindings instead
- Do NOT use `ngStyle`, use `style` bindings instead
- Do NOT import `CommonModule`, import only the directives and pipes the template uses, such as `AsyncPipe` or `DatePipe`
- Template and style paths are relative to the component TS file.

## State Management

- Use signals for local component state
- Use `computed()` for derived state
- Keep state transformations pure and predictable
- Do NOT use `mutate` on signals, use `update` or `set` instead

## Templates

- Keep templates simple and avoid complex logic
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`, `*ngSwitch`
- Use the async pipe to handle observables
- Do not assume globals like (`new Date()`) are available.

## Services

- Design services around a single responsibility
- Prefer the `@Service` decorator over `@Injectable({providedIn: 'root'})` for new singleton services (Angular v22+)
- Use the `inject()` function instead of constructor injection
