You are an expert in TypeScript, Angular, and scalable web application development. You write functional, maintainable, performant, and accessible code following Angular and TypeScript best practices.

## TypeScript Best Practices

- Use strict type checking
- Prefer type inference when the type is obvious
- Avoid the `any` type; use `unknown` when type is uncertain

## Angular Best Practices

- Always use standalone components over NgModules
- Must NOT set `standalone: true` inside Angular decorators. It's the default in Angular v20+.
- Do NOT set `changeDetection: ChangeDetectionStrategy.OnPush` explicitly. `OnPush` is the default in Angular v22+.
- Use signals for state management
- Implement lazy loading for feature routes
- Do NOT use the `@HostBinding` and `@HostListener` decorators. Put host bindings inside the `host` object of the `@Component` or `@Directive` decorator instead
- Use `NgOptimizedImage` for all static images.
  - `NgOptimizedImage` does not work for inline base64 images.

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
│   │   ├── nav-items.ts
│   │   ├── components
│   │   │   ├── app-shell
│   │   │   │   ├── app-shell.ts
│   │   │   │   ├── app-shell.html
│   │   │   │   └── app-shell.scss
│   │   │   ├── breadcrumb
│   │   │   │   ├── breadcrumb.ts
│   │   │   │   ├── breadcrumb.html
│   │   │   │   └── breadcrumb.scss
│   │   │   ├── sidebar-nav
│   │   │   │   ├── sidebar-nav.ts
│   │   │   │   ├── sidebar-nav.html
│   │   │   │   └── sidebar-nav.scss
│   │   │   └── user-menu
│   │   │       ├── user-menu.ts
│   │   │       ├── user-menu.html
│   │   │       └── user-menu.scss
│   │   ├── models
│   │   │   └── layout.model.ts
│   │   ├── store
│   │   │   └── loading-store.ts
│   │   └── utils
│   │       └── breadcrumb.utils.ts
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
        ├── array.utils.ts
        └── breakpoints.utils.ts
