import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { getAppBySlug } from '~/data/apps'
import { getAppBaseUrl, getEnvVar, getStripeSecretKey } from '~/server/config'
import { createStripeCheckoutSession } from '~/server/stripe'

const checkoutInputSchema = z.object({
  appSlug: z.string().min(1),
  tierId: z.string().min(1),
  customerEmail: z.string().email().optional().or(z.literal('')),
})

export const createAppCheckoutFn = createServerFn({ method: 'POST' })
  .validator((input: unknown) => checkoutInputSchema.parse(input))
  .handler(async ({ data }) => {
    const app = getAppBySlug(data.appSlug)
    if (!app) {
      throw new Error(`Unknown application: ${data.appSlug}`)
    }

    const tier = app.pricingTiers.find((t) => t.id === data.tierId)
    if (!tier) {
      throw new Error(`Unknown pricing tier "${data.tierId}" for ${app.name}.`)
    }

    if (tier.billingMode !== 'subscription' && tier.billingMode !== 'payment') {
      throw new Error(
        `Tier "${tier.name}" does not use Stripe Checkout (${tier.billingMode}).`,
      )
    }

    const secretKey = getStripeSecretKey()
    const priceId = tier.stripePriceEnvKey
      ? getEnvVar(tier.stripePriceEnvKey)
      : ''

    if (!secretKey || !priceId) {
      return {
        configured: false as const,
        message: `Stripe Checkout for ${app.name} (${tier.name}) is almost ready. Configure STRIPE_SECRET_KEY and ${tier.stripePriceEnvKey ?? 'STRIPE_PRICE_*'} in Cloudflare Worker secrets to accept live payments.`,
      }
    }

    const baseUrl = getAppBaseUrl()
    const successUrl = `${baseUrl}/checkout/success?app=${encodeURIComponent(app.slug)}&tier=${encodeURIComponent(tier.id)}&session_id={CHECKOUT_SESSION_ID}`
    const cancelUrl = `${baseUrl}/checkout/cancel?app=${encodeURIComponent(app.slug)}`

    const session = await createStripeCheckoutSession({
      secretKey,
      priceId,
      mode: tier.billingMode,
      appSlug: app.slug,
      tierId: tier.id,
      customerEmail: data.customerEmail || undefined,
      successUrl,
      cancelUrl,
    })

    console.info(
      `[BuiltByVets Stripe] Created checkout session ${session.id} for app="${app.slug}" tier="${tier.id}" mode="${tier.billingMode}"`,
    )

    return {
      configured: true as const,
      url: session.url,
    }
  })
