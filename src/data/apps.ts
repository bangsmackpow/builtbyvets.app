export type AppStatus = 'live' | 'early_access' | 'coming_soon'

export type DeploymentKind =
  | 'managed_cloud'
  | 'self_hosted_cloudflare'
  | 'dedicated_enterprise'

export type BillingMode = 'free' | 'subscription' | 'payment' | 'contact'

export interface AppPricingTier {
  id: string
  name: string
  badge?: string
  priceLabel: string
  periodLabel: string
  description: string
  deploymentModel: DeploymentKind
  deploymentLabel: string
  billingMode: BillingMode
  /** Env var name holding the Stripe Price ID (e.g. STRIPE_PRICE_POCKET365_PRO) */
  stripePriceEnvKey?: string
  ctaLabel: string
  /** Used for free/external deploy or contact tiers */
  actionUrl?: string
  highlights: string[]
  featured?: boolean
}

export interface AppFeature {
  title: string
  description: string
}

export interface AppDeploymentOption {
  kind: DeploymentKind
  title: string
  subtitle: string
  description: string
  bullets: string[]
}

export interface BuiltByVetsApp {
  slug: string
  name: string
  tagline: string
  category: string
  status: AppStatus
  statusLabel: string
  appUrl: string
  subdomain: string
  repoUrl?: string
  deployToCloudflareUrl?: string
  migrationNotice?: string
  summary: string
  heroDescription: string
  metrics: Array<{ label: string; value: string }>
  features: AppFeature[]
  deploymentOptions: AppDeploymentOption[]
  pricingTiers: AppPricingTier[]
}

