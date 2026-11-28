import { Link } from '@tanstack/react-router'
import { ArrowRight, Shield } from 'lucide-react'
import { BUILT_BY_VETS_APPS } from '~/data/apps'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="h-9 w-9 rounded-xl bg-slate-900 flex items-center justify-center shadow-sm group-hover:bg-indigo-600 transition-colors">
            <Shield className="h-5 w-5 text-amber-400" />
          </div>
          <div className="leading-tight">
            <div className="text-base font-bold tracking-tight text-slate-900">
              Built by Vets
            </div>
            <div className="text-[11px] font-medium text-slate-500">
              builtbyvets.app
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <a href="/#apps" className="hover:text-slate-900 transition-colors">
            Software Suite
          </a>
          <a
            href="/#mission"
            className="hover:text-slate-900 transition-colors"
          >
            Our Mission
          </a>
          <a
            href="/#deployment"
            className="hover:text-slate-900 transition-colors"
          >
            Deployment Options
          </a>
          <div className="h-4 w-px bg-slate-200" />
          <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
            {BUILT_BY_VETS_APPS.map((app) => (
              <Link
                key={app.slug}
                to="/apps/$slug"
                params={{ slug: app.slug }}
                className="hover:text-indigo-600 transition-colors"
              >
                {app.name}
              </Link>
            ))}
          </div>
        </nav>

        <a
          href="/#apps"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors"
        >
          Explore Apps
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  )
}
