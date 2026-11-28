import { Link } from '@tanstack/react-router'
import { Shield } from 'lucide-react'
import { BUILT_BY_VETS_APPS } from '~/data/apps'

export function SiteFooter() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Shield className="h-4 w-4 text-amber-300" />
            </div>
            <span className="text-base font-bold text-white tracking-tight">
              Built by Vets
            </span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed max-w-md">
            Focused, dependable business software engineered by US military
            veterans. Every application is licensed transparently and built to
            run in our managed cloud or on your own Cloudflare infrastructure.
          </p>
        </div>

        <div className="space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Applications
          </div>
          <ul className="space-y-2 text-sm">
            {BUILT_BY_VETS_APPS.map((app) => (
              <li key={app.slug}>
                <Link
                  to="/apps/$slug"
                  params={{ slug: app.slug }}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {app.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Company
          </div>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href="/#mission"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Veteran Mission
              </a>
            </li>
            <li>
              <a
                href="/#deployment"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Self-Hosted vs Cloud
              </a>
            </li>
            <li>
              <a
                href="mailto:hello@builtbyvets.app"
                className="text-slate-300 hover:text-white transition-colors"
              >
                hello@builtbyvets.app
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            © {new Date().getFullYear()} Built by Vets (builtbyvets.app). All
            rights reserved.
          </span>
          <span>Payments securely processed via Stripe.</span>
        </div>
      </div>
    </footer>
  )
}
