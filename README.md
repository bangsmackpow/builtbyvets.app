# Built by Vets (`builtbyvets.app`)

The umbrella platform for **Built by Vets** — a curated collection of practical, mission-grade business applications engineered by US military veterans.

Built with **TanStack Start**, **Tailwind CSS v4**, **Cloudflare Workers** (`nitro` `cloudflare-module`), and a pure-fetch **Stripe Checkout + Webhook** backend.

---

## 1. Applications in the Catalog (`src/data/apps.ts`)

Each application is licensed independently (Free, Subscription, One-Time Self-Hosted, or Custom Dedicated) and has its own dedicated landing page:

| App | Live Subdomain | Landing Page Route | Status |
|---|---|---|---|
| **Pocket365** | `pocket365.builtbyvets.app` | `/apps/pocket365` | Live |
| **PocketCloud** | `pocketcloud.builtbyvets.app` | `/apps/pocketcloud` | Live |
| **Title Forge** *(migrating from `abstract.builtnetworks.com`)* | `titleforge.builtbyvets.app` | `/apps/titleforge` | Live |
| **PocketCRM** | `pocketcrm.builtbyvets.app` | `/apps/pocketcrm` | Early Access |
| **SiteDig** | `sitedig.builtbyvets.app` | `/apps/sitedig` | Early Access |

To add a new application or edit pricing/deployment tiers, update `BUILT_BY_VETS_APPS` in [`src/data/apps.ts`](src/data/apps.ts).

---

## 2. Deploying on Cloudflare Workers (Git Integration)

Connect this repository in **Cloudflare Dashboard → Workers & Pages → Create → Workers → Import a repository** *(use Workers, not Pages)*:

| Setting | Value |
|---|---|
| **Worker Name** | `builtbyvets-app` *(matches `wrangler.jsonc`)* |
| **Production Branch** | `main` |
| **Build Command** | `npm run build` |
| **Deploy Command** | `npx wrangler deploy` |
| **Root Directory** | `/` |
| **Build Variable** *(if needed)* | `NODE_VERSION=22` |

### Custom Domain
Under **`builtbyvets-app` → Settings → Domains & Routes → + Add → Custom Domain**, add:
- `builtbyvets.app`
- *(Optional)* `www.builtbyvets.app`

---

## 3. Stripe Configuration

Set these secrets in **Cloudflare Dashboard → `builtbyvets-app` → Settings → Variables and Secrets** (or via `npx wrangler secret put`):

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

In the **Stripe Dashboard → Developers → Webhooks**, register:
- **Endpoint URL:** `https://builtbyvets.app/api/webhooks/stripe`
- **Events:** `checkout.session.completed`

---

## 4. Local Development & Verification

```bash
cp .env.example .dev.vars
npm install
npm run dev
```

Before pushing changes:
```bash
npm run build && npm run typecheck && npm run lint && npm test
```