export const BUILT_BY_VETS_APPS: BuiltByVetsApp[] = [
  {
    slug: 'pocket365',
    name: 'Pocket365',
    tagline: 'Cloudflare-native Microsoft 365 & Entra ID security console.',
    category: 'Security & MSP Ops',
    status: 'live',
    statusLabel: 'Live',
    appUrl: 'https://pocket365.builtbyvets.app',
    subdomain: 'pocket365.builtbyvets.app',
    repoUrl: 'https://github.com/bangsmackpow/pocket365',
    deployToCloudflareUrl:
      'https://deploy.workers.cloudflare.com/?url=https://github.com/bangsmackpow/pocket365',
    summary:
      '24 CIS M365 benchmarks with 16 1-click remediations, AADSTS sign-in diagnostics, MFA audits, and a zero-secret multi-tenant MSP Command Center.',
    heroDescription:
      'Replace sluggish PowerShell scripts and fragmented Microsoft admin portals with a unified edge console built on Cloudflare Workers, D1, KV, and R2. Deploy free on your own Cloudflare account or manage unlimited customer tenants in the cloud.',
    metrics: [
      { label: 'CIS Benchmarks', value: '24 Checks' },
      { label: '1-Click Fixes', value: '16 Automated' },
      { label: 'RBAC Roles', value: '5 Tiers' },
      { label: 'Edge Latency', value: '0 ms Cold Start' },
    ],
    features: [
      {
        title: '24 CIS Benchmarks & R2 Snapshots',
        description:
          'Continuously score M365 tenants against CIS Foundations with 16 one-click remediations and archived compliance exports in Cloudflare R2.',
      },
      {
        title: 'AADSTS Sign-In Troubleshooting',
        description:
          'Instant diagnosis of Entra ID sign-in failures, Conditional Access policy traces, risk state, and device compliance telemetry.',
      },
      {
        title: 'Zero-Secret Multi-Tenant MSP Mode',
        description:
          'Onboard customer tenants via 1-click Microsoft Admin Consent without storing customer client secrets, with per-technician access scoping.',
      },
      {
        title: 'MFA, Roles & Mailbox BEC Sweep',
        description:
          'Track MFA coverage, lock down Global Admin sprawl, issue Temporary Access Passes safely, and sweep inbox rules for compromise.',
      },
      {
        title: '5-Tier Server-Side RBAC & Audit Trail',
        description:
          'Owner, Admin, Helpdesk, Auditor, and Viewer roles enforced on every mutation with immutable D1 audit logs and session revocation.',
      },
      {
        title: 'Scheduled Drift & Security Alerts',
        description:
          'Automated Cloudflare Cron sweeps push deduplicated security drift alerts directly to Microsoft Teams, Slack, or Discord.',
      },
    ],
    deploymentOptions: [
      {
        kind: 'self_hosted_cloudflare',
        title: 'Self-Hosted on Your Cloudflare Account',
        subtitle: 'Single-Tenant Sovereignty',
        description:
          'Deploy directly to your own Cloudflare Workers, D1, KV, and R2 using the 1-click setup wizard and PowerShell Entra App bootstrap script.',
        bullets: [
          'Compatible with Cloudflare Free & Paid plans',
          'Key-versioned AES-256-GCM encryption at rest',
          'Zero third-party data egress',
        ],
      },
      {
        kind: 'managed_cloud',
        title: 'Managed Pocket365 Cloud SaaS',
        subtitle: '7-Day Free Trial Included',
        description:
          'Sign in immediately with Microsoft Entra ID to an isolated workspace. Choose Single-Tenant Pro (zero MSP menus) or flat-rate MSP Command Center (up to 10 tenants).',
        bullets: [
          'Instant 7-day full-feature trial, then Free fallback',
          'Single-Tenant Pro or up to 10 tenants on MSP',
          'Contact us for Custom Unlimited MSP (>10 tenants)',
        ],
      },
    ],
    pricingTiers: [
      {
        id: 'community',
        name: 'Free Edition',
        badge: 'Free Forever',
        priceLabel: '$0',
        periodLabel: 'single-tenant',
        description:
          'Core Entra ID & M365 management self-hosted on Cloudflare or after your 7-day trial (excludes CIS/NIST benchmarks).',
        deploymentModel: 'self_hosted_cloudflare',
        deploymentLabel: 'Cloud Free / Self-Hosted',
        billingMode: 'free',
        ctaLabel: 'Deploy to Cloudflare',
        actionUrl:
          'https://deploy.workers.cloudflare.com/?url=https://github.com/bangsmackpow/pocket365',
        highlights: [
          'Entra ID OIDC + 5-tier RBAC',
          'Users, Groups, Mailboxes & Sign-in logs',
          'Basic MFA coverage & Audit logs',
          'No CIS/NIST benchmarks or MSP tools',
        ],
      },
      {
        id: 'pro',
        name: 'Pro Single-Tenant',
        badge: '7-Day Free Trial',
        priceLabel: '$49',
        periodLabel: '/month',
        description:
          'Full CIS & NIST compliance engine, 1-click fixes, BEC sweeps, and BitLocker — Cloud Hosted or Self-Hosted, with zero MSP menus.',
        deploymentModel: 'managed_cloud',
        deploymentLabel: 'Cloud or Self-Hosted (1 Tenant)',
        billingMode: 'subscription',
        stripePriceEnvKey: 'STRIPE_PRICE_POCKET365_PRO',
        ctaLabel: 'Subscribe to Pro',
        featured: true,
        highlights: [
          '7-day free trial, then Free fallback',
          'All 24 CIS & NIST checks + 16 1-click fixes',
          'Teams, Slack & Discord drift alerting',
          'Single-tenant only (zero MSP options)',
        ],
      },
      {
        id: 'msp',
        name: 'MSP Command Center',
        badge: 'Up to 10 Tenants',
        priceLabel: '$149',
        periodLabel: '/month',
        description:
          'Flat-rate multi-tenant MSP console for up to 10 customer tenants. Need unlimited tenants? Please contact us for a custom plan.',
        deploymentModel: 'managed_cloud',
        deploymentLabel: 'Managed Cloud MSP (Max 10)',
        billingMode: 'subscription',
        stripePriceEnvKey: 'STRIPE_PRICE_POCKET365_MSP',
        ctaLabel: 'Subscribe to MSP (10 Tenants)',
        highlights: [
          'Everything in Pro Single-Tenant',
          'Flat rate for up to 10 customer tenants',
          'Zero-secret 1-click Admin Consent',
          'Custom unlimited plan available — contact us',
        ],
      },
    ],
  },
  {
    slug: 'pocketcloud',
    name: 'PocketCloud',
    tagline:
      'Cloud inventory, live retail cost modeling, and client-ready reporting.',
    category: 'Cloud FinOps & Inventory',
    status: 'live',
    statusLabel: 'Live',
    appUrl: 'https://pocketcloud.builtbyvets.app',
    subdomain: 'pocketcloud.builtbyvets.app',
    repoUrl: 'https://github.com/bangsmackpow/azure_resource_usage',
    deployToCloudflareUrl:
      'https://deploy.workers.cloudflare.com/?url=https://github.com/bangsmackpow/azure_resource_usage',
    summary:
      'Capture Azure estates via live Service Principal sync or offline JSON/CSV upload, price against live public retail rates with 1-yr/3-yr RI & Savings Plan comparisons, collaborate with Teams, and export brandable PDF & Excel reports.',
    heroDescription:
      'Built for cloud architects, MSPs, and technology professionals who need fast, auditable infrastructure cost baselines without spreadsheet gymnastics. Keep Azure credentials strictly private to your account while selectively sharing snapshots with your team — with AWS inventory support on the roadmap.',
    metrics: [
      { label: 'Retail Pricing', value: 'Live PAYG + RI/SP' },
      { label: 'Ingestion Modes', value: 'Live / JSON / CSV' },
      { label: 'Deliverables', value: 'PDF / Excel / CSV' },
      { label: 'Cloud Access', value: 'Free Forever' },
    ],
    features: [
      {
        title: 'Live Sync, Offline Upload & Sample Estate',
        description:
          'Query Azure Resource Graph and Azure Monitor metrics directly, import az graph / az resource list JSON or CSV exports, or test immediately with a 31-resource enterprise sample estate.',
      },
      {
        title: 'Live Retail & Commitment Comparisons',
        description:
          'Automatically matches resources against official Azure Public Retail Prices with D1 caching and compares Pay-As-You-Go against 1-Year and 3-Year Reservations and Savings Plans.',
      },
      {
        title: 'Strictly Private Service Principal Vault',
        description:
          'Sign in with Email, Google, or Microsoft OAuth. Your Azure Service Principal secrets are encrypted at rest with AES-256-GCM and never shared with any team or teammate.',
      },
      {
        title: 'Teams & Per-Snapshot Sharing',
        description:
          'Create teams, invite colleagues via email, and choose per snapshot whether it stays private or is shared with a team for collaborative overrides and exports.',
      },
      {
        title: 'Generic or Brandable Executive Reports',
        description:
          'Export executive PDFs with vector spend charts, 5-sheet Excel workbooks with live SUM/SUMIF/COUNTIF formulas, and CSVs — defaulting to generic PocketCloud or switching to Personal or Team branding.',
      },
      {
        title: 'Multi-Cloud Roadmap (AWS Coming)',
        description:
          'Structured from day one around provider-agnostic snapshots and generic cost reporting so AWS and multi-cloud inventories slot in cleanly alongside Azure.',
      },
    ],
    deploymentOptions: [
      {
        kind: 'managed_cloud',
        title: 'PocketCloud Managed SaaS',
        subtitle: 'Free for Technology Professionals',
        description:
          'Sign up free with Email, Google, or Microsoft OAuth on Cloudflare Workers and D1. Start in your own private workspace and create teams whenever you want to share reports.',
        bullets: [
          'Free accounts with no feature paywalls',
          'Encrypted private Azure credentials per user',
          'Email team invitations & selective report sharing',
        ],
      },
      {
        kind: 'self_hosted_cloudflare',
        title: 'Self-Hosted on Your Cloudflare Account',
        subtitle: 'Full Data & Key Ownership',
        description:
          'Deploy the open-source TanStack Start + Better Auth + Drizzle D1 stack directly to your own Cloudflare Workers account.',
        bullets: [
          'Runs on Cloudflare Workers Free & Paid plans',
          'Bring your own OAuth apps and encryption keys',
          'Zero third-party telemetry or data egress',
        ],
      },
    ],
    pricingTiers: [
      {
        id: 'free',
        name: 'PocketCloud Cloud',
        badge: 'Free',
        priceLabel: '$0',
        periodLabel: 'free to use',
        description:
          'Full access to live Azure sync, JSON/CSV imports, retail + RI/SP pricing, teams, and brandable PDF/Excel/CSV exports.',
        deploymentModel: 'managed_cloud',
        deploymentLabel: 'Managed Cloud',
        billingMode: 'free',
        ctaLabel: 'Launch PocketCloud Free',
        actionUrl: 'https://pocketcloud.builtbyvets.app',
        featured: true,
        highlights: [
          'Email, Google & Microsoft OAuth sign-in',
          'Private AES-256-GCM Azure SPN credentials',
          'Teams, email invites & per-report sharing',
          'Executive PDF, Excel (.xlsx) & CSV exports',
        ],
      },
      {
        id: 'self-hosted',
        name: 'Self-Hosted Cloudflare',
        badge: 'Open Source',
        priceLabel: '$0',
        periodLabel: 'your CF account',
        description:
          'Run PocketCloud inside your own Cloudflare Workers and D1 database with full control over secrets, OAuth, and email sending.',
        deploymentModel: 'self_hosted_cloudflare',
        deploymentLabel: 'Self-Hosted on Cloudflare',
        billingMode: 'free',
        ctaLabel: 'View on GitHub',
        actionUrl: 'https://github.com/bangsmackpow/azure_resource_usage',
        highlights: [
          'TanStack Start + Better Auth + Drizzle ORM',
          'Deploy with Wrangler & D1 migrations',
          'Full data residency in your account',
        ],
      },
      {
        id: 'dedicated',
        name: 'Dedicated Enterprise',
        badge: 'Custom',
        priceLabel: 'Custom',
        periodLabel: 'contact us',
        description:
          'Need a dedicated isolated deployment, custom cloud provider connectors, or white-label advisory workflows? Reach out to our team.',
        deploymentModel: 'dedicated_enterprise',
        deploymentLabel: 'Dedicated Cloudflare / Custom',
        billingMode: 'contact',
        ctaLabel: 'Contact Built by Vets',
        actionUrl:
          'mailto:hello@builtbyvets.app?subject=PocketCloud%20Dedicated%20Inquiry',
        highlights: [
          'Isolated Workers & D1 instance',
          'Custom branding & provider integrations',
          'Direct engineering support',
        ],
      },
    ],
  },
  {
    slug: 'titleforge',
    name: 'Title Forge',
    tagline: 'Modern real estate title abstracting and chain-of-title workflow platform.',
    category: 'Real Estate & Title Ops',
    status: 'live',
    statusLabel: 'Live',
    appUrl: 'https://titleforge.builtbyvets.app',
    subdomain: 'titleforge.builtbyvets.app',
    migrationNotice:
      'Title Forge is the new home for Abstract (previously hosted at abstract.builtnetworks.com). All workflows and upcoming capabilities are moving to titleforge.builtbyvets.app.',
    summary:
      'Accelerate title searches, organize recorded instruments, verify chain of title, and produce clean, audit-ready title abstracts for agencies and independent abstractors.',
    heroDescription:
      'Built for real estate title agencies, examiners, and independent abstractors who need structured instrument tracking, faster commitment prep, and zero-friction document organization — now part of the Built by Vets suite.',
    metrics: [
      { label: 'Workflow Focus', value: 'Chain of Title' },
      { label: 'Export Format', value: 'Audit-Ready' },
      { label: 'Deployment', value: 'Cloud / Dedicated' },
      { label: 'Platform', value: 'Edge Web App' },
    ],
    features: [
      {
        title: 'Structured Chain-of-Title Builder',
        description:
          'Track deeds, mortgages, assignments, releases, and liens chronologically with clear grantor/grantee linkage and gap detection.',
      },
      {
        title: 'Instrument & Exception Indexing',
        description:
          'Catalog book/page references, recording dates, legal descriptions, and Schedule B exceptions in one structured workspace.',
      },
      {
        title: 'Clean Commitment & Abstract Output',
        description:
          'Generate consistent, review-ready title abstract summaries ready for underwriters, attorneys, and closing teams.',
      },
      {
        title: 'Team Review & Quality Control',
        description:
          'Assign files across abstractors and senior examiners with clear status tracking from order intake to final delivery.',
      },
      {
        title: 'Fast Search Across Orders',
        description:
          'Instantly retrieve prior searches by parcel ID, subdivision, owner name, or file number to speed up re-issues and updates.',
      },
      {
        title: 'Flexible Cloud or Dedicated Hosting',
        description:
          'Run in our managed cloud for immediate access or request a dedicated tenant deployment for strict agency compliance.',
      },
    ],
    deploymentOptions: [
      {
        kind: 'managed_cloud',
        title: 'Title Forge Managed Cloud',
        subtitle: 'Instant Browser Access',
        description:
          'Start abstracting immediately at titleforge.builtbyvets.app with automated backups, SSL, and zero IT setup.',
        bullets: [
          'Instant onboarding for solo abstractors & agencies',
          'Isolated agency workspaces',
          'Continuous feature updates included',
        ],
      },
      {
        kind: 'dedicated_enterprise',
        title: 'Dedicated Agency Deployment',
        subtitle: 'Isolated Infrastructure',
        description:
          'Dedicated database, custom domain, and tailored retention policies for multi-office title agencies and underwriters.',
        bullets: [
          'Dedicated storage & custom branding',
          'SSO integration & role scoping',
          'Priority veteran engineering support',
        ],
      },
    ],
    pricingTiers: [
      {
        id: 'solo',
        name: 'Solo Abstractor',
        badge: 'Independent',
        priceLabel: '$39',
        periodLabel: '/month',
        description:
          'Everything an independent title abstractor or examiner needs to organize searches and deliver clean abstracts.',
        deploymentModel: 'managed_cloud',
        deploymentLabel: 'Managed Cloud',
        billingMode: 'subscription',
        stripePriceEnvKey: 'STRIPE_PRICE_TITLEFORGE_SOLO',
        ctaLabel: 'Start Solo Plan',
        highlights: [
          '1 abstractor seat',
          'Unlimited property files & instruments',
          'Structured chain-of-title & exports',
          'Managed cloud hosting & backups',
        ],
      },
      {
        id: 'agency',
        name: 'Title Agency Pro',
        badge: 'Most Popular',
        priceLabel: '$129',
        periodLabel: '/month',
        description:
          'Collaborative title abstracting, examiner QC workflows, and shared order history for growing agencies.',
        deploymentModel: 'managed_cloud',
        deploymentLabel: 'Managed Cloud Team',
        billingMode: 'subscription',
        stripePriceEnvKey: 'STRIPE_PRICE_TITLEFORGE_AGENCY',
        ctaLabel: 'Subscribe Agency Pro',
        featured: true,
        highlights: [
          'Up to 10 team seats included',
          'Examiner review & QC sign-off',
          'Shared parcel & prior-file archive',
          'Priority email & onboarding support',
        ],
      },
      {
        id: 'enterprise',
        name: 'Enterprise Dedicated',
        badge: 'Custom Deploy',
        priceLabel: 'Custom',
        periodLabel: 'annual',
        description:
          'Dedicated isolated infrastructure, custom domain, SSO, and tailored workflows for high-volume title operations.',
        deploymentModel: 'dedicated_enterprise',
        deploymentLabel: 'Dedicated / Private Cloud',
        billingMode: 'contact',
        ctaLabel: 'Contact for Dedicated Deploy',
        actionUrl: 'mailto:hello@builtbyvets.app?subject=Title%20Forge%20Enterprise%20Inquiry',
        highlights: [
          'Dedicated isolated database & storage',
          'Custom domain & agency branding',
          'Entra ID / SAML SSO support',
          'Direct engineering SLA',
        ],
      },
    ],
  },
  {
    slug: 'pocketcrm',
    name: 'PocketCRM',
    tagline: 'Fast, zero-bloat CRM engineered for SMBs, MSPs, and veteran-owned teams.',
    category: 'Sales & Client Ops',
    status: 'early_access',
    statusLabel: 'Early Access',
    appUrl: 'https://pocketcrm.builtbyvets.app',
    subdomain: 'pocketcrm.builtbyvets.app',
    summary:
      'Manage accounts, pipelines, follow-ups, and renewals without enterprise CRM bloat or per-seat pricing traps.',
    heroDescription:
      'Most CRMs bury small teams under hundreds of unused tabs and steep per-seat renewals. PocketCRM delivers clean pipelines, fast contact timelines, and repeatable renewal tracking — deployable on Cloudflare or hosted in our cloud.',
    metrics: [
      { label: 'Setup Time', value: '< 5 Mins' },
      { label: 'Pricing Style', value: 'Flat & Fair' },
      { label: 'Deployment', value: 'Cloud or Self-Host' },
      { label: 'Bloat', value: 'Zero' },
    ],
    features: [
      {
        title: 'Clean Deal Pipelines',
        description:
          'Visual stage tracking with clear next actions, weighted forecasts, and instant filtering by owner or close window.',
      },
      {
        title: 'Account & Renewal Tracking',
        description:
          'Built with service businesses and MSPs in mind — track recurring contracts, renewal dates, and key stakeholders in one view.',
      },
      {
        title: 'Unified Activity Timeline',
        description:
          'Log calls, notes, proposals, and follow-up tasks quickly without fighting slow modal forms.',
      },
      {
        title: 'CSV Import & Open Data Ownership',
        description:
          'Bring your existing contacts in seconds and export clean data anytime with zero vendor lock-in.',
      },
    ],
    deploymentOptions: [
      {
        kind: 'managed_cloud',
        title: 'PocketCRM Cloud',
        subtitle: 'Zero Maintenance',
        description:
          'Hosted on Cloudflare edge infrastructure with automatic backups and instant team invites.',
        bullets: [
          'Flat team pricing without surprise add-ons',
          'Fast global edge access',
          'Automatic security & feature updates',
        ],
      },
      {
        kind: 'self_hosted_cloudflare',
        title: 'Self-Hosted Cloudflare License',
        subtitle: 'Own Your Stack',
        description:
          'Purchase a self-hosted license and run PocketCRM directly inside your own Cloudflare Workers & D1 account.',
        bullets: [
          'One-time license option available',
          'Full ownership of customer database',
          'Deploy in minutes via Wrangler',
        ],
      },
    ],
    pricingTiers: [
      {
        id: 'starter',
        name: 'Starter',
        badge: 'Free',
        priceLabel: '$0',
        periodLabel: 'forever',
        description:
          'Get organized fast for solo founders and consultants managing active deals and contacts.',
        deploymentModel: 'managed_cloud',
        deploymentLabel: 'Managed Cloud',
        billingMode: 'free',
        ctaLabel: 'Launch PocketCRM',
        actionUrl: 'https://pocketcrm.builtbyvets.app',
        highlights: [
          'Up to 250 contacts & 1 pipeline',
          'Task & follow-up reminders',
          'CSV import & export',
        ],
      },
      {
        id: 'team',
        name: 'Team Cloud',
        badge: 'Best Value',
        priceLabel: '$29',
        periodLabel: '/month',
        description:
          'Flat-rate hosted CRM for small sales teams and MSPs who want speed without per-seat inflation.',
        deploymentModel: 'managed_cloud',
        deploymentLabel: 'Managed Cloud',
        billingMode: 'subscription',
        stripePriceEnvKey: 'STRIPE_PRICE_POCKETCRM_TEAM',
        ctaLabel: 'Subscribe Team Cloud',
        featured: true,
        highlights: [
          'Up to 10 team members included',
          'Unlimited contacts, deals & renewals',
          'Custom pipeline stages & reporting',
          'Priority support',
        ],
      },
      {
        id: 'selfhosted',
        name: 'Self-Hosted License',
        badge: 'One-Time',
        priceLabel: '$199',
        periodLabel: 'one-time',
        description:
          'Deploy PocketCRM on your own Cloudflare account with unlimited users and complete data control.',
        deploymentModel: 'self_hosted_cloudflare',
        deploymentLabel: 'Self-Hosted Cloudflare',
        billingMode: 'payment',
        stripePriceEnvKey: 'STRIPE_PRICE_POCKETCRM_SELFHOSTED',
        ctaLabel: 'Buy Self-Hosted License',
        highlights: [
          'Unlimited team seats on your infra',
          'Cloudflare Workers + D1 template',
          '12 months of updates included',
        ],
      },
    ],
  },
  {
    slug: 'sitedig',
    name: 'SiteDig',
    tagline: 'Instant DNS, email authentication (SPF/DKIM/DMARC), SSL, and web security audits.',
    category: 'DNS & Security Recon',
    status: 'early_access',
    statusLabel: 'Early Access',
    appUrl: 'https://sitedig.builtbyvets.app',
    subdomain: 'sitedig.builtbyvets.app',
    summary:
      'Inspect any domain in seconds for DNS health, SPF/DKIM/DMARC deliverability, TLS certificates, and HTTP security headers.',
    heroDescription:
      'Built for IT engineers, MSPs, and security auditors who need fast, accurate domain intelligence without juggling five different lookup tools. Run ad-hoc scans free or monitor client domains continuously.',
    metrics: [
      { label: 'Lookup Speed', value: 'Sub-Second DoH' },
      { label: 'Email Auth', value: 'SPF/DKIM/DMARC' },
      { label: 'Security Checks', value: 'TLS + Headers' },
      { label: 'API Access', value: 'JSON & Bulk' },
    ],
    features: [
      {
        title: 'DNS-over-HTTPS Deep Inspection',
        description:
          'Query A, AAAA, MX, TXT, CNAME, NS, CAA, and SOA records cleanly over Cloudflare DoH with instant anomaly highlighting.',
      },
      {
        title: 'Email Deliverability & Spoofing Audit',
        description:
          'Validate SPF lookup limits, DKIM selectors, and DMARC enforcement policies with clear remediation guidance.',
      },
      {
        title: 'HTTP Security Headers & TLS Grading',
        description:
          'Check HSTS, CSP, X-Frame-Options, Referrer-Policy, and certificate expiration across client websites.',
      },
      {
        title: 'Continuous Drift Monitoring & API',
        description:
          'Get alerted when a DNS record changes, a certificate nears expiry, or DMARC breaks — plus JSON API access for MSP pipelines.',
      },
    ],
    deploymentOptions: [
      {
        kind: 'managed_cloud',
        title: 'SiteDig Cloud & API',
        subtitle: 'Instant Edge Lookups',
        description:
          'Run lookups directly in your browser or integrate scheduled domain checks into your MSP workflow via REST API.',
        bullets: [
          'Zero installation required',
          'Shareable client audit reports',
          'Webhook alerts on DNS/SSL drift',
        ],
      },
      {
        kind: 'self_hosted_cloudflare',
        title: 'Private Worker Deployment',
        subtitle: 'Internal Agency Use',
        description:
          'Run SiteDig inside your own Cloudflare account for high-volume internal assessments and custom reporting.',
        bullets: [
          'Pure-fetch DoH with zero native dependencies',
          'Custom branding for client PDFs/links',
          'Included with Agency plans',
        ],
      },
    ],
    pricingTiers: [
      {
        id: 'free',
        name: 'Free Scanner',
        badge: 'Free',
        priceLabel: '$0',
        periodLabel: 'forever',
        description:
          'Run instant on-demand DNS, SPF/DKIM/DMARC, and HTTP header checks for any domain.',
        deploymentModel: 'managed_cloud',
        deploymentLabel: 'Managed Cloud',
        billingMode: 'free',
        ctaLabel: 'Open SiteDig Scanner',
        actionUrl: 'https://sitedig.builtbyvets.app',
        highlights: [
          'On-demand DNS & email auth checks',
          'HTTP security header analysis',
          'No account required for basic scans',
        ],
      },
      {
        id: 'pro',
        name: 'Pro Monitor',
        badge: 'Most Popular',
        priceLabel: '$19',
        periodLabel: '/month',
        description:
          'Automated daily monitoring, change alerts, and shareable audit reports for up to 50 domains.',
        deploymentModel: 'managed_cloud',
        deploymentLabel: 'Managed Cloud',
        billingMode: 'subscription',
        stripePriceEnvKey: 'STRIPE_PRICE_SITEDIG_PRO',
        ctaLabel: 'Subscribe to Pro',
        featured: true,
        highlights: [
          'Monitor up to 50 domains continuously',
          'Email, Slack & Teams drift alerts',
          'Shareable branded audit snapshots',
        ],
      },
      {
        id: 'agency',
        name: 'Agency API',
        badge: 'MSP & Bulk',
        priceLabel: '$79',
        periodLabel: '/month',
        description:
          'High-volume monitoring, REST API access, and white-label client reporting for MSPs and security teams.',
        deploymentModel: 'managed_cloud',
        deploymentLabel: 'Cloud + REST API',
        billingMode: 'subscription',
        stripePriceEnvKey: 'STRIPE_PRICE_SITEDIG_AGENCY',
        ctaLabel: 'Subscribe Agency API',
        highlights: [
          'Monitor up to 500 domains',
          'Full JSON REST API access',
          'Bulk CSV domain scanning',
          'Optional private Cloudflare Worker deploy',
        ],
      },
    ],
  },
]

export function getAppBySlug(slug: string): BuiltByVetsApp | undefined {
  return BUILT_BY_VETS_APPS.find(
    (app) => app.slug.toLowerCase() === slug.toLowerCase(),
  )
}
