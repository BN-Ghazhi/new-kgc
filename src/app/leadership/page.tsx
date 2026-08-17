import type { Metadata } from "next";
import Image from "next/image";
import { Award, Crown, Flame, Globe2, HeartHandshake, Users2, BookMarked, Quote } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import LeaderCard from "@/components/cards/LeaderCard";
import EmptyState from "@/components/ui/EmptyState";
import { FacebookIcon } from "@/components/ui/SocialIcons";
import { leadership, generalOverseer } from "@/data/leadership";
import { churchInfo } from "@/data/site";
import { personSchema } from "@/lib/structuredData";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: generalOverseer.name,
  description: `Meet ${generalOverseer.name}, ${generalOverseer.position} of ${churchInfo.name}, an apostolic leader, international speaker, life coach and counsellor with ${generalOverseer.yearsInMinistry} years of ministry experience.`,
};

const facts = [
  { icon: Flame, label: `${generalOverseer.yearsInMinistry} Years in Ministry` },
  { icon: Crown, label: "Founder of Kingdom Grace Chapel" },
  { icon: Award, label: "Apostolic and Prophetic Ministry" },
  { icon: Globe2, label: "International Speaker" },
  { icon: HeartHandshake, label: "Life Coach and Counsellor" },
  { icon: Users2, label: "President, Accra–Ga South Pastors Network" },
];

export default function LeadershipPage() {
  const rest = leadership.filter((l) => l.slug !== generalOverseer.slug);
  const facebook = generalOverseer.social?.find((s) => s.platform === "facebook");
  const bioParagraphs = generalOverseer.bio.split("\n\n");
  const welcomeParagraphs = churchInfo.generalOverseer.introMessage.split("\n\n");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema(generalOverseer)) }}
      />
      <PageHero
        eyebrow="Shepherds of the Flock"
        title="Church Leadership"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Leadership" }]}
      />

      {/* Featured: Founder and General Overseer */}
      <Reveal as="section" className="py-20 sm:py-24">
        <div className="container-app grid gap-12 lg:grid-cols-5 lg:items-start">
          <div className="lg:col-span-2">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-card bg-primary shadow-xl">
              <Image
                src={generalOverseer.photo}
                alt={generalOverseer.imageAlt ?? `Portrait of ${generalOverseer.name}`}
                fill
                sizes="(min-width: 1024px) 384px, 100vw"
                className="object-cover object-top"
                priority
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
              {generalOverseer.title} · {generalOverseer.position}
            </p>
            <h1 className="mt-3 font-display text-3xl text-primary-dark sm:text-4xl">
              {generalOverseer.name}
            </h1>
            {generalOverseer.shortBio && (
              <p className="mt-5 text-base leading-relaxed text-text-muted">
                {generalOverseer.shortBio}
              </p>
            )}

            {facebook && (
              <a
                href={facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={facebook.label}
                className="mt-6 inline-flex items-center gap-2 rounded-control bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-light"
              >
                <FacebookIcon className="h-4 w-4" aria-hidden /> Follow on Facebook
              </a>
            )}

            {/* Ministry facts */}
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {facts.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-card border border-grey-light bg-background-soft px-4 py-3"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="text-sm font-medium text-text-dark">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Welcome message */}
        <div id="welcome-message" className="container-app mt-16 max-w-3xl scroll-mt-24">
          <SectionHeading eyebrow="A Word to You" title="General Overseer's Welcome Message" />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-text-muted">
            {welcomeParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <p className="mt-6 text-sm font-semibold text-primary-dark">
            {generalOverseer.name}
            <br />
            <span className="font-normal text-text-muted">
              {generalOverseer.title} · {generalOverseer.position}, {churchInfo.name}
            </span>
          </p>
        </div>

        {/* Full biography */}
        <div className="container-app mt-16 max-w-3xl">
          <SectionHeading eyebrow="His Story" title="Full Biography" />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-text-muted">
            {bioParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        {/* Favourite scripture + family */}
        <div className="container-app mt-14 grid gap-6 max-w-3xl sm:grid-cols-2">
          {generalOverseer.favouriteScripture && (
            <div className="rounded-card border border-grey-light bg-white p-6">
              <BookMarked className="h-6 w-6 text-primary" aria-hidden />
              <h3 className="mt-3 font-display text-lg text-primary-dark">
                Favourite Scripture
              </h3>
              <p className="mt-2 flex items-start gap-2 text-sm text-text-muted">
                <Quote className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden />
                {generalOverseer.favouriteScripture}
              </p>
            </div>
          )}
          {(generalOverseer.spouse || generalOverseer.numberOfChildren) && (
            <div className="rounded-card border border-grey-light bg-white p-6">
              <HeartHandshake className="h-6 w-6 text-primary" aria-hidden />
              <h3 className="mt-3 font-display text-lg text-primary-dark">
                Family
              </h3>
              <div className="mt-2 space-y-1 text-sm text-text-muted">
                {generalOverseer.spouse && <p>Wife: {generalOverseer.spouse}</p>}
                {generalOverseer.numberOfChildren !== undefined && (
                  <p>
                    Children: {generalOverseer.numberOfChildren}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Slogan */}
        <div className="container-app mt-14 max-w-3xl">
          <div className="mb-6 h-0.5 w-16 bg-secondary" />
          <p className="font-display text-xl italic text-primary-dark">
            &ldquo;{churchInfo.slogan}&rdquo;
          </p>
        </div>
      </Reveal>

      <Reveal as="section" className="bg-background-soft py-20 sm:py-24">
        <div className="container-app">
          <SectionHeading
            eyebrow="Our Team"
            title="Pastors & Leaders"
            align="center"
            className="mx-auto"
          />
          {rest.length > 0 ? (
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((leader, i) => (
                <Reveal key={leader.slug} delay={Math.min(i * 110, 550)}>
                  <LeaderCard leader={leader} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-12">
              <EmptyState
                title="More of our team, coming soon"
                description="The rest of our pastors and leaders will appear here once verified profiles are supplied."
              />
            </div>
          )}
        </div>
      </Reveal>
    </>
  );
}
