import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft, XCircle } from 'lucide-react'
import { z } from 'zod'
import { getAppBySlug } from '~/data/apps'

const searchSchema = z.object({
  app: z.string().optional(),
})

export const Route = createFileRoute('/checkout/cancel')({
  validateSearch: (search) => searchSchema.parse(search),
  head: () => ({
    meta: [{ title: 'Checkout Cancelled — Built by Vets' }],
  }),
  component: CheckoutCancelPage,
})

function CheckoutCancelPage() {
  const { app: appSlug } = Route.useSearch()
  const app = appSlug ? getAppBySlug(appSlug) : undefined

  return (
    <div className="flex-1 flex items-center justify-center p-6 py-20">
      <div className="max-w-lg w-full bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center space-y-5">
        <div className="h-14 w-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center mx-auto">
          <XCircle className="h-7 w-7 text-slate-500" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">
          Checkout Cancelled
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          No charges were made. You can return to compare plans or choose a free
          tier anytime.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {app ? (
            <Link
              to="/apps/$slug"
              params={{ slug: app.slug }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to {app.name}
            </Link>
          ) : (
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Built by Vets
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
