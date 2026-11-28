import { createFileRoute, Link } from '@tanstack/react-router'
import { CheckCircle2, ExternalLink } from 'lucide-react'
import { z } from 'zod'
import { getAppBySlug } from '~/data/apps'

const searchSchema = z.object({
  app: z.string().optional(),
  tier: z.string().optional(),
})

export const Route = createFileRoute('/checkout/success')({
  validateSearch: (search) => searchSchema.parse(search),
  head: () => ({
    meta: [{ title: 'Order Confirmed — Built by Vets' }],
  }),
  component: CheckoutSuccessPage,
})

function CheckoutSuccessPage() {
  const { app: appSlug, tier: tierId } = Route.useSearch()
  const app = appSlug ? getAppBySlug(appSlug) : undefined
  const tier = app?.pricingTiers.find((t) => t.id === tierId)

  return (
    <div className="flex-1 flex items-center justify-center p-6 py-20">
      <div className="max-w-lg w-full bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center space-y-5">
        <div className="h-14 w-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
          <CheckCircle2 className="h-7 w-7 text-emerald-600" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">
          Thank you for your order!
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          {app
            ? `Your ${app.name}${tier ? ` (${tier.name})` : ''} payment has been confirmed via Stripe. You will receive your receipt and provisioning details by email shortly.`
            : 'Your payment has been confirmed via Stripe. Thank you for supporting veteran-built software.'}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {app && (
            <a
              href={app.appUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
            >
              Launch {app.name}
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition-colors"
          >
            Back to Built by Vets
          </Link>
        </div>
      </div>
    </div>
  )
}
