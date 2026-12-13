"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Send, Loader2 } from "lucide-react";
import { Field, inputClass } from "./FormField";
import WhatsAppHandoff from "./WhatsAppHandoff";
import { submitNewMemberForm } from "@/lib/actions";
import { branches } from "@/data/branches";
import { ministries } from "@/data/ministries";

const schema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  dateOfBirth: z.string().min(1, "Enter your date of birth"),
  gender: z.string().min(1, "Select a gender"),
  phone: z.string().min(6, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email address"),
  address: z.string().min(5, "Enter your address"),
  preferredBranch: z.string().min(1, "Select a branch"),
  membershipStatus: z.string().min(1, "Select a status"),
  ministryInterests: z.array(z.string()).optional(),
  prayerNeeds: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function NewMemberForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  // Set when the site couldn't save the form and it goes to WhatsApp instead.
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { ministryInterests: [] },
  });

  const onSubmit = async (data: FormValues) => {
    const result = await submitNewMemberForm(data);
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
        <Field label="Full Name" htmlFor="nm-name" required error={errors.fullName?.message}>
          <input id="nm-name" className={inputClass(!!errors.fullName)} {...register("fullName")} />
        </Field>
        <Field label="Date of Birth" htmlFor="nm-dob" required error={errors.dateOfBirth?.message}>
          <input id="nm-dob" type="date" className={inputClass(!!errors.dateOfBirth)} {...register("dateOfBirth")} />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Gender" htmlFor="nm-gender" required error={errors.gender?.message}>
          <select id="nm-gender" className={inputClass(!!errors.gender)} {...register("gender")}>
            <option value="">Select</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>
        </Field>
        <Field label="Phone" htmlFor="nm-phone" required error={errors.phone?.message}>
          <input id="nm-phone" type="tel" className={inputClass(!!errors.phone)} {...register("phone")} />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" htmlFor="nm-email" required error={errors.email?.message}>
          <input id="nm-email" type="email" className={inputClass(!!errors.email)} {...register("email")} />
        </Field>
        <Field label="Address" htmlFor="nm-address" required error={errors.address?.message}>
          <input id="nm-address" className={inputClass(!!errors.address)} {...register("address")} />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Preferred Branch" htmlFor="nm-branch" required error={errors.preferredBranch?.message}>
          <select id="nm-branch" className={inputClass(!!errors.preferredBranch)} {...register("preferredBranch")}>
            <option value="">Select a branch</option>
            {branches.map((b) => (
              <option key={b.slug} value={b.slug}>{b.name}</option>
            ))}
          </select>
        </Field>
        <Field label="Membership Status" htmlFor="nm-status" required error={errors.membershipStatus?.message}>
          <select id="nm-status" className={inputClass(!!errors.membershipStatus)} {...register("membershipStatus")}>
            <option value="">Select</option>
            <option value="new">New Believer</option>
            <option value="returning">Returning to Faith</option>
            <option value="transferring">Transferring Membership</option>
            <option value="visitor">Regular Visitor</option>
          </select>
        </Field>
      </div>

      <Field label="Ministry Interests" htmlFor="nm-ministries">
        <Controller
          control={control}
          name="ministryInterests"
          render={({ field }) => (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {ministries.map((m) => (
                <label key={m.slug} className="flex items-center gap-2 text-sm text-text-muted">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-grey-light text-primary"
                    checked={field.value?.includes(m.slug)}
                    onChange={(e) => {
                      const set = new Set(field.value ?? []);
                      if (e.target.checked) set.add(m.slug);
                      else set.delete(m.slug);
                      field.onChange(Array.from(set));
                    }}
                  />
                  {m.name}
                </label>
              ))}
            </div>
          )}
        />
      </Field>

      <Field label="Prayer Needs (optional)" htmlFor="nm-prayer">
        <textarea id="nm-prayer" rows={4} className={inputClass()} {...register("prayerNeeds")} />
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
            {"Submitting…"}
          </>
        ) : (
          "Submit"
        )}
        {!isSubmitting && <Send className="h-4 w-4" aria-hidden />}
      </button>
    </form>
  );
}
