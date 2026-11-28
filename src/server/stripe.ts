/**
 * Pure Web `fetch()` Stripe API client & HMAC-SHA256 webhook verifier for Cloudflare Workers.
 * Zero Node SDK dependencies.
 */

const STRIPE_API_BASE = 'https://api.stripe.com/v1'

export interface StripeCheckoutResult {
  id: string
  url: string
}

export async function createStripeCheckoutSession(
  params: {
    secretKey: string
    priceId: string
    mode: 'subscription' | 'payment'
    appSlug: string
    tierId: string
    customerEmail?: string
    successUrl: string
    cancelUrl: string
  },
  fetchImpl: typeof fetch = fetch,
): Promise<StripeCheckoutResult> {
  if (!params.secretKey || !params.priceId) {
    throw new Error(
      'Stripe Checkout is not configured for this tier yet. Set STRIPE_SECRET_KEY and the corresponding STRIPE_PRICE_* secret.',
    )
  }

  const body = new URLSearchParams({
    mode: params.mode,
    'line_items[0][price]': params.priceId,
    'line_items[0][quantity]': '1',
    'metadata[appSlug]': params.appSlug,
    'metadata[tierId]': params.tierId,
    success_url: params.successUrl,
    cancel_url: params.cancelUrl,
    allow_promotion_codes: 'true',
  })

  if (params.mode === 'subscription') {
    body.set('subscription_data[metadata][appSlug]', params.appSlug)
    body.set('subscription_data[metadata][tierId]', params.tierId)
  }

  if (params.customerEmail) {
    body.set('customer_email', params.customerEmail)
  }

  const rawFetch = fetchImpl ?? globalThis.fetch
  const res = await rawFetch.call(
    globalThis,
    `${STRIPE_API_BASE}/checkout/sessions`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${params.secretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: body.toString(),
    },
  )

  const data = (await res.json().catch(() => ({}))) as {
    id?: string
    url?: string
    error?: { message?: string }
  }

  if (!res.ok || !data.id || !data.url) {
    throw new Error(
      data.error?.message ||
        `Stripe Checkout session creation failed (HTTP ${res.status}).`,
    )
  }

  return { id: data.id, url: data.url }
}

/**
 * Verifies Stripe webhook `stripe-signature` header using Web Crypto HMAC-SHA256
 * with constant-time comparison and 5-minute replay tolerance.
 */
export async function verifyStripeWebhookSignature(
  payload: string,
  signatureHeader: string,
  webhookSecret: string,
  toleranceSeconds = 300,
): Promise<boolean> {
  if (!payload || !signatureHeader || !webhookSecret) {
    return false
  }

  const parts = signatureHeader.split(',').map((p) => p.trim())
  const timestampPart = parts.find((p) => p.startsWith('t='))
  const v1Sigs = parts
    .filter((p) => p.startsWith('v1='))
    .map((p) => p.slice(3))

  if (!timestampPart || v1Sigs.length === 0) {
    return false
  }

  const timestamp = Number.parseInt(timestampPart.slice(2), 10)
  if (!Number.isFinite(timestamp)) {
    return false
  }

  const nowSeconds = Math.floor(Date.now() / 1000)
  if (Math.abs(nowSeconds - timestamp) > toleranceSeconds) {
    return false
  }

  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(webhookSecret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )

  const signed = await crypto.subtle.sign(
    'HMAC',
    key,
    encoder.encode(`${timestamp}.${payload}`),
  )
  const expectedHex = Array.from(new Uint8Array(signed))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')

  return v1Sigs.some((sig) => constantTimeEqual(sig, expectedHex))
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let mismatch = 0
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i)
  }
  return mismatch === 0
}
