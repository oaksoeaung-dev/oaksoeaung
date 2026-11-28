# Oak Soe Aung

A living Angular project: my personal portfolio, and a playground for what I am learning about modern Angular. I use it to practice, test ideas, and keep notes on the patterns that work, with signals, Material 3, Tailwind CSS, and a documented design system.

## What's inside

### Design system pages

- **Color** (`/color`): every Material Design 3 color role in the theme, laid out as a palette. Select a role to read where it is used and when to use it.
- **Typography** (`/typography`): the full M3 type scale with baseline and emphasized weights, plus every text element a real page uses, including headings, inline text, lists, quotes, code, and tables.

Both pages have a sticky "On this page" list that highlights the current section and scrolls smoothly.

### App shell

- A floating, collapsible sidebar with nested menus built on Angular Material's tree. On wide screens it collapses to an icon rail, and on small screens it becomes a modal drawer.
- A floating top bar that stays at the top of the page.
- A light, dark, and system theme switcher that remembers your choice and applies it before the first paint.
- The keyboard shortcut <kbd>Ctrl</kbd> + <kbd>B</kbd> toggles the sidebar.

### Portfolio (in progress)

The sidebar already lists the portfolio pages: Home, About, Projects, Experience, Skills, Blog, Resume, and Contact. Pages that are not built yet show a "Coming soon" page.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | [Angular](https://angular.dev) 22, with standalone components, signals, zoneless change detection, and the new control flow |
| Components | [Angular Material](https://material.angular.dev) and the CDK, themed with Material Design 3 |
| Styling | [Tailwind CSS](https://tailwindcss.com) 4, with its theme mapped onto the M3 design tokens |
| Icons | [Hugeicons](https://hugeicons.com) |
| Language | TypeScript 6 |
| Formatting | Prettier |

## Getting started

You need [Node.js](https://nodejs.org) and npm.

```bash
npm install
npm start
```

Then open `http://localhost:4200/`. The app reloads when you change a source file.

| Command | What it does |
| --- | --- |
| `npm start` | Runs the development server |
| `npm run build` | Builds for production into `dist/` |
| `npm run watch` | Rebuilds in development mode on every change |

## Project structure

```
src/
├── app/
│   ├── core/        App-wide, non-business code
│   │   ├── layout/        App shell, sidebar, and menu model
│   │   ├── theme/         Theme store and switcher
│   │   └── coming-soon/   Placeholder for pages not built yet
│   ├── features/    Business features, one folder per domain
│   │   ├── color/
│   │   └── typography/
│   └── shared/      Presentational components and types used across features
└── theme/           M3 tokens mapped onto Tailwind, one file per concern
```

Each feature has its own `<feature>.routes.ts` and is lazy-loaded from `app.routes.ts`.

## Conventions

The project follows two documents in the repository root:

- **[DESIGN.md](DESIGN.md)**: the design system, covering color roles, the type scale, spacing, shape, elevation, motion, and component rules. Every template and style follows it.
- **[CLAUDE.md](CLAUDE.md)**: the coding conventions, covering file and class naming, folder structure, Angular and TypeScript practices, and accessibility.

A few highlights:

- Components, services, and other Angular files are created with the Angular CLI (`ng generate`).
- Classes drop the `Component` and `Service` suffixes: `AppShell` lives in `app-shell.ts`.
- Colors, type, spacing, and radii come only from the design tokens. There are no hard-coded values.
- Accessibility comes first. Pages use native HTML semantics and meet WCAG AA contrast in both light and dark themes.

## License

This is a personal project. Feel free to look around and learn from it.
