import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Cloud,
  ExternalLink,
  Layers,
  Lock,
  Server,
  Shield,
  Sparkles,
} from 'lucide-react'
import { BUILT_BY_VETS_APPS } from '~/data/apps'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      {
        title: 'Built by Vets — Business Software Built by US Military Veterans',
      },
    ],
  }),
  component: HomePage,
})

const MISSION_PILLARS = [
  {
    icon: Shield,
    title: 'Veteran-Engineered Discipline',
    description:
      'Every product is designed and maintained by US military veterans who value mission readiness, clear documentation, and zero unnecessary complexity.',
  },
  {
    icon: Lock,
    title: 'Security First, Never an Afterthought',
    description:
      'From strict tenant isolation and AES-256-GCM encryption at rest to server-side RBAC, security invariants are baked in from day one.',
  },
  {
    icon: Layers,
    title: 'Buy Only What You Need',
    description:
      'Each application is licensed independently — free or paid — with clear deployment options tailored to your organization’s compliance posture.',
  },
]

function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Executive Hero */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(79,70,229,0.28),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(245,158,11,0.12),_transparent_55%)]"
        />
        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-indigo-200">
              <Award className="h-3.5 w-3.5 text-amber-400" />
              <span>US Military Veteran-Owned Software Studio</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
              Mission-Grade Business Software,{' '}
              <span className="text-indigo-400">Built by US Military Veterans.</span>
            </h1>

            <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
              Built by Vets is a curated portfolio of focused, high-reliability
              business tools — from Microsoft 365 security and real estate title
              abstracting to lightweight CRM and DNS intelligence. Run in our
              managed cloud or deploy directly to your own infrastructure.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#apps"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-950/50 transition-colors"
              >
                Explore the Software Suite
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#mission"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-semibold transition-colors"
              >
                Our Mission
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Software Suite Catalog */}
      <section id="apps" className="max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              The Built by Vets Suite
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Purpose-Built Applications for Modern Businesses
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Each application stands on its own with dedicated licensing,
              Stripe billing, and deployment options — pick the exact tools your
              team needs.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BUILT_BY_VETS_APPS.map((app) => (
            <div
              key={app.slug}
              className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                    {app.category}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                      app.status === 'live'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-amber-50 text-amber-800 border-amber-200'
                    }`}
                  >
                    {app.statusLabel}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    {app.name}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 mt-0.5">
                    {app.subdomain}
                  </p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {app.summary}
                </p>

                {app.migrationNotice && (
                  <div className="rounded-xl bg-indigo-50/80 border border-indigo-100 px-3.5 py-2.5 text-xs text-indigo-900">
                    <Sparkles className="h-3.5 w-3.5 inline mr-1.5 text-indigo-600" />
                    Migrating from <strong>abstract.builtnetworks.com</strong> to{' '}
                    <strong>{app.subdomain}</strong>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  {app.pricingTiers.map((tier) => (
                    <span
                      key={tier.id}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium"
                    >
                      {tier.name}: <strong>{tier.priceLabel}</strong>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to="/apps/$slug"
                  params={{ slug: app.slug }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-sm font-semibold transition-colors"
                >
                  View App &amp; Pricing
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={app.appUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
                >
                  Launch {app.subdomain}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Veteran Mission Section */}
      <section
        id="mission"
        className="bg-white border-y border-slate-200 py-20 w-full"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Our Mission
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Practical Engineering Backed by Service Values
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              We build software the way we were trained to operate: clear
              objectives, resilient architecture, honest pricing, and tools that
              work under pressure. Built by Vets exists to give businesses
              dependable alternatives to bloated enterprise suites.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MISSION_PILLARS.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-6 space-y-3"
                >
                  <div className="h-10 w-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-xs">
                    <Icon className="h-5 w-5 text-indigo-600" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Deployment Models */}
      <section id="deployment" className="max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Flexible Deployment
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Deploy How Your License &amp; Compliance Require
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Depending on the application and license tier you choose, run
            instantly in our managed cloud or deploy directly inside your own
            Cloudflare account.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border border-slate-200 p-8 space-y-4 shadow-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
              <Cloud className="h-3.5 w-3.5" />
              Managed Cloud SaaS
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Instant Access, Zero Ops Overhead
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sign in and start working immediately on Cloudflare edge
              infrastructure with isolated tenant workspaces, automated updates,
              and self-service Stripe billing.
            </p>
            <ul className="space-y-2 text-sm text-slate-700 pt-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                Zero servers or databases to maintain
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                Multi-tenant MSP &amp; team ready
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-slate-900 text-white border border-slate-800 p-8 space-y-4 shadow-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold">
              <Server className="h-3.5 w-3.5" />
              Self-Hosted / Dedicated License
            </div>
            <h3 className="text-xl font-bold text-white">
              Complete Data Sovereignty on Your Stack
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Deploy supported apps directly to your own Cloudflare Workers, D1,
              KV, and R2 account with 1-click templates and offline cryptographic
              license keys.
            </p>
            <ul className="space-y-2 text-sm text-slate-200 pt-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0" />
                Your cloud account, your encryption keys
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0" />
                Available on Free, Pro, and Dedicated tiers
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
