# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

# GPAboard

Web app to log subjects and grades, and compute averages, progress and
"what do I need to pass". UI text is in Spanish; code and comments in English.
Planned stack: Next.js + TypeScript + Tailwind + Supabase (Postgres + Auth) + Vitest.

## Rules
- All grade math lives in `src/lib/grades.ts` as pure functions (no React, no database) and must have tests.
- Colombian scale: 0 to 5, pass at 3.0. Weights are percentages that add up to 100.
- Never put the Supabase `service_role` key in the app. Security comes from Row Level Security.
- This is a learning project: explain new concepts briefly and keep changes small.

## Commands

- `npm run dev` — dev server at http://localhost:3000 (also rewrites the managed blocks in `AGENTS.md`)
- `npm run build` — production build; also the way to type-check (there is no separate `tsc` script)
- `npm run start` — serve the production build
- `npm run lint` — ESLint (flat config, `eslint-config-next` core-web-vitals + typescript)
- `npm test` — Vitest (added in Step 1)

## Stack and configuration

- **Next.js 16.5 / React 19.3, App Router only**, under `src/app/`. Path alias `@/*` → `src/*`.
- Versions are newer than most training data: before using any Next.js API, check `node_modules/next/dist/docs/` (`app/` for guides and API reference, `messages/` for explanations of build/runtime errors such as the `blocking-prerender-*` ones).
- `next.config.ts` enables **`cacheComponents`** and **`partialPrefetching`**. With Cache Components on, uncached dynamic data (request APIs, `Date.now()`, `Math.random()`, uncached fetches) must be inside a `<Suspense>` boundary or marked with `"use cache"`; otherwise prerendering fails with a `blocking-prerender-*` error.
- Layouts/pages use the global typed route helpers (e.g. `LayoutProps<"/">`, `PageProps<...>`), generated into `.next/types` by dev/build — no import needed.
- **Tailwind CSS v4**, loaded via the `@tailwindcss/turbopack` loader configured under `turbopack.rules` in `next.config.ts` (there is no PostCSS config and no `tailwind.config.*`). Theme tokens are defined in CSS with `@theme inline` in `src/app/globals.css`; light/dark switches on `prefers-color-scheme` via the `--background`/`--foreground` variables.
- Fonts: Geist and Geist Mono via `next/font/google`, exposed as `--font-geist-sans` / `--font-geist-mono` and mapped to Tailwind's `font-sans` / `font-mono`.
