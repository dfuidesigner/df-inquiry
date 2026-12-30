import nodemailer from "nodemailer"

// Server-only helpers. Never import this file from a client component.

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;")
}

export async function sendEmail(input: {
  to: string
  subject: string
  message: string
  /** Optional Reply-To header (e.g. the lead's email on lead alerts). */
  replyTo?: string
}) {
  const host = process.env.MAIL_HOST
  const user = process.env.MAIL_USERNAME
  const pass = process.env.MAIL_PASSWORD
  if (!host || !user || !pass) {
    throw new Error(
      "Email is not configured. Set MAIL_HOST, MAIL_USERNAME and MAIL_PASSWORD."
    )
  }

  const port = Number(process.env.MAIL_PORT) || 587
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  })

  const fromName = process.env.MAIL_FROM_NAME || "Digital Fueled"
  const fromAddress = process.env.MAIL_FROM_ADDRESS || user

  const info = await transporter.sendMail({
    from: `"${fromName}" <${fromAddress}>`,
    replyTo: input.replyTo,
    to: input.to,
    subject: input.subject,
    text: input.message,
    html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#111827;white-space:pre-wrap">${escapeHtml(input.message)}</div>`,
  })

  return { messageId: info.messageId }
}

export function normalizeWhatsAppPhone(raw: string) {
  const trimmed = raw.trim()
  const digits = trimmed.replace(/\D/g, "")
  if (!digits) throw new Error("Lead does not have a valid phone number.")

  if (trimmed.startsWith("+")) return `+${digits}`

  const countryCode = process.env.WACRM_DEFAULT_COUNTRY_CODE?.replace(/\D/g, "")
  if (countryCode && digits.length === 10) return `+${countryCode}${digits}`
  return `+${digits}`
}

type FueledInboxResult = { id?: string; whatsappMessageId?: string }

export async function sendWhatsApp(input: {
  phone: string
  mode: "text" | "template"
  text?: string
  templateId?: string
  templateParams?: string[]
}): Promise<FueledInboxResult> {
  const baseUrl = process.env.WACRM_BASE_URL?.replace(/\/$/, "")
  const { WACRM_API_KEY: apiKey } = process.env
  if (!baseUrl || !apiKey) {
    throw new Error(
      "WhatsApp is not configured. Set WACRM_BASE_URL and WACRM_API_KEY."
    )
  }

  const phone = normalizeWhatsAppPhone(input.phone)
  const templateId = input.templateId || process.env.WACRM_WHATSAPP_TEMPLATE_ID

  const body =
    input.mode === "template"
      ? {
          phone,
          template_id: templateId,
          ...(input.templateParams?.length
            ? { template_params: input.templateParams }
            : {}),
        }
      : { phone, text: input.text }

  if (input.mode === "template" && !templateId) {
    throw new Error(
      "Enter a template ID, or set WACRM_WHATSAPP_TEMPLATE_ID in .env."
    )
  }

  const res = await fetch(`${baseUrl}/api/v1/messages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15_000),
  })

  const payload = (await res.json().catch(() => null)) as {
    data?: FueledInboxResult
    delivered?: boolean
    error?: string
  } | null

  if (!res.ok) {
    const reason = payload?.error || `Request failed (${res.status})`
    if (res.status === 409)
      throw new Error(
        "WhatsApp 24-hour window is closed for this lead. Send a template message instead."
      )
    if (res.status === 403)
      throw new Error("WhatsApp API key is missing the messages:send scope.")
    if (res.status === 404)
      throw new Error("WhatsApp template not found or not approved.")
    throw new Error(`WhatsApp send failed: ${reason}`)
  }

  return payload?.data ?? {}
}