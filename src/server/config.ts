export function getEnvVar(key: string): string {
  const cfEnv = (globalThis as unknown as { __env__?: Record<string, unknown> })
    .__env__
  const fromCf = cfEnv?.[key]
  if (typeof fromCf === 'string' && fromCf.trim()) {
    return fromCf.trim()
  }
  const fromProcess =
    typeof process !== 'undefined' ? process.env?.[key] : undefined
  return typeof fromProcess === 'string' ? fromProcess.trim() : ''
}

export function getAppBaseUrl(): string {
  const raw = getEnvVar('APP_BASE_URL') || 'https://builtbyvets.app'
  return raw.replace(/\/+$/, '')
}

export function getStripeSecretKey(): string {
  return getEnvVar('STRIPE_SECRET_KEY')
}

export function getStripeWebhookSecret(): string {
  return getEnvVar('STRIPE_WEBHOOK_SECRET')
}
