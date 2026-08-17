import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import LeadershipToggle from "@/components/about/LeadershipToggle";
import { churchInfo } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description: `${churchInfo.name} — ${churchInfo.slogan}. Learn about our story, vision and leadership.`,
};

const links = [
  { href: "/about/vision", label: "Vision, Mission & Values", description: "What drives everything we do." },
  { href: "/leadership", label: "Church Leadership", description: "Meet the shepherds who serve us." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={churchInfo.slogan}
        title={`About ${churchInfo.name}`}
        description="A Christ-centred family in Ghana, growing across the nation and beyond."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <Reveal as="section" className="py-20 sm:py-28">
        <div className="container-app grid gap-16 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionHeading eyebrow="Our Church" title="A Family Rooted in Grace" />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-text-muted">
              <p>
                {churchInfo.name} is a Christ-centred church family based at
                our headquarters in {churchInfo.headquarters.address}, with{" "}
                {churchInfo.branchCountApprox} branches across{" "}
                {churchInfo.country}, each led by a resident branch pastor.
                Under the leadership of{" "}
                {churchInfo.generalOverseer.name}, we are committed to seeing
                lives transformed, faith strengthened, and people equipped to
                fulfil their God-given purpose.
              </p>
            </div>

            <div className="mt-10 rounded-card border border-grey-light bg-background-soft p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wide text-secondary">
                Our Vision
              </p>
              <p className="mt-3 font-display text-lg leading-relaxed text-primary-dark sm:text-xl">
                &ldquo;{churchInfo.vision}&rdquo;
              </p>
              <p className="mt-5 text-sm leading-relaxed text-text-muted">
                We live this out by winning souls, transforming lives through
                the ministry of His Grace, experiencing His presence and the
                power of the Holy Spirit, and making the Grace of Jesus our
                solution.
              </p>
              <Link
                href="/about/vision"
                className="mt-5 inline-flex items-center gap-2 font-semibold text-primary hover:text-secondary"
              >
                Read Our Full Vision &amp; Mission <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>

            <LeadershipToggle />
          </div>

          <aside className="rounded-card border border-grey-light bg-background-soft p-6">
            <h3 className="font-display text-lg text-primary-dark">
              Explore
            </h3>
            <ul className="mt-4 space-y-4">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-start justify-between gap-3 rounded-card p-3 -mx-3 hover:bg-white"
                  >
                    <span>
                      <span className="block font-medium text-primary-dark group-hover:text-primary">
                        {link.label}
                      </span>
                      <span className="mt-0.5 block text-sm text-text-muted">
                        {link.description}
                      </span>
                    </span>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-secondary" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <div className="container-app mt-16 flex flex-col items-center gap-4 rounded-card bg-primary px-6 py-14 text-center text-white sm:px-16">
          <h2 className="font-display text-2xl sm:text-3xl">
            We&apos;d love to have you visit
          </h2>
          <p className="max-w-lg text-white/80">
            Whether you&apos;re exploring faith for the first time or looking
            for a new church home, you are welcome here.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-4">
            <Button href="/new-here">I&apos;m New</Button>
            <Button href="/membership" variant="outline">
              Become a Member
            </Button>
          </div>
        </div>
      </Reveal>
    </>
  );
}
