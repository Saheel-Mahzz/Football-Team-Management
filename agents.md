<!-- # Budget Tracker - Agent Instructions

## Overview
Simple personal budget tracker (MVP) using browser `localStorage` (no backend/auth yet).

## Tech Stack
-React, TypeScript (strict), Tailwind CSS, pnpm

## Commands
- Dev server: `pnpm dev`
- Lint: `pnpm lint`
- Type check: `npx tsc --noEmit`
- Build: `pnpm build`

## Folder Structure
- `src/app/` — pages and layouts
- `src/components/` — reusable UI components
- `src/types/` — TypeScript types/interfaces
- `src/lib/` — storage helpers and utility functions

## Code Rules
- Avoid `any`; define explicit types in `src/types/`.
- Keep components small and focused (split if one gets messy).
- Reuse existing Tailwind patterns; keep styling simple and responsive.

## Boundaries & Workflow
- Ask before installing any new npm package.
- Do not modify unrelated files or config files without asking.
- For changes touching more than 2 files, show a short plan first and wait for approval.
- After code edits, run `npx tsc --noEmit` and `pnpm lint` (or state if you couldn't run them). -->


# Budget Tracker - Agent Instructions

## Overview
Simple personal budget tracker (MVP) using browser `localStorage` (no backend/auth yet).

## Tech Stack
- React (Vite), TypeScript (strict), Tailwind CSS, pnpm

## Commands
- Dev server: `pnpm dev`
- Lint: `pnpm lint`
- Type check: `pnpm exec tsc --noEmit`
- Build: `pnpm build`

## Folder Structure
- `src/main.tsx` — app entry point
- `src/App.tsx` — root component
- `src/components/` — reusable UI components
- `src/hooks/` — custom hooks (e.g. `localStorage` sync)
- `src/types/` — TypeScript types/interfaces
- `src/lib/` — storage helpers and utility functions

## Code Rules
- Functional components only; avoid `any` and define explicit types in `src/types/`.
- Keep components small and focused; move logic into `src/hooks/` or `src/lib/` when it grows.
- Derive values during render instead of adding unnecessary `useEffect`.
- Reuse existing Tailwind patterns; keep styling simple and responsive.

## Boundaries & Workflow
- Ask before installing any new npm package.
- Do not modify unrelated files or config files (`vite.config.*`, `tsconfig.*`, etc.) without asking.
- For changes touching more than 2 files, show a short plan first and wait for approval.
- After code edits, run type check and `pnpm lint` (or state if you couldn't run them).
