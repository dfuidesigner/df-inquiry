import { sendEmail, sendWhatsApp } from "@/lib/admin/messaging"

// Server-only helpers. Never import this file from a client component.
//
// When a new lead arrives (POST /api/contact or the submitContactForm
// server action), the team gets the same lead two ways:
//   1. An email to LEAD_NOTIFY_EMAILS (default: digitalfueled@gmail.com)
//      via the existing MAIL_* SMTP settings (see lib/admin/messaging.ts).
//   2. A WhatsApp message to LEAD_NOTIFY_WHATSAPP_NUMBERS
//      (default: +91 78381 52753) via WACRM
//      (WACRM_BASE_URL + WACRM_API_KEY).
//
// Both destinations are overridable in .env — see .env.example.
// Notification failures are logged but NEVER thrown: the lead is already
// saved in the database, and a mail/WhatsApp outage must not fail the
// visitor's submission.

export type LeadNotificationLead = {
  id?: string
  name: string
  email: string
  phone: string
  service: string
  message?: string | null
  company?: string | null
  location?: string | null
  source?: string | null
  utm_source?: string | null
  utm_medium?: string | null
  utm_campaign?: string | null
  utm_content?: string | null
  utm_term?: string | null
  createdAt?: Date | string | null
}

export type LeadNotifyResult = {
  email: { to: string[]; ok: boolean; error?: string }
  whatsapp: { to: string; ok: boolean; error?: string }[]
}

const DEFAULT_NOTIFY_EMAILS = ["digitalfueled@gmail.com"]
// +91 78381 52753 (Mohan Sharma, as listed on the site), digits only.
const DEFAULT_NOTIFY_WHATSAPP_NUMBERS = ["917838152753"]

function parseList(raw: string | undefined): string[] {
  if (!raw) return []
  // Split on comma/semicolon only, so numbers like "+91 98765 43210" stay intact.
  return raw
    .split(/[,;]+/)
    .map((part) => part.trim())
    .filter(Boolean)
}

export function getLeadNotifyEmails(): string[] {
  const fromEnv = parseList(process.env.LEAD_NOTIFY_EMAILS).filter((value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  )
  return [...new Set(fromEnv.length ? fromEnv : DEFAULT_NOTIFY_EMAILS)]
}

export function getLeadNotifyWhatsAppNumbers(): string[] {
  const fromEnv = parseList(process.env.LEAD_NOTIFY_WHATSAPP_NUMBERS)
    .map((value) => value.replace(/\D/g, ""))
    .filter((digits) => digits.length >= 10)
  return [
    ...new Set(fromEnv.length ? fromEnv : DEFAULT_NOTIFY_WHATSAPP_NUMBERS),
  ]
}

export function formatLeadMessage(lead: LeadNotificationLead): string {
  const utmParts = [
    lead.utm_source && `source=${lead.utm_source}`,
    lead.utm_medium && `medium=${lead.utm_medium}`,
    lead.utm_campaign && `campaign=${lead.utm_campaign}`,
    lead.utm_content && `content=${lead.utm_content}`,
    lead.utm_term && `term=${lead.utm_term}`,
  ].filter(Boolean)

  const receivedAt = lead.createdAt
    ? new Date(lead.createdAt).toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "short",
      })
    : null

  const rows: [string, string | null | undefined][] = [
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Service", lead.service],
    ["Company", lead.company],
    ["Location", lead.location],
    ["Source", lead.source],
    ["UTM", utmParts.length ? utmParts.join(" · ") : null],
    ["Message", lead.message],
    ["Received", receivedAt],
    ["Lead ID", lead.id],
  ]

  const lines = rows
    .filter(([, value]) => value && String(value).trim().length > 0)
    .map(([label, value]) => `${label}: ${String(value).trim()}`)

  return `New Lead Received — Digital Fueled Website\n${"-".repeat(42)}\n${lines.join(
    "\n"
  )}`
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms)
    ),
  ])
}

async function sendWhatsAppToNumber(number: string, lead: LeadNotificationLead) {
  const text = formatLeadMessage(lead)

  try {
    await sendWhatsApp({ phone: number, mode: "text", text })
  } catch (error) {
    // WACRM/Meta free-text messages need an open 24-hour session window.
    // If that window is closed for this number and an alert template is
    // configured, retry once with the template.
    const message = error instanceof Error ? error.message : String(error)
    const templateId = process.env.LEAD_NOTIFY_WHATSAPP_TEMPLATE_ID
    if (!message.includes("24-hour window") || !templateId) throw error

    await sendWhatsApp({
      phone: number,
      mode: "template",
      templateId,
      templateParams: [
        lead.name,
        lead.phone,
        lead.service,
        lead.email,
        lead.message?.trim() || "-",
      ],
    })
  }
}

/**
 * Email + WhatsApp the same lead to the team. Never throws — every
 * channel reports its own ok/error in the returned summary and logs
 * failures, so callers can safely `await notifyNewLead(lead)`.
 */
export async function notifyNewLead(
  lead: LeadNotificationLead
): Promise<LeadNotifyResult> {
  const emails = getLeadNotifyEmails()
  const whatsappNumbers = getLeadNotifyWhatsAppNumbers()

  const [emailResult, ...whatsappResults] = await Promise.allSettled([
    withTimeout(
      sendEmail({
        to: emails.join(", "),
        subject: `New Lead: ${lead.service} enquiry from ${lead.name}`,
        message: formatLeadMessage(lead),
        replyTo: lead.email,
      }),
      10_000,
      "Lead email"
    ),
    ...whatsappNumbers.map((number) =>
      withTimeout(
        sendWhatsAppToNumber(number, lead),
        20_000,
        `Lead WhatsApp to ${number}`
      )
    ),
  ])

  const email =
    emailResult.status === "fulfilled"
      ? { to: emails, ok: true }
      : {
          to: emails,
          ok: false,
          error:
            emailResult.reason instanceof Error
              ? emailResult.reason.message
              : String(emailResult.reason),
        }
  if (!email.ok) {
    console.error("[lead-notify] Failed to email new lead:", email.error)
  }

  const whatsapp = whatsappNumbers.map((to, index) => {
    const result = whatsappResults[index]
    if (result.status === "fulfilled") return { to, ok: true }
    const error =
      result.reason instanceof Error
        ? result.reason.message
        : String(result.reason)
    console.error(`[lead-notify] Failed to WhatsApp new lead to ${to}:`, error)
    return { to, ok: false, error }
  })

  return { email, whatsapp }
}