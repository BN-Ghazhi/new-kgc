import { HandHeart, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

export default function PrayerCTASection() {
  return (
    /* A brighter magenta band rather than crimson: a full-width field of
       saturated red competed with the brand, but matching the neighbouring
       dark sections made this blur into them. `.surface-accent` sits between
       the two, so the CTA separates the Branches section from the footer. */
    <section className="surface-accent relative overflow-hidden text-white">
      <div className="container-app flex flex-col items-center justify-between gap-6 py-12 text-center sm:flex-row sm:text-left">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-secondary/50 bg-secondary/10 text-secondary">
            <HandHeart className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <h2 className="font-display text-xl leading-tight sm:text-2xl">
              We Would Be Honoured to Pray With You
            </h2>
            {/* Full white, not white/85: this band is lighter than the other
                dark sections, so a dimmed sub-line falls below AA on it. */}
            <p className="mt-1 text-sm text-white">
              Send us your prayer request and our team will stand with you in
              faith.
            </p>
          </div>
        </div>
        <Button
          href="/prayer-request"
          variant="primary"
          icon={<ArrowRight className="h-4 w-4" aria-hidden />}
        >
          Send Prayer Request
        </Button>
      </div>
    </section>
  );
}
