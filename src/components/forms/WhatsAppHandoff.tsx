"use client";

import { CheckCircle2, Send } from "lucide-react";
import { churchInfo } from "@/data/site";

/**
 * Shown when a form is finished on WhatsApp instead of being saved by the
 * site: the visitor still has to press send there for it to be delivered.
 */
export default function WhatsAppHandoff({
  url,
  onReset,
}: {
  url: string;
  onReset: () => void;
}) {
  return (
    <div role="status" className="rounded-card border border-primary/20 bg-primary/5 p-6">
      <div className="flex items-start gap-3">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
        <div className="text-sm text-primary-dark">
          <p className="font-semibold">One last step: press send in WhatsApp.</p>
          <p className="mt-1 text-text-muted">
            Your details have been written out in WhatsApp, addressed to our
            team on {churchInfo.contact.whatsapp}. They are only delivered once
            you press send there. If WhatsApp didn&apos;t open, use the button
            below.
          </p>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-control bg-[#25D366] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0b3d1f] hover:brightness-105"
        >
          <Send className="h-4 w-4" aria-hidden /> Open WhatsApp
        </a>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-semibold uppercase tracking-[0.16em] text-primary hover:text-primary-light"
        >
          Start again
        </button>
      </div>
    </div>
  );
}
