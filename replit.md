# Treasure Box Jewelers

A full-stack e-commerce site for Treasure Box — a luxury jewelry brand blending hip-hop street culture with premium fine jewelry. Black, white, and gold aesthetic throughout.

## Run & Operate

- `pnpm --filter @workspace/treasure-box run dev` — run the frontend (assigned port via workflow)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, Framer Motion, shadcn/ui, wouter routing
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — single source of truth for all API contracts
- `lib/db/src/schema/` — Drizzle ORM table definitions (products, categories, hero_slides, cart_items, orders, custom_requests, newsletter)
- `artifacts/api-server/src/routes/` — Express route handlers (products, categories, hero-slides, cart, orders, custom-requests, newsletter)
- `artifacts/treasure-box/src/` — React frontend
- `artifacts/treasure-box/public/products/` — generated product images
- `artifacts/treasure-box/public/hero/` — generated hero slideshow images

## Architecture decisions

- Contract-first API: OpenAPI spec → Orval codegen → typed React Query hooks + Zod validators
- Cart stored by `sessionId` (UUID in localStorage) — no auth required
- Images served from `/public/` — generated via AI during build, not external URLs
- Random products endpoint uses `ORDER BY RANDOM()` for the rotating homepage showcase
- All DB migrations handled by Drizzle push in dev; Replit publish handles prod

## Product

- **Homepage**: fullscreen hero slideshow (auto-advances every 5s), rotating product showcase (refreshes every 8s), featured collections, trending pieces, newsletter signup
- **Shop**: product grid with category, search, price filters
- **Category pages**: per-category product browsing
- **Product detail**: image gallery, add to cart, related products
- **Cart & Checkout**: full cart management, order placement
- **Custom Jewelry**: bespoke request form (metal type, stone, budget, description)
- **About & Contact**: brand story and contact form

## User preferences

- Black, white, and gold color theme — no other colors
- TB monogram logo (circle emblem) + "TREASURE BOX" wordmark both in use
- Mix of hip-hop jewelry and lavish fine jewelry aesthetic
- Hyper-interactive with smooth animations
- No emojis in the UI

## Gotchas

- Always run codegen after spec changes: `pnpm --filter @workspace/api-spec run codegen`
- Frontend uses `@assets/` alias pointing to `attached_assets/` for the logo files
- Hero images at `/hero/hero*.png`, product images at `/products/*.png`
- Cart requires a `sessionId` query param (stored in localStorage under `tb_cart_session_id`)

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
