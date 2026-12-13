"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Send } from "lucide-react";
import { Field, inputClass } from "./FormField";
import { churchInfo } from "@/data/site";

const categories = [
  "Healing",
  "Family",
  "Provision",
  "Guidance",
  "Salvation",
  "Thanksgiving",
  "Other",
];

const schema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(6, "Enter a valid phone number"),
  category: z.string().min(1, "Choose a category"),
  request: z.string().min(10, "Please share a little more detail"),
  confidential: z.boolean().optional(),
  permissionToContact: z.boolean().optional(),
});

type FormValues = z.infer<typeof schema>;

/**
 * Prayer requests are delivered over WhatsApp (click-to-chat): submitting
 * opens WhatsApp with the request pre-written to the church's number, and
 * the visitor presses send. Nothing is stored on this site's server.
 */
function buildWhatsAppUrl(data: FormValues) {
  const text = [
    "*Prayer Request — Kingdom Grace Chapel website*",
    "",
    `*Name:* ${data.fullName}`,
    `*Phone:* ${data.phone}`,
    `*Email:* ${data.email}`,
    `*Category:* ${data.category}`,
    `*Confidential:* ${data.confidential ? "Yes — prayer team only" : "No"}`,
    `*OK to contact me:* ${data.permissionToContact ? "Yes" : "No"}`,
    "",
    "*Request:*",
    data.request.trim(),
  ].join("\n");
  return `${churchInfo.contact.whatsappLink}?text=${encodeURIComponent(text)}`;
}

export default function PrayerForm() {
  // The prepared WhatsApp link once the form is valid; null while editing.
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = (data: FormValues) => {
    const url = buildWhatsAppUrl(data);
    setWhatsappUrl(url);
    // Validation is async, so some browsers (notably iOS Safari) treat this
    // as an unsolicited popup and block it. The confirmation panel below
    // always offers the same link as a button, which a tap can't be blocked.
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (whatsappUrl) {
    return (
      <div
        role="status"
        className="rounded-card border border-primary/20 bg-primary/5 p-6"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
          <div className="text-sm text-primary-dark">
            <p className="font-semibold">One last step: press send in WhatsApp.</p>
            <p className="mt-1 text-text-muted">
              Your prayer request has been written out in WhatsApp, addressed
              to our prayer team on {churchInfo.contact.whatsapp}. It is only
              delivered once you press send there. If WhatsApp didn&apos;t
              open, use the button below.
            </p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-control bg-[#25D366] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0b3d1f] hover:brightness-105"
          >
            <Send className="h-4 w-4" aria-hidden /> Open WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              reset();
              setWhatsappUrl(null);
            }}
            className="text-xs font-semibold uppercase tracking-[0.16em] text-primary hover:text-primary-light"
          >
            Start a new request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" htmlFor="pr-name" required error={errors.fullName?.message}>
          <input id="pr-name" className={inputClass(!!errors.fullName)} {...register("fullName")} />
        </Field>
        <Field label="Email" htmlFor="pr-email" required error={errors.email?.message}>
          <input id="pr-email" type="email" className={inputClass(!!errors.email)} {...register("email")} />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone" htmlFor="pr-phone" required error={errors.phone?.message}>
          <input id="pr-phone" type="tel" className={inputClass(!!errors.phone)} {...register("phone")} />
        </Field>
        <Field label="Prayer Category" htmlFor="pr-category" required error={errors.category?.message}>
          <select id="pr-category" className={inputClass(!!errors.category)} {...register("category")}>
            <option value="">Select a category</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Your Prayer Request" htmlFor="pr-request" required error={errors.request?.message}>
        <textarea id="pr-request" rows={5} className={inputClass(!!errors.request)} {...register("request")} />
      </Field>

      <div className="space-y-3">
        <label className="flex items-start gap-3 text-sm text-text-muted">
          <input type="checkbox" className="mt-1 h-4 w-4 rounded border-grey-light text-primary" {...register("confidential")} />
          Keep this request confidential (visible only to our prayer team)
        </label>
        <label className="flex items-start gap-3 text-sm text-text-muted">
          <input type="checkbox" className="mt-1 h-4 w-4 rounded border-grey-light text-primary" {...register("permissionToContact")} />
          I give permission to be contacted about this request
        </label>
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-control bg-primary px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-[background-color,box-shadow,transform] duration-300 ease-out-soft hover:-translate-y-0.5 hover:bg-primary-light hover:shadow-lg active:translate-y-0 active:scale-[0.98] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 disabled:pointer-events-none disabled:opacity-60"
      >
        Send via WhatsApp
        <Send className="h-4 w-4" aria-hidden />
      </button>
    </form>
  );
}
