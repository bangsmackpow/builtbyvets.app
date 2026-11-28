# Built by Vets (`builtbyvets.app`)

The umbrella platform for **Built by Vets** — a collection of focused, reliable business applications built by US military veterans.

Built with **TanStack Start**, **Tailwind CSS v4**, **Cloudflare Workers** (`nitro` `cloudflare-module`), and a pure-fetch **Stripe Checkout + Webhook** backend.

## Applications in the Catalog (`src/data/apps.ts`)

| App | Subdomain | Dedicated Landing Page | Status |
|---|---|---|---|
| **Pocket365** | `pocket365.builtbyvets.app` | `/apps/pocket365` | Live |
| **Title Forge** *(formerly Abstract)* | `titleforge.builtbyvets.app` | `/apps/titleforge` | Live |
| **PocketCRM** | `pocketcrm.builtbyvets.app` | `/apps/pocketcrm` | Early Access |
| **SiteDig** | `sitedig.builtbyvets.app` | `/apps/sitedig` | Early Access |

## Local Development

```bash
cp .env.example .dev.vars
npm install
npm run dev
```

## Verification & Deployment

```bash
npm run build && npm run typecheck && npm run lint && npm test
npm run deploy
```

Configure Stripe secrets in Cloudflare Workers:
```bash
npx wrangler secret put STRIPE_SECRET_KEY
npx wrangler secret put STRIPE_WEBHOOK_SECRET
npx wrangler secret put STRIPE_PRICE_POCKET365_PRO
npx wrangler secret put STRIPE_PRICE_POCKET365_MSP
npx wrangler secret put STRIPE_PRICE_TITLEFORGE_SOLO
npx wrangler secret put STRIPE_PRICE_TITLEFORGE_AGENCY
npx wrangler secret put STRIPE_PRICE_POCKETCRM_TEAM
npx wrangler secret put STRIPE_PRICE_POCKETCRM_SELFHOSTED
npx wrangler secret put STRIPE_PRICE_SITEDIG_PRO
npx wrangler secret put STRIPE_PRICE_SITEDIG_AGENCY
```
