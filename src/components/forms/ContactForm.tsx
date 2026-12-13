"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Send, Loader2 } from "lucide-react";
import { Field, inputClass } from "./FormField";
import WhatsAppHandoff from "./WhatsAppHandoff";
import { submitContactForm } from "@/lib/actions";

const schema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(6, "Enter a valid phone number"),
  subject: z.string().min(2, "Enter a subject"),
  message: z.string().min(10, "Please share a little more detail"),
});

type FormValues = z.infer<typeof schema>;

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  // Set when the site couldn't save the form and it goes to WhatsApp instead.
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    const result = await submitContactForm(data);
    if (result.whatsappUrl) {
      setWhatsappUrl(result.whatsappUrl);
      // May be blocked as a popup after the await (notably iOS Safari); the
      // handoff panel always offers the same link as a button.
      window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setStatus(result.success ? "success" : "error");
    setMessage(result.message);
    if (result.success) reset();
  };

  if (whatsappUrl) {
    return (
      <WhatsAppHandoff
        url={whatsappUrl}
        onReset={() => {
          reset();
          setWhatsappUrl(null);
        }}
      />
    );
  }

  if (status === "success") {
    return (
      <div role="status" className="animate-scale-in flex items-start gap-3 rounded-card border border-primary/20 bg-primary/5 p-6">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
        <p className="text-sm text-primary-dark">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" htmlFor="cf-name" required error={errors.fullName?.message}>
          <input id="cf-name" className={inputClass(!!errors.fullName)} {...register("fullName")} />
        </Field>
        <Field label="Email" htmlFor="cf-email" required error={errors.email?.message}>
          <input id="cf-email" type="email" className={inputClass(!!errors.email)} {...register("email")} />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone" htmlFor="cf-phone" required error={errors.phone?.message}>
          <input id="cf-phone" type="tel" className={inputClass(!!errors.phone)} {...register("phone")} />
        </Field>
        <Field label="Subject" htmlFor="cf-subject" required error={errors.subject?.message}>
          <input id="cf-subject" className={inputClass(!!errors.subject)} {...register("subject")} />
        </Field>
      </div>
      <Field label="Message" htmlFor="cf-message" required error={errors.message?.message}>
        <textarea id="cf-message" rows={5} className={inputClass(!!errors.message)} {...register("message")} />
      </Field>

      {status === "error" && <p role="alert" className="text-sm text-red-600">{message}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center gap-2 rounded-control bg-primary px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-[background-color,box-shadow,transform] duration-300 ease-out-soft hover:-translate-y-0.5 hover:bg-primary-light hover:shadow-lg active:translate-y-0 active:scale-[0.98] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 disabled:pointer-events-none disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            {"Sending…"}
          </>
        ) : (
          "Send Message"
        )}
        {!isSubmitting && <Send className="h-4 w-4" aria-hidden />}
      </button>
    </form>
  );
}
