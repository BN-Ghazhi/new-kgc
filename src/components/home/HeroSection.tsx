import Image from "next/image";
import { MapPin, PlayCircle, Clock } from "lucide-react";
import Button from "@/components/ui/Button";
import { churchInfo } from "@/data/site";
import { branches } from "@/data/branches";

export default function HeroSection() {
  const sundayService = churchInfo.serviceTimes.find(
    (s) => s.day.toLowerCase() === "sunday"
  );
  const headquarters = branches.find((b) => b.isHeadquarters);

  return (
    <section className="relative overflow-hidden bg-primary-dark pb-16 pt-24 text-white sm:pb-20 sm:pt-32">
      <div className="absolute inset-0">
        <Image
          src="/images/hero/hero-1.jpg"
          alt="Worship gathering at Kingdom Grace Chapel"
          fill
          sizes="100vw"
          priority
          className="motion-safe:animate-[scale-in_2s_var(--ease-out-quart)_both] object-cover"
        />
        {/* Three-part treatment. A wine → crimson → clear wash keeps the copy
            legible while the right of the frame stays bright; a light
            vertical pass anchors the text; and an orange glow, screened over
            the photograph, warms its brightest areas. Kept light so the
            photograph, not the gradient, carries the hero. */}
        <div className="absolute inset-0 bg-linear-to-r from-primary-dark/80 via-primary/40 via-40% to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-primary-dark/60 via-transparent to-primary-dark/20" />
        {/* On narrow screens the copy spans the full width, so the sideways
            wash fades out behind it; a light even tint keeps it legible. */}
        <div className="absolute inset-0 bg-primary-dark/35 lg:hidden" />
        <div aria-hidden className="photo-glow absolute inset-0 opacity-60" />
      </div>

      <div className="container-app relative z-10">
        <div className="max-w-2xl">
          <p className="eyebrow-rule animate-fade-up text-[11px] font-semibold uppercase tracking-[0.3em] text-secondary">
            Welcome to {churchInfo.name}
          </p>
          <h1 className="animate-fade-up mt-6 max-w-xl font-display text-4xl leading-[1.08] [animation-delay:150ms] sm:text-5xl lg:text-6xl">
            {churchInfo.tagline}
          </h1>
          <p className="animate-fade-up mt-6 max-w-md border-l-2 border-secondary/70 pl-5 text-sm leading-relaxed text-white/80 [animation-delay:300ms] sm:text-base">
            A Christ-centred family where lives are transformed, faith is
            strengthened and people are equipped to fulfil their God-given
            purpose.
          </p>

          <div className="animate-fade-up mt-8 flex flex-wrap gap-4 [animation-delay:450ms]">
            <Button href="/new-here" icon={<MapPin className="h-4 w-4" aria-hidden />}>
              Plan Your Visit
            </Button>
            <Button
              href="/watch-live"
              variant="outline"
              icon={<PlayCircle className="h-4 w-4" aria-hidden />}
            >
              Watch Online
            </Button>
          </div>

          <div className="animate-fade-up mt-12 flex flex-wrap items-start gap-x-10 gap-y-5 border-t border-white/20 pt-7 text-sm text-white/80 [animation-delay:600ms]">
            {/* The years-of-faithfulness figure now reads as the first item
                in this strip rather than as a separate floating card. */}
            {/* The divider is suppressed until sm: — once the strip wraps to a
                single column on narrow screens a right-hand rule reads as a
                stray mark rather than a separator. */}
            <span className="flex items-baseline gap-2.5 sm:border-r sm:border-white/15 sm:pr-10">
              <span className="font-display text-3xl leading-none text-secondary">
                {churchInfo.yearsSinceFounding}+
              </span>
              <span className="max-w-28 text-[10px] uppercase leading-snug tracking-[0.18em] text-white/70">
                Years of God&apos;s Faithfulness
              </span>
            </span>
            {sundayService && (
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
                <span>
                  <span className="block font-semibold text-white">
                    Sundays
                  </span>
                  {sundayService.displayTime ?? sundayService.time}
                </span>
              </span>
            )}
            {headquarters &&
              (headquarters.googleMaps ? (
                <a
                  href={headquarters.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${headquarters.displayName} location in Google Maps (opens in a new tab)`}
                  className="group flex items-start gap-2 rounded-control transition-colors hover:text-secondary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
                >
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-secondary transition-transform group-hover:scale-110"
                    aria-hidden
                  />
                  <span className="min-w-0">
                    <span className="block font-semibold text-white underline decoration-secondary/50 decoration-1 underline-offset-4 transition-colors group-hover:decoration-secondary">
                      {headquarters.displayName}
                    </span>
                    {headquarters.address}
                  </span>
                </a>
              ) : (
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
                  <span>
                    <span className="block font-semibold text-white">
                      {headquarters.displayName}
                    </span>
                    {headquarters.address}
                  </span>
                </span>
              ))}
          </div>
        </div>
      </div>

    </section>
  );
}
