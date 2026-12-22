"use client"

import { useState } from "react"
import { ArrowRight, ChevronDown, Loader2 } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { contactSchema, type ContactFormValues } from "@/lib/validations"
import { submitContactForm } from "../actions" // Adjust relative path if needed

interface AuditFormProps {
  defaultService?: string
  source?: string
}

export function AuditForm({
  defaultService = "",
  source = "Audit Form",
}: AuditFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: defaultService,
      message: "",
      website: "",
      formStart: "",
      source,
    },
  })

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true)
    try {
      let parsedUtmData: Record<string, string> = {}
      if (typeof window !== "undefined") {
        try {
          const storedUtm = localStorage.getItem("digitalFueledSource")
          if (storedUtm) {
            parsedUtmData = JSON.parse(storedUtm)
          }
        } catch (error) {
          console.error("Failed to parse UTM data:", error)
        }
      }

      data.utm_source = parsedUtmData.utm_source || "Direct"
      data.utm_medium = parsedUtmData.utm_medium || ""
      data.utm_campaign = parsedUtmData.utm_campaign || ""
      data.utm_content = parsedUtmData.utm_content || ""
      data.utm_term = parsedUtmData.utm_term || ""

      const response = await submitContactForm(data)

      if (response.success) {
        router.push("/thank-you")
      } else {
        toast.error(
          response.error || "Failed to send message. Please try again."
        )
        setIsSubmitting(false)
      }
    } catch (error) {
      console.error("Submission error:", error)
      toast.error("Failed to send message.")
      setIsSubmitting(false)
    }
  }

  const getFieldClass = (hasError?: boolean) =>
    `mt-2 h-11 w-full rounded border px-3 text-sm font-normal text-[#26384f] outline-none transition placeholder:text-[#97a4b7] focus:border-[#4c91ff] focus:ring-2 focus:ring-blue-100 ${
      hasError ? "border-red-500 bg-red-50" : "border-[#dce3ed] bg-white"
    }`

  return (
    <div
      id="audit"
      className="animate-rise rounded-xl border border-[#e3eaf4] bg-white px-5 py-7 shadow-[0_20px_65px_rgba(42,71,100,.09)] md:px-8"
    >
      <div className="text-center">
        <h2 className="font-mono text-2xl">Let’s discuss your project.</h2>
        <p className="mt-2 mb-6 text-sm leading-[1.7] text-[#333]">
          Share your details, and we’ll book a call at your preferred time.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Honeypot field */}
        <input
          type="text"
          {...register("website")}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="grid grid-cols-1 gap-4 min-[400px]:grid-cols-2">
          <label className="text-xs font-bold text-[#26384f]">
            Your Name
            <input
              className={getFieldClass(!!errors.name)}
              placeholder="Enter Your Name"
              autoComplete="name"
              {...register("name")}
            />
            {errors.name && (
              <span className="mt-1 block text-[10px] font-normal text-red-500">
                {errors.name.message}
              </span>
            )}
          </label>

          <label className="text-xs font-bold text-[#26384f]">
            Your Email
            <input
              className={getFieldClass(!!errors.email)}
              type="email"
              placeholder="Enter Your Email"
              autoComplete="email"
              {...register("email")}
            />
            {errors.email && (
              <span className="mt-1 block text-[10px] font-normal text-red-500">
                {errors.email.message}
              </span>
            )}
          </label>

          <label className="text-xs font-bold text-[#26384f]">
            Your Phone Number
            <input
              className={getFieldClass(!!errors.phone)}
              type="tel"
              placeholder="Enter Phone Number"
              autoComplete="tel"
              {...register("phone")}
            />
            {errors.phone && (
              <span className="mt-1 block text-[10px] font-normal text-red-500">
                {errors.phone.message}
              </span>
            )}
          </label>

          <label className="text-xs font-bold text-[#26384f]">
            <span className="invisible"> What are you looking for?</span>
            <span className="relative block">
              <select
                className={`${getFieldClass(!!errors.service)} appearance-none pr-9`}
                {...register("service")}
              >
                {/* <option value="">Select Service..</option>
                <option value="website-design">
                  Website Design and Development
                </option>
                <option value="mobile-app">Mobile App Development</option>
                <option value="digital-marketing">Digital Marketing</option>
                <option value="game-development">Game Development</option> */}
                <option value="SEO">Search Engine Optimization (SEO)</option>
                {/* <option value="other">Other</option> */}
              </select>
              <ChevronDown
                size={16}
                className="pointer-events-none absolute top-[22px] right-3 text-[#66778a]"
              />
            </span>
            {errors.service && (
              <span className="mt-1 block text-[10px] font-normal text-red-500">
                {errors.service.message}
              </span>
            )}
          </label>

          <label className="text-xs font-bold text-[#26384f] min-[400px]:col-span-2">
            Project Brief
            <textarea
              className={`mt-2 min-h-[96px] w-full resize-y rounded border px-3 py-3 text-sm font-normal text-[#26384f] transition outline-none placeholder:text-[#97a4b7] focus:border-[#4c91ff] focus:ring-2 focus:ring-blue-100 ${
                errors.message ? "border-red-500 bg-red-50" : "border-[#dce3ed]"
              }`}
              placeholder="Enter Your Message"
              {...register("message")}
            />
            {errors.message && (
              <span className="mt-1 block text-[10px] font-normal text-red-500">
                {errors.message.message}
              </span>
            )}
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-5 flex h-[49px] w-full items-center justify-center gap-3 rounded bg-[#0b37cb] text-sm font-bold text-white transition hover:bg-[#174881] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              Submit <ArrowRight size={18} />
            </>
          )}
        </button>
      </form>
    </div>
  )
}
