import Link from "next/link";
import { Baby, Users2, HeartHandshake, Shield, Music, Globe2, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { ministryCategoryNames } from "@/data/ministries";

const ministryIcons: Record<string, typeof Baby> = {
  "Children's Ministry": Baby,
  "Youth Ministry": Users2,
  "Women's Ministry": HeartHandshake,
  "Men's Ministry": Shield,
  "Music Ministry": Music,
  "Missions & Evangelism": Globe2,
};

export default function MinistriesSection() {
  return (
    <section className="surface-soft py-20 sm:py-28">
      <div className="container-app">
        <div className="flex flex-col items-center text-center">
          <p className="eyebrow-rule justify-center text-[11px] font-semibold uppercase tracking-[0.3em] text-secondary">
            Our Ministries
          </p>
          <h2 className="mt-4 max-w-lg font-display text-3xl leading-[1.15] text-primary-dark sm:text-4xl">
            Find Your Place in the Family
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-text-muted sm:text-base">
            Whatever your season of life, there is a place here for you to
            belong, grow and serve alongside others.
          </p>
        </div>

        {/*
          Three across rather than six: at six the tiles were too narrow to
          carry the icon and a two-word label comfortably. The ministries
          themselves have no verified descriptions yet (see data/ministries),
          so these stay icon-and-name until that copy is confirmed.
        */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ministryCategoryNames.map((name, i) => {
            const Icon = ministryIcons[name] ?? Users2;
            return (
              <Reveal
                key={name}
                // Staggered so the grid resolves card by card rather than as
                // one block — the sequence is what makes the motion legible.
                delay={i * 90}
              >
              <Link
                href="/ministries"
                className="group relative flex items-center gap-5 overflow-hidden rounded-card border border-grey-light bg-white p-7 shadow-sm transition-[border-color,box-shadow,transform] duration-300 ease-out-soft hover:-translate-y-1 hover:border-secondary/70 hover:shadow-lg"
              >
                {/* Gold wash that sweeps in behind the content on hover. */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-linear-to-br from-secondary/12 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-control bg-primary/8 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <span className="relative min-w-0">
                  <span className="block font-display text-base leading-snug text-primary-dark">
                    {name}
                  </span>
                  <span className="mt-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary">
                    Learn more
                    <ArrowRight
                      className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </span>
              </Link>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Button href="/ministries" variant="secondary" size="sm">
            Explore Ministries <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Button>
        </div>
      </div>
    </section>
  );
}
