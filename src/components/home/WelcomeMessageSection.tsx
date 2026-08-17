import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, MapPin, HeartHandshake } from "lucide-react";
import { generalOverseer } from "@/data/leadership";
import { churchInfo } from "@/data/site";

/**
 * Figures are stated exactly rather than with a trailing "+". Both are
 * verified counts, and "39+"/"7+" implied the real number was higher than
 * what the site can actually account for.
 */
const stats = [
  {
    icon: Award,
    value: `${generalOverseer.yearsInMinistry}`,
    label: "Years in Ministry",
  },
  {
    icon: MapPin,
    value: `${churchInfo.branchCountApprox}`,
    label: "Branches in Ghana",
  },
  {
    // Deliberately qualitative: no verified figure exists for people reached,
    // so this states the breadth of the work without inventing a number.
    icon: HeartHandshake,
    value: "Every Week",
    label: "Lives Touched Through Grace",
  },
];

export default function WelcomeMessageSection() {
  return (
    <section className="surface-soft py-20 sm:py-28">
      <div className="container-app grid gap-12 lg:grid-cols-[376px_1fr_220px] lg:items-center">
        {/* The portrait is offset against a gold frame rather than floating
            on the background, which gives it weight and ties it to the
            crest's gilding.

            The frame is drawn 1rem down-and-left of the photo. At `lg`, where
            the portrait is the first column, the wrapper is inset by that same
            1rem so the frame's edge — the leftmost thing the eye sees — lines
            up with the container gutter, matching every other section. Without
            it the frame hangs into the gutter and the section reads as
            mis-padded. Below `lg` the portrait is centred above the text, so
            it keeps `mx-auto` and no inset. */}
        <div className="relative mx-auto w-full max-w-xs lg:ml-4 lg:mr-0 lg:max-w-none">
          <div
            aria-hidden
            className="absolute -bottom-4 -left-4 hidden h-full w-full rounded-card border border-secondary/45 sm:block"
          />
          {/* The source portrait is 4:5. The frame stays close to that ratio
              so the larger render gains size without cropping the subject
              tighter than the photograph allows. */}
          <div className="relative aspect-4/5 w-full overflow-hidden rounded-card bg-primary shadow-lg lg:aspect-3/4">
            <Image
              src={generalOverseer.photo}
              alt={generalOverseer.imageAlt ?? `Portrait of ${generalOverseer.name}`}
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 320px, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>

        <div>
          <p className="eyebrow-rule text-[11px] font-semibold uppercase tracking-[0.3em] text-secondary">
            Welcome Message
          </p>
          <h2 className="mt-3 font-display text-3xl text-primary-dark sm:text-4xl">
            Grace and Peace to You!
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-muted sm:text-base">
            It is my joy to welcome you to {churchInfo.name} — a family
            committed to the Gospel of Grace, changed lives and raising
            transformational ambassadors for Christ.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-muted sm:text-base">
            Explore, connect and be part of what God is doing through this
            ministry.
          </p>

          <p className="font-signature mt-6 text-2xl text-primary-dark">
            {generalOverseer.name}
          </p>
          <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
            {generalOverseer.position}
          </p>

          <Link
            href="/leadership#welcome-message"
            className="mt-5 inline-flex items-center gap-2 rounded-control bg-primary px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-primary-light"
          >
            Read Full Message <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>

        <div className="grid gap-5 rounded-card border border-grey-light bg-white/70 p-6 shadow-sm">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-secondary/40 bg-secondary/10 text-secondary">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="font-display text-lg text-primary">{value}</p>
                <p className="text-xs text-text-muted">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
