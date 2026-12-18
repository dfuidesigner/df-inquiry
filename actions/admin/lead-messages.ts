"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/prisma"
import {
  canViewLead,
  leadAccessSelect,
  requirePermission,
  toLeadAccessInput,
} from "@/lib/admin/permissions"
import { sendEmail, sendWhatsApp } from "@/lib/admin/messaging"
import type { Prisma } from "@/generated/prisma/client"
import {
  SendLeadEmailSchema,
  SendLeadWhatsAppSchema,
  type SendLeadEmailInput,
  type SendLeadWhatsAppInput,
} from "@/lib/validations/admin-lead"

type ActionResult = { success: boolean; message: string }

async function getAccessibleLead(id: string) {
  const admin = await requirePermission("EDIT_LEAD")
  const lead = await prisma.inquiry.findUnique({
    where: { id },
    select: {
      ...leadAccessSelect,
      name: true,
      email: true,
      phone: true,
      service: true,
    },
  })
  if (!lead) throw new Error("Lead not found.")
  if (!canViewLead(admin, toLeadAccessInput(lead)))
    throw new Error("You do not have access to this lead.")
  return { admin, lead }
}

async function logMessage(input: {
  inquiryId: string
  adminId: string
  adminName: string
  channel: "EMAIL" | "WHATSAPP"
  success: boolean
  note: string
  metadata?: Prisma.InputJsonObject
}) {
  try {
    await prisma.leadAction.create({
      data: {
        inquiryId: input.inquiryId,
        adminId: input.adminId,
        actionType:
          input.channel === "EMAIL" ? "EMAIL_MESSAGE" : "WHATSAPP_MESSAGE",
        outcome: input.success ? "SENT" : "FAILED",
        note: input.note,
        metadata: input.metadata,
      },
    })
  } catch (error) {
    console.error("Failed to log lead message:", error)
  }
}

export async function sendLeadEmailAction(
  id: string,
  data: SendLeadEmailInput
): Promise<ActionResult> {
  let context: Awaited<ReturnType<typeof getAccessibleLead>> | null = null
  try {
    context = await getAccessibleLead(id)
    const { admin, lead } = context

    const validated = SendLeadEmailSchema.safeParse(data)
    if (!validated.success)
      return { success: false, message: "Enter a subject and message." }
    if (!lead.email)
      return { success: false, message: "This lead has no email address." }

    const { subject, message } = validated.data
    const result = await sendEmail({ to: lead.email, subject, message })

    await logMessage({
      inquiryId: id,
      adminId: admin.id,
      adminName: admin.name,
      channel: "EMAIL",
      success: true,
      note: `Email sent by ${admin.name} to ${lead.email}.\nSubject: ${subject}\n\n${message}`,
      metadata: { channel: "EMAIL", to: lead.email, subject, messageId: result.messageId },
    })

    revalidatePath("/admin/leads")
    revalidatePath("/admin/dashboard")
    return { success: true, message: `Email sent to ${lead.email}.` }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to send email."
    if (context) {
      await logMessage({
        inquiryId: id,
        adminId: context.admin.id,
        adminName: context.admin.name,
        channel: "EMAIL",
        success: false,
        note: `Email by ${context.admin.name} to ${context.lead.email} failed: ${message}`,
        metadata: { channel: "EMAIL", to: context.lead.email, error: message },
      })
    }
    console.error(error)
    return { success: false, message }
  }
}

export async function sendLeadWhatsAppAction(
  id: string,
  data: SendLeadWhatsAppInput
): Promise<ActionResult> {
  let context: Awaited<ReturnType<typeof getAccessibleLead>> | null = null
  try {
    context = await getAccessibleLead(id)
    const { admin, lead } = context

    const validated = SendLeadWhatsAppSchema.safeParse(data)
    if (!validated.success)
      return { success: false, message: "Invalid WhatsApp message." }
    if (!lead.phone)
      return { success: false, message: "This lead has no phone number." }

    const input = validated.data
    const result = await sendWhatsApp({
      phone: lead.phone,
      mode: input.mode,
      text: input.text,
      templateId: input.templateId,
      templateParams: input.templateParams,
    })

    await logMessage({
      inquiryId: id,
      adminId: admin.id,
      adminName: admin.name,
      channel: "WHATSAPP",
      success: true,
      note:
        input.mode === "template"
          ? `WhatsApp template sent by ${admin.name} to ${lead.phone}.`
          : `WhatsApp message sent by ${admin.name} to ${lead.phone}.\n\n${input.text ?? ""}`,
      metadata: {
        channel: "WHATSAPP",
        to: lead.phone,
        mode: input.mode,
        templateId: input.templateId,
        messageId: result.id,
        whatsappMessageId: result.whatsappMessageId,
      },
    })

    revalidatePath("/admin/leads")
    revalidatePath("/admin/dashboard")
    return { success: true, message: `WhatsApp message sent to ${lead.phone}.` }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to send WhatsApp message."
    if (context) {
      await logMessage({
        inquiryId: id,
        adminId: context.admin.id,
        adminName: context.admin.name,
        channel: "WHATSAPP",
        success: false,
        note: `WhatsApp message by ${context.admin.name} to ${context.lead.phone} failed: ${message}`,
        metadata: { channel: "WHATSAPP", to: context.lead.phone, error: message },
      })
    }
    console.error(error)
    return { success: false, message }
  }
}