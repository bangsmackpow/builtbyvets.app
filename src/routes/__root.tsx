import {
  createRootRoute,
  HeadContent,
  Link,
  Outlet,
  Scripts,
} from '@tanstack/react-router'
import { SiteFooter } from '~/components/SiteFooter'
import { SiteHeader } from '~/components/SiteHeader'
import appCss from '~/styles/app.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        title: 'Built by Vets — Business Software Built by US Military Veterans',
      },
      {
        name: 'description',
        content:
          'Built by Vets (builtbyvets.app) is a suite of practical, high-reliability business applications engineered by US military veterans — Pocket365, Title Forge, PocketCRM, and SiteDig.',
      },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    ],
  }),
  component: RootDocument,
  notFoundComponent: NotFoundPage,
})

function RootDocument() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
        <SiteHeader />
        <main className="flex-1 flex flex-col">
          <Outlet />
        </main>
        <SiteFooter />
        <Scripts />
      </body>
    </html>
  )
}

function NotFoundPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-4">
      <h1 className="text-4xl font-bold text-slate-900">404</h1>
      <p className="text-sm text-slate-600 max-w-md">
        The page or application you requested could not be found on Built by
        Vets.
      </p>
      <Link
        to="/"
        className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
      >
        Return to Built by Vets Home
      </Link>
    </div>
  )
}