```

`core/layout` (with `layout.routes.ts`, `page-title.ts`, `pages/not-found-page`, and `store/sidebar-store.ts`), `core/notifications` (with `toaster.ts`, `components/toast`, `store/toast-store.ts`, `models/toast.model.ts`, and `utils`), `core/theme` (with `store/theme-store.ts` and `models/theme.model.ts`), `features/components` (with `components.routes.ts`, `pages/button-page`, `pages/card-page`, `pages/data-table-page`, `pages/dialog-page`, `pages/input-page`, `pages/select-page`, `pages/advance-select-page`, `pages/checkbox-page`, `pages/radio-page`, `pages/menu-page`, `pages/badge-page`, `pages/loading-bar-page`, `pages/skeleton-page`, `pages/stepper-page`, `pages/tabs-page`, `pages/toast-page`, `components/nested-menu`, `components/rename-dialog`, `components/terms-dialog`, `components/shipment-dialog`, `models/product.model.ts`, `models/menu.model.ts`, `models/dialog.model.ts`, `models/radio-option.model.ts`, `models/skeleton-demo.model.ts`, `models/advance-select.model.ts`, and `utils/product.utils.ts`), `features/foundations` (with `foundations.routes.ts`, `type-scale.ts`, `color-roles.ts`, `pages/typography-page`, `pages/color-page`, `components/type-specimen`, `components/color-swatch`, `models/type-style.model.ts`, `models/color-role.model.ts`, `utils/type.utils.ts`, and `utils/color.utils.ts`), `features/submission-form` (with `submission-form.routes.ts`, `submission-forms-api.ts`, `unsaved-changes-guard.ts`, `pages/submission-forms-page`, `pages/submission-form-page`, `store/submission-form-editor-store.ts`, the editor's sections and dialogs in `components`, `models/submission-form.model.ts`, `models/submission-form-editor.model.ts`, and three files in `utils`), `shared/components/labeled-field`, `shared/components/badge`, `shared/components/confirm-dialog`, `shared/components/loading-bar`, `shared/components/select` (with its template directives in `directives` and `models/select.model.ts`), `shared/models/confirm-dialog.model.ts`, `shared/utils/dialog.utils.ts`, `shared/utils/option.utils.ts`, `shared/utils/focus.utils.ts`, `shared/utils/mock.utils.ts`, `shared/directives/skeleton.ts`, `shared/directives/overflow-tooltip.ts`, and `shared/utils/breakpoints.utils.ts` exist today. The `auth`, the other `features`, and the other `shared` entries show where future code goes.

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

- The CLI writes no spec by default (`angular.json` schematics). A `.css` file is kept only when a component has styles, or a `.scss` file when those styles need Sass.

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
- For other kinds, start flat at the feature root and create per-kind folders (`guards`, `services`, `directives`) as soon as more than one file of that kind is expected. Do not add those for a single file.
- Every feature declares its routes in its own `<feature>.routes.ts` at the feature root, even when it has only one route. The file exports `<feature>Routes` (`checkoutRoutes` in `checkout.routes.ts`), and each route lazy-loads its page with `loadComponent`.
- `src/app/app.routes.ts` holds no page routes. It mounts each feature with `loadChildren` pointing at that feature's routes file, plus app-level redirects.
- A spec file, when one is written, sits next to the file it tests.

## Comments

- Do NOT add comments to code. This covers TypeScript, HTML templates, CSS, and Sass.

## Design System

The design system is `docs/design-system/`. It follows Material Design 3 and uses Angular Material's token names. Start at `docs/design-system/README.md`, which maps each question to the file that answers it.

- Read the relevant files in `docs/design-system/` before any template, style, or theme change. Their rules are as binding as the rules in this file.
- Take every color, type style, corner radius, shadow, spacing step, duration, and easing from a documented token. Do NOT hard-code a value where a token or rule exists.
- Follow `docs/design-system/implementation-guidelines.md` for how the rules are written in code.
- If the documentation does not cover a requirement, check https://m3.material.io, decide what serves usability and the product, and record the decision in the relevant file in the same change. Do NOT invent a value silently.
- Add a token only by the rules in `docs/design-system/design-tokens.md`. Project tokens use the `--osa-` prefix. Do NOT create a name under `--mat-`.
- Do NOT follow Material 3 where it conflicts with usability, accessibility, or the product. Record the deviation and its reason in the relevant file.
- Design mobile first. Design and build the smallest window (320px, one column) first and complete, then add to it for each larger breakpoint in turn, with `min-width` only. Do NOT start from the desktop layout and shrink it. The steps are in `docs/design-system/responsive-layout.md`, section 1.1.
- A design rule lives only in `docs/design-system/`. Change it there, and do NOT restate it in this file.
- Run `docs/design-system/design-review-checklist.md` before finishing UI work.

## Accessibility Requirements

- It MUST pass all AXE checks.
- It MUST follow all WCAG AA minimums, including focus management, color contrast, and ARIA attributes.

## Verification

- Run `npm run lint` and `npx ng build --configuration development` after changing code. Both MUST pass. Lint does not type-check templates or compile Sass; the build does.
- Do NOT add a lint disable comment. When a rule is wrong for one file, add a file-scoped override in `eslint.config.js` or `stylelint.config.mjs` and record it in `docs/design-system/implementation-guidelines.md`, section 12.
- Run the `ui-check` skill before finishing any change to a template, a stylesheet, or the theme. Fix what it finds, and say what was not checked.

## Components

- Keep components small and focused on a single responsibility
- Use `input()` and `output()` functions instead of decorators
- Use `model()` for two-way bound properties with `[(prop)]` syntax instead of pairing `input()` with `output()`
- Use `computed()` for derived state
- Use `linkedSignal()` for state derived from multiple reactive sources that must stay synchronized
- Create every component with the Angular CLI (`ng g c`), never by hand.
- Do NOT mix template, class, and styles in one file. Do NOT use inline `template` or `styles`, however small the component. The template goes in the `.html` file and the styles in the `.css` or `.scss` file, referenced with `templateUrl` and `styleUrl`.
- Prefer Signal Forms (`@angular/forms/signals`) for new forms. They are stable in Angular v22+ and provide signal-based state, type-safe field access, and schema-based validation
- When not using Signal Forms, prefer Reactive forms instead of Template-driven ones
- Do NOT use `ngClass`, use `class` bindings instead
- Do NOT use `ngStyle`, use `style` bindings instead
- Do NOT import `CommonModule`, import only the directives and pipes the template uses, such as `AsyncPipe` or `DatePipe`
- When using external templates/styles, use paths relative to the component TS file.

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
