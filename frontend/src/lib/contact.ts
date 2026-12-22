import { createServerFn } from '@tanstack/react-start'
import { getRequestIP } from '@tanstack/react-start/server'

export interface ContactInput {
  name: string
  email: string
  phone?: string
  company?: string
  service: string
  message: string
  /** Page the form was sent from, for context in the email */
  page?: string
  /** Honeypot: real visitors never fill this in */
  website?: string
}

export type ContactResult = { ok: true } | { ok: false; error: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function parseContact(raw: unknown): ContactInput {
  const d = (raw ?? {}) as Record<string, unknown>
  return {
    name: clean(d.name, 120),
    email: clean(d.email, 200),
    phone: clean(d.phone, 40),
    company: clean(d.company, 160),
    service: clean(d.service, 80),
    message: clean(d.message, 5000),
    page: clean(d.page, 200),
    website: clean(d.website, 200),
  }
}

// Simple in-memory limit: 5 messages per IP per 10 minutes (per container).
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > MAX_PER_WINDOW
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}

export const sendContactMessage = createServerFn({ method: 'POST' })
  .inputValidator(parseContact)
  .handler(async ({ data }): Promise<ContactResult> => {
    // Bots fill hidden fields; pretend success so they don't retry.
    if (data.website) return { ok: true }

    if (!data.name || !data.message || !data.service) {
      return { ok: false, error: 'Please fill in your name, the service you need and a short description.' }
    }
    if (!EMAIL_RE.test(data.email)) {
      return { ok: false, error: 'Enter a valid email address so we can reply to you.' }
    }

    const ip = getRequestIP({ xForwardedFor: true }) ?? 'unknown'
    if (rateLimited(ip)) {
      return { ok: false, error: 'Too many messages from this connection. Try again in a few minutes, or reach us on WhatsApp.' }
    }

    const apiKey = process.env.BREVO_API_KEY
    const to = process.env.CONTACT_TO || 'mail@ububa.org'
    const from = process.env.CONTACT_FROM || 'mail@ububa.org'

    if (!apiKey) {
      console.error('[contact] BREVO_API_KEY must be set to send email')
      return { ok: false, error: 'Our form is temporarily unavailable. Email mail@ububa.org or message us on WhatsApp.' }
    }

    const rows: Array<[string, string | undefined]> = [
      ['Name', data.name],
      ['Email', data.email],
      ['Phone', data.phone],
      ['Company', data.company],
      ['Service', data.service],
      ['Sent from', data.page],
    ]
    const text =
      rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\n${data.message}\n`
    const html =
      `<table cellpadding="4" style="font-family:sans-serif;font-size:14px">` +
      rows
        .filter(([, v]) => v)
        .map(([k, v]) => `<tr><td style="color:#666">${k}</td><td><strong>${escapeHtml(v!)}</strong></td></tr>`)
        .join('') +
      `</table><p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(data.message)}</p>`

    try {
      // Brevo transactional email API: https://developers.brevo.com/reference/sendtransacemail
      const res = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: { 'api-key': apiKey, 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({
          sender: { name: 'Ububa website', email: from },
          to: [{ email: to }],
          replyTo: { email: data.email, name: data.name },
          subject: `New enquiry: ${data.service} from ${data.name}`,
          textContent: text,
          htmlContent: html,
        }),
        signal: AbortSignal.timeout(15_000),
      })
      if (!res.ok) {
        console.error(`[contact] Brevo returned ${res.status}: ${await res.text()}`)
        return { ok: false, error: 'We could not send your message. Email mail@ububa.org or message us on WhatsApp.' }
      }
      return { ok: true }
    } catch (err) {
      console.error('[contact] failed to reach Brevo', err)
      return { ok: false, error: 'We could not send your message. Email mail@ububa.org or message us on WhatsApp.' }
    }
  })
