"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Send, Loader2 } from "lucide-react";
import { Field, inputClass } from "./FormField";
import WhatsAppHandoff from "./WhatsAppHandoff";
import { submitEventRegistration } from "@/lib/actions";
import { branches } from "@/data/branches";

const schema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(6, "Enter a valid phone number"),
  branch: z.string().min(1, "Select a branch"),
  attendees: z.coerce.number().min(1, "Enter at least 1").max(20, "For groups over 20, please contact us directly"),
  notes: z.string().optional(),
});

type FormInput = z.input<typeof schema>;
type FormOutput = z.output<typeof schema>;

export default function EventRegistrationForm({ eventTitle }: { eventTitle: string }) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  // Set when the site couldn't save the form and it goes to WhatsApp instead.
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(schema),
    defaultValues: { attendees: 1 },
  });

  const onSubmit = async (data: FormOutput) => {
    const result = await submitEventRegistration({ ...data, eventTitle });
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
        <Field label="Full Name" htmlFor="er-name" required error={errors.fullName?.message}>
          <input id="er-name" className={inputClass(!!errors.fullName)} {...register("fullName")} />
        </Field>
        <Field label="Email" htmlFor="er-email" required error={errors.email?.message}>
          <input id="er-email" type="email" className={inputClass(!!errors.email)} {...register("email")} />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone" htmlFor="er-phone" required error={errors.phone?.message}>
          <input id="er-phone" type="tel" className={inputClass(!!errors.phone)} {...register("phone")} />
        </Field>
        <Field label="Branch" htmlFor="er-branch" required error={errors.branch?.message}>
          <select id="er-branch" className={inputClass(!!errors.branch)} {...register("branch")}>
            <option value="">Select a branch</option>
            {branches.map((b) => (
              <option key={b.slug} value={b.slug}>{b.name}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Number of Attendees" htmlFor="er-attendees" required error={errors.attendees?.message}>
        <input id="er-attendees" type="number" min={1} max={20} className={inputClass(!!errors.attendees)} {...register("attendees")} />
      </Field>
      <Field label="Special Notes (optional)" htmlFor="er-notes">
        <textarea id="er-notes" rows={4} className={inputClass()} {...register("notes")} />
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
            {"Registering…"}
          </>
        ) : (
          "Register"
        )}
        {!isSubmitting && <Send className="h-4 w-4" aria-hidden />}
      </button>
    </form>
  );
}
