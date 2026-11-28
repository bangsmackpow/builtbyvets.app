import { createFileRoute } from '@tanstack/react-router'
import { getStripeWebhookSecret } from '~/server/config'
import { verifyStripeWebhookSignature } from '~/server/stripe'

export const Route = createFileRoute('/api/webhooks/stripe')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const webhookSecret = getStripeWebhookSecret()
        if (!webhookSecret) {
          console.error(
            '[BuiltByVets Stripe] Webhook received but STRIPE_WEBHOOK_SECRET is not configured.',
          )
          return new Response(
            JSON.stringify({ error: 'Webhook secret not configured' }),
            {
              status: 500,
              headers: { 'Content-Type': 'application/json' },
            },
          )
        }

        const signature = request.headers.get('stripe-signature') || ''
        const rawBody = await request.text()
        const valid = await verifyStripeWebhookSignature(
          rawBody,
          signature,
          webhookSecret,
        )

        if (!valid) {
          console.warn('[BuiltByVets Stripe] Invalid webhook signature rejected.')
          return new Response(JSON.stringify({ error: 'Invalid signature' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' },
          })
        }

        const event = JSON.parse(rawBody) as {
          id?: string
          type?: string
          data?: {
            object?: {
              id?: string
              customer_email?: string | null
              metadata?: Record<string, string>
            }
          }
        }

        const obj = event.data?.object
        console.info(
          `[BuiltByVets Stripe] Verified event type="${event.type || 'unknown'}" id="${event.id || ''}" app="${obj?.metadata?.appSlug || ''}" tier="${obj?.metadata?.tierId || ''}"`,
        )

        return new Response(JSON.stringify({ received: true }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      },
    },
  },
})
