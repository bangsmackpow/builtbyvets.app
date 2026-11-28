import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import {
  ArrowLeft,
  CheckCircle2,
  Cloud,
  ExternalLink,
  Info,
  Server,
  Shield,
} from 'lucide-react'
import { PricingCard } from '~/components/PricingCard'
import { getAppBySlug } from '~/data/apps'

export const Route = createFileRoute('/apps/$slug')({
  loader: ({ params }) => {
    const app = getAppBySlug(params.slug)
    if (!app) {
      throw notFound()
    }
    return { app }
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData?.app
          ? `${loaderData.app.name} — Built by Vets`
          : 'Application — Built by Vets',
      },
    ],
  }),
  component: AppLandingPage,
})

function AppLandingPage() {
  const { app } = Route.useLoaderData()

  return (
    <div className="flex flex-col">
      {/* App Hero */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(79,70,229,0.28),_transparent_55%)]"
        />
        <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24 space-y-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Built by Vets Applications
          </Link>

          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-indigo-600/30 border border-indigo-400/30 text-xs font-semibold text-indigo-200">
                {app.category}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-amber-300">
                {app.statusLabel}
              </span>
              <span className="text-xs font-mono text-slate-400">
                {app.subdomain}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              {app.name}
            </h1>
            <p className="text-xl text-indigo-200 font-medium">{app.tagline}</p>
            <p className="text-base text-slate-300 leading-relaxed">
              {app.heroDescription}
            </p>

            {app.migrationNotice && (
              <div className="rounded-xl bg-indigo-950/80 border border-indigo-500/40 p-4 text-sm text-indigo-100 flex items-start gap-3">
                <Info className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                <span>{app.migrationNotice}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={app.appUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg transition-colors"
              >
                Launch {app.name}
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-semibold transition-colors"
              >
                View Pricing &amp; Licenses
              </a>
              {app.deployToCloudflareUrl && (
                <a
                  href={app.deployToCloudflareUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-amber-300 text-sm font-semibold transition-colors"
                >
                  <Cloud className="h-4 w-4" />
                  1-Click Cloudflare Deploy
                </a>
              )}
            </div>
          </div>

          <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/10 max-w-3xl">
            {app.metrics.map((m) => (
              <div key={m.label}>
                <div className="text-lg font-bold text-white">{m.value}</div>
                <div className="text-xs text-slate-400">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Capabilities
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            What {app.name} Delivers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {app.features.map((feat) => (
            <div
              key={feat.title}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
            >
              <h3 className="text-base font-bold text-slate-900">
                {feat.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Deployment Options */}
      <section className="bg-white border-y border-slate-200 py-20 w-full">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Deployment Architecture
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Deployment Options for {app.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {app.deploymentOptions.map((opt) => {
              const Icon =
                opt.kind === 'self_hosted_cloudflare'
                  ? Server
                  : opt.kind === 'dedicated_enterprise'
                    ? Shield
                    : Cloud
              return (
                <div
                  key={opt.title}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-7 space-y-4"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-indigo-700">
                    <Icon className="h-3.5 w-3.5" />
                    {opt.subtitle}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {opt.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {opt.description}
                  </p>
                  <ul className="space-y-2 pt-1">
                    {opt.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Per-App Pricing & Stripe Checkout */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Licensing &amp; Pricing
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Choose Your {app.name} Plan
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Licensed individually for {app.name}. Paid plans are processed
            securely via Stripe with deployment options matched to your tier.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {app.pricingTiers.map((tier) => (
            <PricingCard key={tier.id} appSlug={app.slug} tier={tier} />
          ))}
        </div>
      </section>
    </div>
  )
}
