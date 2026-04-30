@AGENTS.md

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**SwissBeauty** — a brand showcase website for SwissBeauty, a cotton product line manufactured by CGA Chile. The goal is an elegant, modern, and attractive presentation of the brand and its ~6 products. Built as a portfolio piece by Francisco Pieper.

## Tech Stack

- **Framework**: Next.js App Router (v16+) — always check `node_modules/next/dist/docs/` before using APIs
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 (uses `@import "tailwindcss"` in CSS — no `tailwind.config.js`)
- **i18n**: next-intl v4 — locales: `es` (default), `en`
- **Package manager**: pnpm
- **Linting/Formatting**: ESLint + Prettier

## Commands

```bash
pnpm dev            # Start development server
pnpm build          # Production build
pnpm start          # Start production server
pnpm lint           # Run ESLint
pnpm format         # Run Prettier (write)
pnpm format:check   # Run Prettier (check only)
pnpm type-check     # Run TypeScript compiler check (tsc --noEmit)

# Installing packages — use pnpm add, not npm install
pnpm add <package>         # Add a dependency
pnpm add -D <package>      # Add a dev dependency
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx             # Root layout (minimal pass-through)
│   ├── globals.css            # Global styles + Tailwind import
│   └── [locale]/              # next-intl locale routing
│       ├── layout.tsx         # Locale layout (html/body + NextIntlClientProvider)
│       └── page.tsx
├── components/
│   ├── layout/                # Header, Footer, Navigation
│   ├── sections/              # Page sections (Hero, ProductsSection, AboutSection, etc.)
│   └── ui/                    # Reusable atomic components (ProductCard, etc.)
├── data/
│   └── products.ts            # Static product data (source of truth)
├── i18n/
│   ├── routing.ts             # defineRouting — locales config
│   ├── request.ts             # getRequestConfig — message loading
│   └── messages/
│       ├── es.json            # Spanish translations
│       └── en.json            # English translations
├── lib/
│   └── utils.ts               # Shared utility functions
├── middleware.ts               # next-intl locale middleware
└── types/
    └── index.ts               # Shared TypeScript types
```

## Architecture Principles

**No hardcoded content** — all text goes through next-intl translation keys (`es.json` / `en.json`). Product data lives in `src/data/products.ts` and is typed. Never inline copy or product info directly in components.

**Reusable components** — every UI element that appears more than once (or could) lives in its own file under `src/components/`. Components receive data via props; they do not import from `src/data/` directly (pages/sections handle data and pass it down).

**DRY** — before creating a new component or utility, check if an existing one can be extended or reused.

**TypeScript strict** — all props, data structures, and function signatures must be typed. No `any`. Types are defined in `src/types/index.ts` or colocated when component-specific.

**Comments only when non-obvious** — code should be self-explanatory through good naming. Do not comment what the code already says (`imagePath`, `dimensions`, `unitCount` need no explanation). Comments are appropriate when the *why* is not evident, or when a value needs context that a name cannot convey (e.g., units of measurement: `/** Width in centimeters */`).

**English in the repository** — all code, variable names, comments, type names, and file names are in English. Communication between collaborators can be in Spanish, but nothing in the codebase should be in Spanish.

## i18n

next-intl v4 handles routing and translations. Locale is determined from the URL (`/es/...`, `/en/...`). The middleware in `src/middleware.ts` redirects based on `Accept-Language`. Default locale is `es`.

All user-facing strings are keys in `src/i18n/messages/es.json` and `src/i18n/messages/en.json`. Never add a string to one file without adding its translation to the other.

## Static Data

Product data is maintained in `src/data/products.ts` as a typed array. With ~6 products there is no database or CMS. To add or update a product, edit that file and update both translation files for any new text keys.

## Commit Convention

This project follows **Conventional Commits**. Every commit must have a type and a scope. The commit log serves as the project roadmap and is part of the portfolio.

```
<type>(<scope>): <short description in English, imperative mood>
```

**Types:**
- `feat` — new component, page, or feature
- `fix` — bug fix
- `chore` — config, tooling, dependencies, project setup
- `style` — visual/CSS changes with no logic change
- `refactor` — restructuring without behavior change
- `i18n` — translation or locale changes
- `docs` — documentation only

**Scope examples:** `navbar`, `hero`, `products`, `footer`, `i18n`, `config`, `types`, `layout`

**Examples:**
```
feat(hero): add animated banner with brand tagline
fix(navbar): correct active link highlight on locale switch
chore(config): set up ESLint and Prettier
i18n(products): add English translations for product descriptions
refactor(layout): extract Header into standalone component
```

## Out of Scope

- **Testing** — no test suite for this project (overkill for a static showcase site)
- **Database / CMS** — data is static; do not introduce external data dependencies
- **UI component libraries** — components are built custom with Tailwind to reinforce React learning
