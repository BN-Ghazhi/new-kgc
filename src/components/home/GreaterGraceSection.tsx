import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { churchInfo } from "@/data/site";

export default function GreaterGraceSection() {
  const {
    eyebrow,
    title,
    monthLabel,
    venueLabel,
    paragraphs,
    highlight,
    image,
    imageAlt,
  } = churchInfo.greaterGrace;

  return (
    /**
     * The image bleeds to the section's edges rather than sitting inside the
     * container, so `py` lives on the text column instead of the <section>.
     * `lg:items-stretch` + `self-stretch` then let the image span the section's
     * full height, top to bottom.
     */
    <section className="relative overflow-hidden surface-deep text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-secondary/10 blur-3xl"
      />

      <div className="relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch lg:gap-0">
        {/*
          Aligns the copy with `.container-app` (max-width 80rem, centred) while
          the image bleeds past it. `container-app` itself cannot be used here:
          inside a grid column its `margin: auto` would centre it in the column
          rather than align it to the page gutter.
          The left inset is the container's own left offset PLUS its 2rem
          gutter — `max(0, (100vw - 80rem) / 2) + 2rem` — so the copy starts on
          exactly the same vertical line as every other section's content.
        */}
        <div className="py-20 pl-5 pr-5 sm:pl-8 sm:pr-8 lg:py-28 lg:pl-[calc(max(0px,(100vw-80rem)/2)+2rem)] lg:pr-14">
          <p className="eyebrow-rule text-[11px] font-semibold uppercase tracking-[0.3em] text-secondary">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
            {title}
          </h2>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/80">
            <span className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
              <span className="font-semibold text-white">{monthLabel}</span>
            </span>
            {/* The venue IS confirmed — the convention is always held at the
                Weija headquarters. Only the exact dates within October remain
                unannounced, which `monthLabel` above already conveys. */}
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
              <span>{venueLabel}</span>
            </span>
          </div>

          

          <div className="mt-6 space-y-4">
            {paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="max-w-xl text-sm leading-relaxed text-white/80 sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <p className="mt-7 max-w-xl rounded-card border-l-2 border-secondary bg-white/5 px-6 py-5 font-display text-base leading-relaxed text-secondary-light shadow-lg backdrop-blur-sm sm:text-lg">
            {highlight}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 rounded-control bg-secondary px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-dark shadow-sm transition-[background-color,box-shadow,transform] duration-300 ease-out-soft hover:bg-secondary-light hover:shadow-glow-secondary active:translate-y-0 active:scale-[0.97] motion-reduce:active:scale-100 sm:text-sm"
            >
              See Upcoming Events <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-control border border-white/60 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-[background-color,border-color,transform] duration-300 ease-out-soft hover:border-white hover:bg-white hover:text-primary-dark active:translate-y-0 active:scale-[0.97] motion-reduce:active:scale-100 sm:text-sm"
            >
              Ask About Greater Grace
            </Link>
          </div>
        </div>

        {/* Full-bleed image: touches the top, bottom and right edges of the
            section at desktop. On mobile it sits below with a fixed height. */}
        <div className="relative h-72 sm:h-96 lg:h-auto lg:self-stretch">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="object-cover"
          />
          {/* Softens the seam where the photo meets the navy background. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-linear-to-r from-primary via-primary/25 to-transparent lg:from-primary lg:via-primary/10"
          />
        </div>
      </div>
    </section>
  );
}
