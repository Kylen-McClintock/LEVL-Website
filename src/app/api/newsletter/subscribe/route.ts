import crypto from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const ISSUE_SLUG_REGEX = /^[a-z0-9_-]{1,80}$/i
const RESEARCH_PAPER_SOURCE_REGEX = /^research_paper_[a-z0-9-]{2,80}$/

const MAX_BODY_BYTES = 4096
const MIN_TOKEN_AGE_MS = 600
const MAX_TOKEN_AGE_MS = 7 * 24 * 60 * 60 * 1000 // 7 days for tabs left open

const PRODUCTION_ORIGINS = new Set([
  'https://www.levlhealth.com',
  'https://levlhealth.com',
  'https://research-hub.levlhealth.com',
  'https://2026-levl-protocols-app.vercel.app'
])

const DEV_ORIGINS = new Set([
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:5173',
  'http://127.0.0.1:5173'
])

const ALLOWED_EXACT_SOURCES = new Set([
  'newsletter_catalog_hero',
  'newsletter_issue_hero',
  'newsletter_issue_closing',
  'learn_page_cta',
  'research_hub_cta',
  'research_article_biological_age_frontier'
])

const AUTOMATED_UA_PATTERN =
  /curl\/|wget\/|python-requests|python-urllib|aiohttp|httpx|go-http-client|libwww-perl|scrapy|axios\/|node-fetch|undici|postmanruntime|httpie|apache-httpclient|guzzlehttp|okhttp|java\/|headlesschrome|phantomjs|slimerjs/i

const NO_STORE_HEADERS: Record<string, string> = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
  Pragma: 'no-cache'
}

// Per-instance sliding-window rate limits and one-time nonce replay guard
const rateBuckets = new Map<string, number[]>()
const usedNonces = new Map<string, number>()

function isAllowedOrigin(origin: string): boolean {
  if (!origin) return false
  if (PRODUCTION_ORIGINS.has(origin)) return true
  if (process.env.NODE_ENV !== 'production' && DEV_ORIGINS.has(origin)) return true
  return false
}

function parseOriginFromHeader(value: string | null): string {
  if (!value) return ''
  try {
    return new URL(value).origin
  } catch {
    return ''
  }
}

function isAllowedSource(source: string): boolean {
  return ALLOWED_EXACT_SOURCES.has(source) || RESEARCH_PAPER_SOURCE_REGEX.test(source)
}

function getClientIp(req: NextRequest): string {
  const xff = req.headers.get('x-forwarded-for')
  if (xff) {
    const first = xff.split(',')[0]?.trim()
    if (first) return first.slice(0, 128)
  }
  const realIp = req.headers.get('x-real-ip')?.trim()
  if (realIp) return realIp.slice(0, 128)
  return 'unknown'
}

function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now()
  if (rateBuckets.size > 4000) {
    for (const [k, hits] of rateBuckets) {
      const fresh = hits.filter((t) => now - t < windowMs)
      if (fresh.length === 0) rateBuckets.delete(k)
      else rateBuckets.set(k, fresh)
    }
  }
  const existing = (rateBuckets.get(key) || []).filter((t) => now - t < windowMs)
  if (existing.length >= maxRequests) {
    rateBuckets.set(key, existing)
    return false
  }
  existing.push(now)
  rateBuckets.set(key, existing)
  return true
}

function getTokenSecret(): Buffer {
  const seed = (
    process.env.NEWSLETTER_TOKEN_SECRET ||
    process.env.RESEND_API_KEY ||
    process.env.BEEHIIV_API_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    'levl-local-dev-newsletter-secret'
  ).trim()
  return crypto.createHash('sha256').update(`levl-newsletter-token-v1:${seed}`).digest()
}

function signPayload(payload: string): string {
  return crypto.createHmac('sha256', getTokenSecret()).update(payload).digest('hex').slice(0, 32)
}

function mintFormToken(): string {
  const issuedAt = Date.now().toString(36)
  const nonce = crypto.randomBytes(12).toString('hex')
  const payload = `${issuedAt}.${nonce}`
  const sig = signPayload(payload)
  return `${payload}.${sig}`
}

type TokenCheckResult =
  | { ok: true }
  | { ok: false; code: 'invalid_token' | 'token_expired' | 'too_fast' }

