"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Loader2, Mail, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  sendLeadEmailAction,
  sendLeadWhatsAppAction,
} from "@/actions/admin/lead-messages"
import type { LeadRowData } from "./leads-client"

export type LeadMessageChannel = "EMAIL" | "WHATSAPP"

type LeadMessageDialogProps = {
  lead: LeadRowData | null
  initialChannel: LeadMessageChannel
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function LeadMessageDialog({
  lead,
  initialChannel,
  open,
  onOpenChange,
}: LeadMessageDialogProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  // Parent passes a fresh `key` on every open, so these initial values
  // are re-computed for each lead / channel.
  const [channel, setChannel] = useState<LeadMessageChannel>(initialChannel)
  const [subject, setSubject] = useState(
    () => `Following up on your ${lead?.service ?? ""} enquiry`
  )
  const [emailBody, setEmailBody] = useState(
    () =>
      `Hi ${lead?.name ?? ""},\n\nThanks for your enquiry about ${lead?.service ?? ""}. Our team is reviewing your requirement and will get back to you shortly.\n\nIf you'd like to add anything, just reply to this email.`
  )
  const [whatsAppMode, setWhatsAppMode] = useState<"text" | "template">("text")
  const [whatsAppText, setWhatsAppText] = useState(
    () =>
      `Hi ${lead?.name ?? ""}, thanks for your enquiry about ${lead?.service ?? ""}. Our team will get back to you shortly.`
  )
  const [templateId, setTemplateId] = useState("")
  const [templateParams, setTemplateParams] = useState("")

  function onSubmit() {
    if (!lead) return
    startTransition(async () => {
      const res =
        channel === "EMAIL"
          ? await sendLeadEmailAction(lead.id, { subject, message: emailBody })
          : await sendLeadWhatsAppAction(lead.id, {
              mode: whatsAppMode,
              text: whatsAppMode === "text" ? whatsAppText : undefined,
              templateId:
                whatsAppMode === "template"
                  ? templateId || undefined
                  : undefined,
              templateParams:
                whatsAppMode === "template"
                  ? templateParams
                      .split("\n")
                      .map((value) => value.trim())
                      .filter(Boolean)
                  : undefined,
            })

      if (!res.success) {
        toast.error(res.message)
        return
      }
      toast.success(res.message)
      onOpenChange(false)
      router.refresh()
    })
  }

  const canSend =
    channel === "EMAIL"
      ? subject.trim().length >= 3 && emailBody.trim().length >= 5
      : whatsAppMode === "template" || whatsAppText.trim().length > 0

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-150">
        <DialogHeader>
          <DialogTitle>Message {lead?.name}</DialogTitle>
          <DialogDescription>
            Send a follow-up without leaving the lead. Every send (and failure)
            is logged in the lead timeline.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            variant={channel === "EMAIL" ? "default" : "outline"}
            className="gap-2"
            onClick={() => setChannel("EMAIL")}
          >
            <Mail className="h-4 w-4" /> Email
          </Button>
          <Button
            type="button"
            variant={channel === "WHATSAPP" ? "default" : "outline"}
            className="gap-2"
            onClick={() => setChannel("WHATSAPP")}
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </Button>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>To</Label>
            <Input
              readOnly
              value={
                channel === "EMAIL" ? (lead?.email ?? "") : (lead?.phone ?? "")
              }
            />
          </div>

          {channel === "EMAIL" ? (
            <>
              <div className="space-y-2">
                <Label>Subject</Label>
                <Input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Message</Label>
                <Textarea
                  rows={7}
                  value={emailBody}
                  onChange={(e) => setEmailBody(e.target.value)}
                />
              </div>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <Label>Message type</Label>
                <Select
                  value={whatsAppMode}
                  onValueChange={(value) =>
                    setWhatsAppMode(value as "text" | "template")
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="text">Text message</SelectItem>
                    <SelectItem value="template">Template message</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {whatsAppMode === "text" ? (
                <>
                  <div className="space-y-2">
                    <Label>Message</Label>
                    <Textarea
                      rows={5}
                      value={whatsAppText}
                      onChange={(e) => setWhatsAppText(e.target.value)}
                    />
                  </div>
                  <p className="rounded-md bg-muted p-3 text-xs text-muted-foreground">
                    Text messages only work inside WhatsApp&apos;s 24-hour
                    customer-service window. If it is closed, switch to a
                    template message.
                  </p>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <Label>Template ID</Label>
                    <Input
                      value={templateId}
                      onChange={(e) => setTemplateId(e.target.value)}
                      placeholder="Leave blank to use WACRM_WHATSAPP_TEMPLATE_ID"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Template variables (optional)</Label>
                    <Textarea
                      rows={4}
                      value={templateParams}
                      onChange={(e) => setTemplateParams(e.target.value)}
                      placeholder={"One value per line, in {{1}}, {{2}} order"}
                    />
                  </div>
                </>
              )}
            </>
          )}
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            onClick={onSubmit}
            disabled={isPending || !canSend}
            className="gap-2"
          >
            {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
            {channel === "EMAIL" ? "Send Email" : "Send WhatsApp"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
