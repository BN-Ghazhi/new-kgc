"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Send, Loader2 } from "lucide-react";
import { Field, inputClass } from "./FormField";
import WhatsAppHandoff from "./WhatsAppHandoff";
import { submitTestimony } from "@/lib/actions";

const schema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(6, "Enter a valid phone number"),
  testimony: z.string().min(20, "Please share a little more detail"),
  permissionToPublish: z.boolean().refine((v) => v === true, "Permission to publish is required"),
  anonymous: z.boolean().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function TestimonyForm() {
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
    const result = await submitTestimony(data);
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
        <Field label="Full Name" htmlFor="ts-name" required error={errors.fullName?.message}>
          <input id="ts-name" className={inputClass(!!errors.fullName)} {...register("fullName")} />
        </Field>
        <Field label="Email" htmlFor="ts-email" required error={errors.email?.message}>
          <input id="ts-email" type="email" className={inputClass(!!errors.email)} {...register("email")} />
        </Field>
      </div>
      <Field label="Phone" htmlFor="ts-phone" required error={errors.phone?.message}>
        <input id="ts-phone" type="tel" className={inputClass(!!errors.phone)} {...register("phone")} />
      </Field>
      <Field label="Your Testimony" htmlFor="ts-testimony" required error={errors.testimony?.message}>
        <textarea id="ts-testimony" rows={6} className={inputClass(!!errors.testimony)} {...register("testimony")} />
      </Field>

      <div className="space-y-3">
        <label className="flex items-start gap-3 text-sm text-text-muted">
          <input type="checkbox" className="mt-1 h-4 w-4 rounded border-grey-light text-primary" {...register("anonymous")} />
          Publish this testimony anonymously
        </label>
        <label className="flex items-start gap-3 text-sm text-text-muted">
          <input type="checkbox" className="mt-1 h-4 w-4 rounded border-grey-light text-primary" {...register("permissionToPublish")} />
          I give permission for this testimony to be published on the church website *
        </label>
        {errors.permissionToPublish && (
          <p role="alert" className="text-xs text-red-600">{errors.permissionToPublish.message}</p>
        )}
      </div>

      {status === "error" && <p role="alert" className="text-sm text-red-600">{message}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center gap-2 rounded-control bg-primary px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-[background-color,box-shadow,transform] duration-300 ease-out-soft hover:-translate-y-0.5 hover:bg-primary-light hover:shadow-lg active:translate-y-0 active:scale-[0.98] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 disabled:pointer-events-none disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            {"Submitting…"}
          </>
        ) : (
          "Share Your Testimony"
        )}
        {!isSubmitting && <Send className="h-4 w-4" aria-hidden />}
      </button>
    </form>
  );
}