function verifyAndConsumeToken(token: string): TokenCheckResult {
  if (!token || typeof token !== 'string' || token.length > 128) {
    return { ok: false, code: 'invalid_token' }
  }
  const parts = token.split('.')
  if (parts.length !== 3) return { ok: false, code: 'invalid_token' }
  const [issuedAtStr, nonce, sig] = parts
  if (!issuedAtStr || !nonce || !sig || !/^[a-f0-9]{24}$/.test(nonce) || !/^[a-f0-9]{32}$/.test(sig)) {
    return { ok: false, code: 'invalid_token' }
  }

  const expectedSig = signPayload(`${issuedAtStr}.${nonce}`)
  const sigBuf = Buffer.from(sig, 'hex')
  const expBuf = Buffer.from(expectedSig, 'hex')
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return { ok: false, code: 'invalid_token' }
  }

  const issuedAtMs = Number.parseInt(issuedAtStr, 36)
  if (!Number.isFinite(issuedAtMs)) return { ok: false, code: 'invalid_token' }

  const now = Date.now()
  const ageMs = now - issuedAtMs
  if (ageMs < -5000 || ageMs > MAX_TOKEN_AGE_MS) {
    return { ok: false, code: 'token_expired' }
  }
  if (ageMs < MIN_TOKEN_AGE_MS) {
    return { ok: false, code: 'too_fast' }
  }

  // Prune and reject single-instance nonce replays
  if (usedNonces.size > 5000) {
    for (const [n, ts] of usedNonces) {
      if (now - ts > 60 * 60_000) usedNonces.delete(n)
    }
  }
  if (usedNonces.has(nonce)) {
    return { ok: false, code: 'invalid_token' }
  }
  usedNonces.set(nonce, now)
  return { ok: true }
}

function buildCorsHeaders(req: NextRequest): Record<string, string> {
  const origin = (req.headers.get('origin') || '').trim()
  const headers: Record<string, string> = {
    Vary: 'Origin',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-LEVL-Newsletter',
    'Access-Control-Max-Age': '600'
  }
  if (isAllowedOrigin(origin)) {
    headers['Access-Control-Allow-Origin'] = origin
  }
  return headers
}

export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, { status: 204, headers: buildCorsHeaders(req) })
}

// Mints a short, stateless HMAC-signed timestamp token invisibly when a real signup form mounts
export async function GET(req: NextRequest) {
  const corsHeaders = buildCorsHeaders(req)
  const ua = (req.headers.get('user-agent') || '').trim()
  if (!ua || AUTOMATED_UA_PATTERN.test(ua)) {
    return NextResponse.json(
      { ok: false },
      { status: 403, headers: { ...corsHeaders, ...NO_STORE_HEADERS } }
    )
  }

  const origin = (req.headers.get('origin') || '').trim()
  const refererOrigin = parseOriginFromHeader(req.headers.get('referer'))
  if (origin && !isAllowedOrigin(origin)) {
    return NextResponse.json(
      { ok: false },
      { status: 403, headers: { ...corsHeaders, ...NO_STORE_HEADERS } }
    )
  }
  if (refererOrigin && !isAllowedOrigin(refererOrigin)) {
    return NextResponse.json(
      { ok: false },
      { status: 403, headers: { ...corsHeaders, ...NO_STORE_HEADERS } }
    )
  }

  const ip = getClientIp(req)
  if (!checkRateLimit(`get:${ip}`, 40, 10 * 60_000)) {
    return NextResponse.json(
      { ok: false },
      { status: 429, headers: { ...corsHeaders, ...NO_STORE_HEADERS } }
    )
  }

  return NextResponse.json(
    { ok: true, token: mintFormToken() },
    { status: 200, headers: { ...corsHeaders, ...NO_STORE_HEADERS } }
  )
}

