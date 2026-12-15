You are an expert in TypeScript, Angular, and scalable web application development. You write functional, maintainable, performant, and accessible code following Angular and TypeScript best practices.

## TypeScript Best Practices

- Use strict type checking
- Prefer type inference when the type is obvious
- Avoid the `any` type; use `unknown` when type is uncertain
- Declare private fields and methods with `#` (`readonly #router = inject(Router)`, `#scrollBehavior()`), not the `private` keyword. Signal queries (`viewChild`, `viewChildren`, `contentChild`, `contentChildren`) are the exception: Angular rejects `#` on them (NG1053), so they keep `private`

## Comments

- Do NOT add comments to code. This covers TypeScript, HTML templates, and CSS.

## Git Commits

- A commit message is a single subject line. Do NOT add a description or body.
- Do NOT mention Claude or any AI agent in a commit message. No `Co-Authored-By` line and no "Generated with" line.

## Browser

- Do NOT open the app or any page in a browser without asking first and getting a yes. This covers Claude in Chrome, headless Chrome or Edge, DevTools scripts, and any other browser automation.
- Ask each time. A yes for one check does not cover the next.
- Without a yes, check changes with the build, the type checker, and the dev server logs instead.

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

- The CLI writes no spec and no stylesheet by default (`angular.json` schematics). A `.css` file exists only when a component has styles, as `login-page.css` does above, or a `.scss` file when those styles need Sass.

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

The design system is `DESIGN.md` at the repository root. It follows Material Design 3 and is loaded into context by the import at the end of this section.

- Follow `DESIGN.md` for every template, style, and theme change. Its rules are as binding as the rules in this file.
- Use only the classes and tokens `DESIGN.md` lists. If it has nothing for the job, ask. Do NOT invent a value.
- Do NOT add, rename, or remove a variable in `src/theme/` unless asked.
- A design rule lives only in `DESIGN.md`. Change it there, and do NOT restate it in this file.
- The front matter of `DESIGN.md` records what each token resolves to. Keep it in step with `src/theme/` when the theme changes.

@DESIGN.md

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
- Use `<name>.scss` instead of `<name>.css` only when the component's styles need Sass, such as Angular Material's `mat.<component>-overrides` mixins under `:host`. A component has one stylesheet, never both. `sidebar.scss` is the example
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
