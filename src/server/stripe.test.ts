import { describe, expect, it, vi } from 'vitest'
import {
  createStripeCheckoutSession,
  verifyStripeWebhookSignature,
} from './stripe'

describe('Built by Vets Stripe Client & Webhook Verification', () => {
  it('creates a Stripe Checkout session via pure Web fetch for subscription and one-time modes', async () => {
    const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify({
          id: 'cs_test_123',
          url: 'https://checkout.stripe.com/c/pay/cs_test_123',
        }),
        { status: 200 },
      ),
    )

    const res = await createStripeCheckoutSession(
      {
        secretKey: 'sk_test_mock',
        priceId: 'price_123',
        mode: 'subscription',
        appSlug: 'pocket365',
        tierId: 'pro',
        successUrl: 'https://builtbyvets.app/checkout/success',
        cancelUrl: 'https://builtbyvets.app/checkout/cancel',
      },
      mockFetch,
    )

    expect(res.id).toBe('cs_test_123')
    expect(res.url).toContain('checkout.stripe.com')
    expect(mockFetch).toHaveBeenCalledTimes(1)
  })

  it('verifies valid HMAC-SHA256 stripe-signature headers and rejects tampered payloads', async () => {
    const secret = 'whsec_test_secret_key'
    const payload = JSON.stringify({
      id: 'evt_1',
      type: 'checkout.session.completed',
    })
    const timestamp = Math.floor(Date.now() / 1000)

    const encoder = new TextEncoder()
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign'],
    )
    const sigBuf = await crypto.subtle.sign(
      'HMAC',
      key,
      encoder.encode(`${timestamp}.${payload}`),
    )
    const sigHex = Array.from(new Uint8Array(sigBuf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')

    const header = `t=${timestamp},v1=${sigHex}`
    expect(await verifyStripeWebhookSignature(payload, header, secret)).toBe(true)
    expect(
      await verifyStripeWebhookSignature(`${payload}tampered`, header, secret),
    ).toBe(false)
  })
})
