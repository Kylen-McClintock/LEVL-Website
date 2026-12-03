import { NextRequest, NextResponse } from 'next/server'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const ALLOWED_ORIGINS = new Set([
  'https://www.levlhealth.com',
  'https://levlhealth.com',
  'https://research-hub.levlhealth.com',
  'http://localhost:3000',
  'http://localhost:5173'
])

function buildCorsHeaders(req: NextRequest): Record<string, string> {
  const origin = req.headers.get('origin') || ''
  const headers: Record<string, string> = {
    Vary: 'Origin',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  }
  if (ALLOWED_ORIGINS.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin
  }
  return headers
}

export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, { status: 204, headers: buildCorsHeaders(req) })
}

export async function POST(req: NextRequest) {
  const corsHeaders = buildCorsHeaders(req)
  try {
    let email = ''
    let source = 'newsletter_web'
    let issueSlug = 'edition-1'

    const contentType = req.headers.get('content-type') || ''
    if (contentType.includes('application/json')) {
      const body = await req.json().catch(() => ({}))
      email = String(body.email || '').trim().toLowerCase()
      source = String(body.source || 'newsletter_web')
      issueSlug = String(body.issueSlug || 'edition-1')
    } else {
      const formData = await req.formData().catch(() => null)
      if (formData) {
        email = String(formData.get('email') || '').trim().toLowerCase()
        source = String(formData.get('source') || 'newsletter_web')
        issueSlug = String(formData.get('issueSlug') || 'edition-1')
      }
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, message: 'Please enter a valid email address.' },
        { status: 400, headers: corsHeaders }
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

    // 1. Save to Supabase (`newsletter_subscribers` table) if configured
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
        } else {
          console.error('[newsletter/subscribe] Supabase status:', sbRes.status)
        }
      } catch (err) {
        console.error('[newsletter/subscribe] Supabase error:', err)
      }
    }

    // 2. Save to Resend Contacts Audience (same audience used across levlhealth.com)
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

        // Send notification email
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
            text: `New newsletter signup: ${email}\nSource: ${source} (${issueSlug})\nSynced channels: ${syncedChannels.join(', ') || 'resend'}`
          })
        }).catch(() => {})
      } catch (err) {
        console.error('[newsletter/subscribe] Resend error:', err)
      }
    }

    // 3. Optional Beehiiv Free-Plan Subscriber Sync (works on Free/Launch plan if BEEHIIV_API_KEY + BEEHIIV_PUBLICATION_ID are set)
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
              reactivate_existing: true,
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
