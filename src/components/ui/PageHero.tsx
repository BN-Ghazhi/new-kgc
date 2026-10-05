import Image from "next/image";
import Breadcrumb from "@/components/ui/Breadcrumb";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumb: { label: string; href?: string }[];
  /**
   * Optional background photograph. When supplied the hero renders the image
   * full-bleed behind the copy, under a gradient scrim that keeps the text
   * legible. Omit it and the hero keeps its plain `.surface-deep` gradient —
   * every page that doesn't pass an image is unaffected.
   */
  image?: string;
  /**
   * Backdrop when there is no photograph. `blaze` is the dramatic
   * wine-to-orange field reserved for giving.
   */
  surface?: "deep" | "blaze";
}

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  image,
  surface = "deep",
}: PageHeroProps) {
  return (
    <section
      className={[
        "relative overflow-hidden py-16 text-white sm:py-20",
        // The brand gradient is the backdrop only when there is no photograph;
        // with one it would sit on top of the image and mute it.
        image ? "bg-primary-dark" : surface === "blaze" ? "surface-blaze" : "surface-deep",
        // A touch more height with a photo, so the image reads as a banner
        // rather than a thin strip behind the text.
        image ? "sm:py-28" : "",
      ].join(" ")}
    >
      {image ? (
        <div aria-hidden className="absolute inset-0">
          {/* Decorative: the <h1> below already names the branch, so an alt
              here would just repeat it to screen readers. */}
          <Image
            src={image}
            alt=""
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
          {/*
            Two-part scrim, matching the homepage hero's treatment:
            · a wine → crimson → clear wash so the copy sits on deep wine while
              the right of the frame stays open and the photo remains visible;
            · a lighter bottom-up pass that anchors the text block and blends
              the banner into the section below it.
            An orange glow screened over the top warms the photo's bright
            areas, so it reads as part of the palette.
          */}
          <div className="absolute inset-0 bg-linear-to-r from-primary-dark/95 via-primary/70 via-45% to-primary-mid/10" />
          <div className="absolute inset-0 bg-linear-to-t from-primary-dark/85 via-transparent to-primary-dark/40" />
          <div className="photo-glow absolute inset-0" />
        </div>
      ) : (
        /* Soft orange bloom in the upper right — gives each page header a
           graphic identity without needing a photograph on every route. */
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-accent-light/20 blur-3xl"
        />
      )}
      <div className="container-app relative">
        <div className="animate-fade-in [&_a]:text-white/60 [&_a:hover]:text-white [&_span]:text-white">
          <Breadcrumb items={breadcrumb} />
        </div>
        <div className="mt-8 max-w-2xl border-l-2 border-secondary pl-6">
          {eyebrow && (
            <p className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.3em] text-secondary [animation-delay:120ms]">
              {eyebrow}
            </p>
          )}
          <h1 className="animate-fade-up mt-3 font-display text-4xl leading-[1.1] [animation-delay:260ms] sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="animate-fade-up mt-4 max-w-xl text-base text-white/75 [animation-delay:400ms] sm:text-lg">
              {description}
            </p>
          )}
        </div>
      </div>
      {/* Hairline gold rule caps the banner when it carries a photograph, so
          it reads as a deliberate masthead rather than a cropped image. */}
      {image && <div aria-hidden className="rule-gold absolute inset-x-0 bottom-0 h-px" />}
    </section>
  );
}
