import { describe, expect, it } from 'vitest'
import { BUILT_BY_VETS_APPS, getAppBySlug } from './apps'

describe('Built by Vets App Catalog', () => {
  it('includes Pocket365, PocketCloud, Title Forge, PocketCRM, and SiteDig with unique slugs', () => {
    const slugs = BUILT_BY_VETS_APPS.map((a) => a.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    expect(slugs).toEqual(
      expect.arrayContaining([
        'pocket365',
        'pocketcloud',
        'titleforge',
        'pocketcrm',
        'sitedig',
      ]),
    )
  })

  it('resolves apps case-insensitively and validates Stripe price env keys on paid tiers', () => {
    const titleForge = getAppBySlug('TitleForge')
    expect(titleForge?.appUrl).toBe('https://titleforge.builtbyvets.app')
    expect(titleForge?.migrationNotice).toContain('abstract.builtnetworks.com')

    const pocketCloud = getAppBySlug('PocketCloud')
    expect(pocketCloud?.appUrl).toBe('https://pocketcloud.builtbyvets.app')
    expect(pocketCloud?.status).toBe('live')

    for (const app of BUILT_BY_VETS_APPS) {
      expect(app.pricingTiers.length).toBeGreaterThan(0)
      for (const tier of app.pricingTiers) {
        if (tier.billingMode === 'subscription' || tier.billingMode === 'payment') {
          expect(tier.stripePriceEnvKey).toMatch(/^STRIPE_PRICE_/)
        }
      }
    }
  })
})
