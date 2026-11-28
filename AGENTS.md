# AGENTS.md — Built by Vets (`builtbyvets.app`) Engineering Guide

This file documents the architecture, conventions, Stripe integration, and verification workflow for AI agents and engineers working on **Built by Vets** (`builtbyvets.app`).

---

## 1. Purpose & Stack
- **Role:** Umbrella marketing, licensing, and deployment hub for the **Built by Vets** software suite (business applications built by US military veterans).
- **Platform:** Cloudflare Workers (`nitro` preset `'cloudflare-module'` + `nodejs_compat`), configured in `wrangler.jsonc` (`name: "builtbyvets-app"`).
- **Framework:** TanStack Start (`@tanstack/react-start`), TanStack Router (`src/routes/`), Vite 8, Nitro v3, React 19, TypeScript (strict), Tailwind CSS v4, `lucide-react`, `zod`.
- **Payments:** Pure Web `fetch()` Stripe Checkout API (`subscription` & `payment` modes) + Web Crypto HMAC-SHA256 webhook signature verification (`src/server/stripe.ts`), zero Node SDK dependencies.

---

## 2. Repository Structure
- `wrangler.jsonc` — Cloudflare Worker config (`builtbyvets-app`, `nodejs_compat`, observability enabled, `APP_BASE_URL`).
- `src/data/apps.ts` — Single source of truth for all applications under the Built by Vets umbrella (`Pocket365`, `Title Forge`, `PocketCRM`, `SiteDig`): metadata, status, subdomain, migration notices, features, deployment options, and per-tier Stripe Price env keys.
- `src/components/` — Clean Executive SaaS UI (`SiteHeader.tsx`, `SiteFooter.tsx`, `PricingCard.tsx`).
- `src/routes/`:
  - `__root.tsx` — Root HTML document, SEO metadata, header/footer shell, 404 fallback.
  - `index.tsx` — Built by Vets umbrella home page (mission, app portfolio grid, deployment models).
  - `apps.$slug.tsx` — Dynamic per-app landing page (`/apps/pocket365`, `/apps/titleforge`, `/apps/pocketcrm`, `/apps/sitedig`).
  - `checkout.success.tsx` & `checkout.cancel.tsx` — Post-Stripe Checkout landing pages.
  - `api/webhooks/stripe.ts` — Raw HTTP POST endpoint (`/api/webhooks/stripe`) verifying `stripe-signature` and logging structured `[BuiltByVets Stripe]` events.
- `src/server/`:
  - `config.ts` — Reads Cloudflare Worker bindings (`globalThis.__env__`) with `process.env` fallback.
  - `stripe.ts` — Pure-fetch Stripe Checkout Session creation & constant-time HMAC-SHA256 webhook verification.
  - `functions/checkout.ts` — Zod-validated `createAppCheckoutFn` server function. **Important:** Keep `src/server/functions/*.ts` exporting only `createServerFn` functions (and TypeScript types) so Vite cleanly strips server code from client bundles.

---

## 3. Adding a New Application
1. Add a new entry to `BUILT_BY_VETS_APPS` in `src/data/apps.ts` with a unique `slug`, `appUrl`, `features`, `deploymentOptions`, and `pricingTiers`.
2. For each paid tier, specify a `stripePriceEnvKey` (e.g., `STRIPE_PRICE_NEWAPP_PRO`) and document it in `.env.example` and `README.md`.
3. The app automatically appears in the header, footer, umbrella home catalog, and its own `/apps/<slug>` landing page.

---

## 4. Security & Runtime Invariants
- Never import `node:fs`, `node:dns`, `node:net`, or native Node addons in runtime code; keep everything 100% Cloudflare Workers compatible.
- Never log `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, or sensitive customer payment details in `console.*` edge logs.
- Always verify `stripe-signature` via `verifyStripeWebhookSignature()` before trusting any webhook payload.

---

## 5. Verification Workflow
Before committing or pushing, always run:
```bash
npm run build && npm run typecheck && npm run lint && npm test
```
Note: `npm run build` must run before `tsc --noEmit` on a fresh checkout so TanStack Start generates `src/routeTree.gen.ts`.
