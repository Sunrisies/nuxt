# AGENTS.md

## Project Overview

Nuxt 4 blog web application with two layouts: public web (`(web)` route group) and admin (`(admin)` route group). Uses mock data currently, with server API routes available for backend integration.

## Quick Commands

```bash
bun run dev        # Start dev server (http://localhost:3000)
bun run build      # Build for production
bun run preview    # Preview production build
bunx nuxi prepare  # Generate TypeScript types
```

## Architecture

- **Routing**: File-based routing under `app/pages/` with route groups `(web)` and `(admin)`
- **Layouts**: `default.vue` (web), `admin.vue` (admin) in `app/layouts/`
- **Data**: Mock data in `app/data/mock.ts` — all article/category/tag types defined here
- **APIs**: Server routes in `server/api/` using `defineEventHandler`
- **Components**: Shared components in `app/components/`

## Key Conventions

- Package manager: **bun** (not npm/yarn)
- Vue components: `<script setup lang="ts">`, PascalCase filenames
- Styles: Tailwind CSS utility classes preferred, scoped styles when needed
- TypeScript: Prefer `const`, type inference, optional chaining `?.`, nullish coalescing `??`
- Markdown rendering: `@comark/nuxt` module provides `<Markdown>` component
- Content module: `@nuxt/content` is configured (v3)

## Deployment

Build output in `.output/` directory — all dependencies inlined via `nitro.noExternals: true`. Run with:

```bash
node .output/server/index.mjs
```

## Existing Instruction Files

- `CLAUDE.md` — detailed code style and component conventions
