import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Cloud,
  ExternalLink,
  Loader2,
  Server,
  Shield,
} from 'lucide-react'
import { useState } from 'react'
import type { AppPricingTier } from '~/data/apps'
import { createAppCheckoutFn } from '~/server/functions/checkout'

export interface PricingCardProps {
  appSlug: string
  tier: AppPricingTier
}

export function PricingCard({ appSlug, tier }: PricingCardProps) {
  const [loading, setLoading] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)

  const handleCheckout = async () => {
    setLoading(true)
    setNotice(null)
    try {
      const result = await createAppCheckoutFn({
        data: { appSlug, tierId: tier.id },
      })
      if (result.configured && result.url) {
        window.location.href = result.url
        return
      }
      setNotice(
        result.message ||
          'Stripe Checkout is not configured for this tier yet.',
      )
    } catch (err) {
      setNotice(
        err instanceof Error
          ? err.message
          : 'Unable to start Stripe Checkout right now.',
      )
    } finally {
      setLoading(false)
    }
  }

  const DeployIcon =
    tier.deploymentModel === 'self_hosted_cloudflare'
      ? Server
      : tier.deploymentModel === 'dedicated_enterprise'
        ? Shield
        : Cloud

  return (
    <div
      className={`rounded-2xl p-7 flex flex-col justify-between border transition-all ${
        tier.featured
          ? 'bg-slate-900 text-white border-indigo-500 shadow-xl ring-1 ring-indigo-500/40'
          : 'bg-white text-slate-900 border-slate-200 shadow-sm'
      }`}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-bold">{tier.name}</h3>
          {tier.badge && (
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                tier.featured
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {tier.badge}
            </span>
          )}
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border w-fit bg-transparent border-current/15 opacity-90">
          <DeployIcon className="h-3.5 w-3.5" />
          <span>{tier.deploymentLabel}</span>
        </div>

        <div className="flex items-baseline gap-1.5 pt-1">
          <span className="text-4xl font-bold tracking-tight">
            {tier.priceLabel}
          </span>
          <span
            className={`text-sm ${
              tier.featured ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {tier.periodLabel}
          </span>
        </div>

        <p
          className={`text-sm leading-relaxed ${
            tier.featured ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {tier.description}
        </p>

        <ul className="space-y-2.5 pt-2">
          {tier.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm">
              <CheckCircle2
                className={`h-4 w-4 shrink-0 mt-0.5 ${
                  tier.featured ? 'text-indigo-400' : 'text-emerald-600'
                }`}
              />
              <span
                className={tier.featured ? 'text-slate-200' : 'text-slate-700'}
              >
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-8 space-y-3">
        {tier.billingMode === 'subscription' ||
        tier.billingMode === 'payment' ? (
          <button
            type="button"
            disabled={loading}
            onClick={handleCheckout}
            className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60 ${
              tier.featured
                ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                : 'bg-slate-900 hover:bg-slate-800 text-white'
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Redirecting to Stripe…
              </>
            ) : (
              <>
                {tier.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        ) : (
          <a
            href={tier.actionUrl || '#'}
            target={tier.actionUrl?.startsWith('http') ? '_blank' : undefined}
            rel={tier.actionUrl?.startsWith('http') ? 'noreferrer' : undefined}
            className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
              tier.featured
                ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                : 'bg-slate-900 hover:bg-slate-800 text-white'
            }`}
          >
            {tier.ctaLabel}
            {tier.actionUrl?.startsWith('http') ? (
              <ExternalLink className="h-4 w-4" />
            ) : (
              <ArrowRight className="h-4 w-4" />
            )}
          </a>
        )}

        {notice && (
          <div
            className={`rounded-xl p-3 text-xs flex items-start gap-2 border ${
              tier.featured
                ? 'bg-amber-500/15 border-amber-400/30 text-amber-200'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{notice}</span>
          </div>
        )}
      </div>
    </div>
  )
}
