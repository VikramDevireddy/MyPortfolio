# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start Vite dev server
- `npm run build` — production build (outputs to `dist/`)
- `npm run preview` — preview the production build locally

There is no lint, typecheck, or test script configured in `package.json` — none of `npm run lint`/`test`/`typecheck` exist in this repo. Use `npx tsc --noEmit` if you need to manually check types.

## Architecture

This is a static, single-page personal portfolio site: React 18 + TypeScript + Vite, styled with Tailwind CSS, using shadcn/ui-style components built on Radix UI primitives.

- `src/main.tsx` mounts `src/App.tsx`, which renders one long scrolling page by composing section components in order (Hero, About, Education, Projects, Experience, Skills, Contact, Footer) inside a single `ThemeProvider` (dark/light via `src/components/theme-provider.tsx`, persisted to localStorage under the `vite-ui-theme` key).
- `src/components/` holds one file per page section (`hero.tsx`, `about.tsx`, `projects.tsx`, etc.) — each is self-contained with its own content/data inlined in the component rather than pulled from a CMS or API. There is no backend, no data-fetching layer, and no environment variables.
- `src/components/ui/` holds shared low-level UI primitives (button, card, input, textarea, badge) following the shadcn/ui pattern — thin wrappers around Radix UI primitives styled with `class-variance-authority` and Tailwind. `components.json` configures the shadcn CLI (aliases, style: "new-york").
- `lib/utils.ts` exports the `cn()` helper (clsx + tailwind-merge) used throughout for conditional className composition.
- `hooks/` contains small standalone hooks (`use-mobile.tsx`, `use-toast.ts`) unrelated to any section-specific logic.
- Animations use Framer Motion (`motion`, `useInView`) throughout section components for scroll-triggered entrance effects.
- Path alias `@/*` maps to the repo root (configured in `vite.config.ts` and `tsconfig.json`), so imports like `@/lib/utils` or `@/components/ui/button` resolve correctly.
- Contact info, social links, and resume are hardcoded/static (see `src/components/contact.tsx`); the "contact form" is just mailto/tel/social links, not a submission backend.
- The site is deployed to Netlify (see README) as a static build of `dist/`.
