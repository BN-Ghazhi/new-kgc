import type { Metadata } from "next";
import { Radio } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/cards/ServiceCard";
import Button from "@/components/ui/Button";
import SermonArchiveLinks from "@/components/cards/SermonArchiveLinks";
import { churchInfo } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Watch Live",
  description: `Watch Kingdom Grace Chapel services live online.`,
};

export default function WatchLivePage() {
  return (
    <>
      <PageHero
        eyebrow="Join Us Online"
        title="Watch Kingdom Grace Chapel Online"
        description="Join our services online and revisit previous broadcasts through our official YouTube and Facebook platforms."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Watch Live" }]}
      />

      <Reveal as="section" className="py-16">
        <div className="container-app">
          <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-card bg-primary-dark text-white">
            <p className="flex items-center justify-center gap-2 px-6 text-center text-white/70">
              <Radio className="h-5 w-5 shrink-0" aria-hidden />
              Livestream embed placeholder — connect a live video integration here. In the meantime, revisit previous broadcasts on YouTube and Facebook below.
            </p>
          </div>

          <div className="mt-6">
            <SermonArchiveLinks variant="secondary" />
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="bg-background-soft py-20">
        <div className="container-app">
          <SectionHeading eyebrow="Don't Miss It" title="Service Schedule" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {churchInfo.serviceTimes.map((service, i) => (
              <Reveal key={service.id} delay={Math.min(i * 110, 550)}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="py-20">
        <div className="container-app">
          <SectionHeading eyebrow="Catch Up" title="Previous Broadcasts" />
          <p className="mt-4 max-w-xl text-text-muted">
            Our full archive of previous broadcasts and worship services is
            currently available on YouTube and Facebook — individual
            recordings will also be added to this website soon.
          </p>
        </div>
      </Reveal>

      <Reveal as="section" className="pb-24">
        <div className="container-app flex flex-col items-center gap-4 rounded-card bg-primary px-6 py-14 text-center text-white sm:px-16">
          <h2 className="font-display text-2xl sm:text-3xl">
            Need Prayer While You Watch?
          </h2>
          <p className="max-w-lg text-white/80">
            Our prayer team is here for you — whether you&apos;re joining us
            in person or online.
          </p>
          <Button href="/prayer-request">Submit a Prayer Request</Button>
        </div>
      </Reveal>
    </>
  );
}
