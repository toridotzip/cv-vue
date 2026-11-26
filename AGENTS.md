# CV-Vue — Agent Guide

## Project

Personal portfolio site for portrait photographer / media artist Viktoria Köhler.
Nuxt 4 (Vue 3) app with SSR, prerendered to static HTML.

## Commands

```
npm install          # install deps (postinstall runs `nuxt prepare`)
npm run dev          # dev server on port 10100 (--host flag)
npm run build        # production build
npm run generate     # static site generation (prerender)
npm run preview      # preview built output
```

No test framework — this is a static portfolio. Lint via `@nuxt/eslint` (configured through `.nuxt/eslint.config.mjs`).

## Structure

```
app/
├── app.vue            # root layout: loading overlay + <NuxtPage>
├── pages/
│   ├── index.vue      # home: portrait + links to CV / portfolio
│   ├── cv.vue         # résumé page (static content)
│   └── ptf.vue        # portfolio: sectioned gallery with GSAP animations
├── components/        # reusable UI components
├── assets/css/
│   ├── base.css       # html/body reset (background + text color)
│   └── tailwind.css   # Tailwind v4 theme: silver palette, typography classes
public/                # static assets: images, PDF, favicon
```

## Key patterns

- **`<script setup>` only** — no Options API used anywhere.
- **Props / emits**: `defineProps()` and `defineEmits()` with explicit types (e.g. `String`, `Boolean`, `Array`). No TypeScript interfaces for props.
- **`defineExpose()`** used to expose methods from child components (e.g. `PortfolioImageGrid.resetHover`).
- **`useHead()`** from Nuxt for page titles and meta.
- **`NuxtImg`** for all images (configured with `provider: "none"` — no optimization pipeline).
- **`NuxtLink`** with `external` prop for outbound links.
- **`<Teleport to="body">`** for the image modal (avoids z-index stacking issues).
- **GSAP + SplitText** used only on the portfolio page for text animations.
- **Sections data** lives inline in `ptf.vue` (not externalized) — adding a new portfolio item means editing that file.

## Tailwind v4

- Custom color palette: `silver-50` through `silver-950` (oklch grayscale).
- Typography classes: `.head` (silver-100), `.subhead` (silver-700), `.body` (silver-400).
- Custom breakpoint: `3xl` at 130rem.
- Links get dotted underline + hover to `emerald-500`.
- `.caret` class has a blinking cursor animation.

## Gotchas

- **Dev server port is 10100** (set in `nuxt.config.ts`), not the default 3000.
- **`@nuxt/a11y` module is commented out** in config — don't uncomment it without checking.
- **Image provider is `"none"`** — `NuxtImg` passes images through as-is; no lazy loading or optimization at the framework level (rely on `loading="lazy"` attribute).
- **Prerender hook** in `nitro.hooks` logs errors to console during `npm run generate`.
- **`ptf.vue` is the largest file** (~280 lines) — contains all portfolio section data, GSAP setup, and modal logic. Splitting it out would require extracting the sections data and animation logic.
- **Tailwind v4** uses `@import "tailwindcss"` (not `@tailwind` directives). The Vite plugin is registered in `nuxt.config.ts`.
