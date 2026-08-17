import type { Metadata } from "next";
import { Compass, Users, Sparkles, HeartHandshake, Target, Gem } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { churchInfo } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Vision, Mission & Core Values",
  description: churchInfo.vision,
};

/**
 * ⚠️ PLACEHOLDER — REPLACE BEFORE LAUNCH ⚠️
 *
 * Core values have NOT been supplied by church leadership. The six below are
 * placeholder wording, drawn from themes already present in the church's
 * verified vision and mission statements so the layout can be reviewed.
 * Each is prefixed "[Placeholder]" so it cannot be mistaken for approved copy.
 *
 * TO REPLACE: overwrite with leadership's verified core values, or set this
 * back to `[]` to restore the "being finalised" empty state.
 */
const values: string[] = [
  "[Placeholder] Grace — the unearned favour of God as the foundation of all we teach and do.",
  "[Placeholder] Scripture — sound biblical teaching as the authority for faith and practice.",
  "[Placeholder] Prayer — dependence on God through persistent, expectant prayer.",
  "[Placeholder] Transformation — lives genuinely changed by the ministry of Jesus Christ.",
  "[Placeholder] Family — a welcoming community committed to fellowship and mutual care.",
  "[Placeholder] Service — raising responsible citizens and transformational ambassadors.",
];

const missionIcons = [Users, Sparkles, HeartHandshake, Target];

export default function VisionPage() {
  return (
    <>
      <PageHero
        eyebrow={churchInfo.slogan}
        title="Vision, Mission & Core Values"
        description="What drives everything we do at Kingdom Grace Chapel."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Vision, Mission & Values" },
        ]}
      />

      <Reveal as="section" className="py-20 sm:py-28">
        <div className="container-app">
          <div className="mx-auto max-w-3xl rounded-card border border-grey-light bg-white p-8 text-center sm:p-10">
            <Compass className="mx-auto h-8 w-8 text-primary" aria-hidden />
            <h2 className="mt-4 font-display text-2xl text-primary-dark">
              Our Vision
            </h2>
            <p className="mt-4 font-display text-xl leading-relaxed text-primary-dark sm:text-2xl">
              &ldquo;{churchInfo.vision}&rdquo;
            </p>
          </div>
        </div>

        <div className="container-app mt-16">
          <SectionHeading
            eyebrow="How We Live It Out"
            title="Our Mission"
            align="center"
            className="mx-auto"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {churchInfo.mission.map((point, i) => {
              const Icon = missionIcons[i % missionIcons.length];
              return (
                <div
                  key={point.title}
                  className="rounded-card border border-grey-light bg-background-soft p-6"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-secondary">
                    {`0${i + 1}`}
                  </p>
                  <h3 className="mt-1 font-display text-lg text-primary-dark">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {point.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="container-app mt-16">
          <SectionHeading
            eyebrow="What We Stand On"
            title="Our Core Values"
            align="center"
            className="mx-auto"
          />
          {values.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {values.map((value, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-card border border-grey-light bg-background-soft p-6"
                >
                  <Gem className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden />
                  <p className="text-sm font-medium text-text-dark">{value}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mx-auto mt-10 max-w-xl rounded-card border border-dashed border-grey-light bg-background-soft p-8 text-center">
              <p className="text-sm text-text-muted">
                [Placeholder — our core values are being finalised and will
                appear here once verified by church leadership.]
              </p>
            </div>
          )}
        </div>
      </Reveal>
    </>
  );
}