export async function POST(req: NextRequest) {
  const corsHeaders = { ...buildCorsHeaders(req), ...NO_STORE_HEADERS }

  try {
    // 1. Require JSON + custom client header (blocks raw HTML form scrapers and simple cross-site POSTs)
    const contentType = (req.headers.get('content-type') || '').toLowerCase()
    if (!contentType.includes('application/json')) {
      return NextResponse.json(
        { ok: false, message: 'Invalid request format.' },
        { status: 415, headers: corsHeaders }
      )
    }

    if (req.headers.get('x-levl-newsletter') !== '1') {
      return NextResponse.json(
        { ok: false, message: 'Request could not be verified. Please refresh and try again.' },
        { status: 403, headers: corsHeaders }
      )
    }

    // 2. Enforce allowed Origin (falling back to Referer origin if a proxy omits Origin)
    const originHeader = (req.headers.get('origin') || '').trim()
    const refererOrigin = parseOriginFromHeader(req.headers.get('referer'))
    const effectiveOrigin = originHeader || refererOrigin
    if (!isAllowedOrigin(effectiveOrigin)) {
      return NextResponse.json(
        { ok: false, message: 'Origin not allowed.' },
        { status: 403, headers: corsHeaders }
      )
    }

    // 3. Reject obvious non-browser HTTP clients
    const ua = (req.headers.get('user-agent') || '').trim()
    if (!ua || AUTOMATED_UA_PATTERN.test(ua)) {
      return NextResponse.json(
        { ok: false, message: 'Request could not be verified.' },
        { status: 403, headers: corsHeaders }
      )
    }

    // 4. Enforce small payload cap
    const contentLength = Number(req.headers.get('content-length') || '0')
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, message: 'Request payload is too large.' },
        { status: 413, headers: corsHeaders }
      )
    }

    const rawBody = await req.text()
    if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, message: 'Request payload is too large.' },
        { status: 413, headers: corsHeaders }
      )
    }

    let body: Record<string, unknown> = {}
    try {
      const parsed = JSON.parse(rawBody)
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        body = parsed as Record<string, unknown>
      }
    } catch {
      return NextResponse.json(
        { ok: false, message: 'Invalid JSON payload.' },
        { status: 400, headers: corsHeaders }
      )
    }

    // 5. Rate-limit by client IP
    const ip = getClientIp(req)
    if (
      !checkRateLimit(`post10m:${ip}`, 6, 10 * 60_000) ||
      !checkRateLimit(`post1h:${ip}`, 15, 60 * 60_000)
    ) {
      return NextResponse.json(
        { ok: false, message: 'Too many signup attempts. Please try again in a few minutes.' },
        { status: 429, headers: corsHeaders }
      )
    }

    // 6. Validate email syntax & hygiene
    const email = String(body.email || '').trim().toLowerCase()
    if (
      !email ||
      email.length > 254 ||
      email.includes('..') ||
      /[\r\n]/.test(email) ||
      !EMAIL_REGEX.test(email)
    ) {
      return NextResponse.json(
        { ok: false, message: 'Please enter a valid email address.' },
        { status: 400, headers: corsHeaders }
      )
    }

    // 7. Invisible honeypot: silently return success without emailing or saving anything
    const honeypot = String(body.company ?? body.website ?? '').trim()
    if (honeypot.length > 0) {
      return NextResponse.json(
        {
          ok: true,
          email,
          message:
            "You're subscribed to Outpace Aging! Check your inbox for your welcome email. New editions arrive every Thursday."
        },
        { status: 200, headers: corsHeaders }
      )
    }

    // 8. Require an explicit allowlisted signup source & valid issueSlug (rejects missing/default `newsletter_web`)
    const source = String(body.source || '').trim()
    const issueSlug = String(body.issueSlug || '').trim()
    if (!isAllowedSource(source) || !ISSUE_SLUG_REGEX.test(issueSlug)) {
      return NextResponse.json(
        { ok: false, message: 'Please refresh the page and submit from the signup form.' },
        { status: 400, headers: corsHeaders }
      )
    }

    // 9. Verify stateless HMAC timestamp token & minimum elapsed time (server-side clock)
    const tokenCheck = verifyAndConsumeToken(String(body.token || '').trim())
    if (!tokenCheck.ok) {
      const status = tokenCheck.code === 'too_fast' ? 429 : 403
      return NextResponse.json(
        {
          ok: false,
          code: tokenCheck.code,
          message: 'Please wait a moment and try subscribing again.'
        },
        { status, headers: corsHeaders }
      )
    }

    // 10. Rate-limit repeated submissions for the same email address
    const emailHash = crypto.createHash('sha256').update(email).digest('hex').slice(0, 16)
    if (!checkRateLimit(`email10m:${emailHash}`, 2, 10 * 60_000)) {
      return NextResponse.json(
        {
          ok: true,
          email,
          message:
            "You're subscribed to Outpace Aging! Check your inbox for your welcome email. New editions arrive every Thursday."
        },
        { status: 200, headers: corsHeaders }
      )
    }

    const syncedChannels: string[] = []
    const supabaseUrl = (
      process.env.NEXT_PUBLIC_SUPABASE_URL ||
      'https://allzcxnbvabahocbgbmt.supabase.co'
    ).trim()
    const supabaseKey = (
      process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      ''
    ).trim()
    const resendApiKey = (process.env.RESEND_API_KEY || '').trim()
    const resendAudienceId = (
      process.env.RESEND_AUDIENCE_ID || '442c6812-7d1d-44c2-866f-922b4d8f5349'
    ).trim()

    // A. Save to Supabase (`newsletter_subscribers` table) if configured & table exists
    if (supabaseUrl && supabaseKey) {
      try {
        const sbRes = await fetch(
          `${supabaseUrl}/rest/v1/newsletter_subscribers?on_conflict=email`,
          {
            method: 'POST',
            headers: {
              apikey: supabaseKey,
              Authorization: `Bearer ${supabaseKey}`,
              'Content-Type': 'application/json',
              Prefer: 'resolution=merge-duplicates,return=minimal'
            },
            body: JSON.stringify({
              email,
              source,
              issue_slug: issueSlug,
              status: 'active',
              updated_at: new Date().toISOString()
            })
          }
        )
        if (sbRes.ok) {
          syncedChannels.push('supabase')
        } else if (sbRes.status !== 404) {
          console.error('[newsletter/subscribe] Supabase status:', sbRes.status)
        }
      } catch (err) {
        console.error('[newsletter/subscribe] Supabase error:', err)
      }
    }

    // B. Save to Resend Contacts Audience
    if (resendApiKey && resendAudienceId) {
      try {
        const resendContactRes = await fetch(
          `https://api.resend.com/audiences/${resendAudienceId}/contacts`,
          {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${resendApiKey}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              email,
              unsubscribed: false
            })
          }
        )
        if (resendContactRes.ok) {
          syncedChannels.push('resend_audience')
        } else {
          console.error('[newsletter/subscribe] Resend status:', resendContactRes.status)
        }
      } catch (err) {
        console.error('[newsletter/subscribe] Resend error:', err)
      }
    }

    // C. Beehiiv Subscriber Sync (single opt-in; never forcibly reactivate opted-out addresses)
    const beehiivApiKey = process.env.BEEHIIV_API_KEY?.trim()
    const beehiivPubId = process.env.BEEHIIV_PUBLICATION_ID?.trim()
    if (beehiivApiKey && beehiivPubId) {
      try {
        const bhRes = await fetch(
          `https://api.beehiiv.com/v2/publications/${beehiivPubId}/subscriptions`,
          {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${beehiivApiKey}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              email,
              reactivate_existing: false,
              send_welcome_email: true,
              utm_source: 'levlhealth.com',
              utm_medium: 'organic',
              utm_campaign: `outpace_aging_${issueSlug}`
            })
          }
        )
        if (bhRes.ok) {
          syncedChannels.push('beehiiv')
        } else {
          console.error('[newsletter/subscribe] Beehiiv status:', bhRes.status)
        }
      } catch (err) {
        console.error('[newsletter/subscribe] Beehiiv error:', err)
      }
    }

    if (syncedChannels.length === 0) {
      return NextResponse.json(
        {
          ok: false,
          message:
            'Subscription service is temporarily unavailable. Please try again in a moment.'
        },
        { status: 503, headers: corsHeaders }
      )
    }

    // D. Send owner notification email AFTER all channels finish so summary is accurate
    if (resendApiKey) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: 'Outpace Aging Newsletter <onboarding@resend.dev>',
          to: ['kylen.mcclintock@gmail.com'],
          subject: `New Outpace Aging Subscriber: ${email}`,
          text: `New newsletter signup: ${email}\nSource: ${source} (${issueSlug})\nSynced channels: ${syncedChannels.join(', ')}`
        })
      }).catch(() => {})
    }

    return NextResponse.json(
      {
        ok: true,
        email,
        syncedChannels,
        message:
          "You're subscribed to Outpace Aging! Check your inbox for your welcome email. New editions arrive every Thursday."
      },
      { headers: corsHeaders }
    )
  } catch (err: unknown) {
    return NextResponse.json(
      {
        ok: false,
        message:
          err instanceof Error
            ? err.message
            : 'Unable to subscribe right now. Please try again.'
      },
      { status: 500, headers: corsHeaders }
    )
  }
}
