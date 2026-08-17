import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import EmptyState from "@/components/ui/EmptyState";
import JoinMinistryForm from "@/components/forms/JoinMinistryForm";
import { ministries } from "@/data/ministries";
import { getLeaderBySlug } from "@/lib/utils";
import Reveal from "@/components/ui/Reveal";

export function generateStaticParams() {
  return ministries.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ministry = ministries.find((m) => m.slug === slug);
  if (!ministry) return { title: "Ministry Not Found" };
  return {
    title: ministry.name,
    description: ministry.shortDescription,
  };
}

export default async function MinistryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ministry = ministries.find((m) => m.slug === slug);
  if (!ministry) notFound();

  const leader = getLeaderBySlug(ministry.leaderSlug);

  return (
    <>
      <PageHero
        eyebrow="Ministry"
        title={ministry.name}
        description={ministry.shortDescription}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Ministries", href: "/ministries" },
          { label: ministry.name },
        ]}
      />

      <Reveal as="section" className="py-20 sm:py-28">
        <div className="container-app grid gap-16 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="relative aspect-video overflow-hidden rounded-card bg-primary">
              <Image
                src={ministry.image}
                alt={`${ministry.name} ministry`}
                fill
                sizes="(min-width: 1024px) 800px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="mt-10 space-y-10">
              <div>
                <SectionHeading eyebrow="Overview" title="What We're About" />
                <p className="mt-4 text-base leading-relaxed text-text-muted">
                  {ministry.overview}
                </p>
              </div>

              <div>
                <SectionHeading eyebrow="Mission" title="Our Mission" />
                <p className="mt-4 text-base leading-relaxed text-text-muted">
                  {ministry.mission}
                </p>
              </div>

              <div>
                <SectionHeading eyebrow="Get Involved" title="Activities" />
                <ul className="mt-4 space-y-2.5">
                  {ministry.activities.map((activity) => (
                    <li key={activity} className="flex items-center gap-2.5 text-sm text-text-muted">
                      <CheckCircle className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <SectionHeading eyebrow="Programmes" title="Upcoming Programmes" />
                {ministry.upcomingProgrammes.length > 0 ? (
                  <ul className="mt-4 space-y-3">
                    {ministry.upcomingProgrammes.map((p) => (
                      <li key={p.title} className="rounded-card border border-grey-light bg-white p-4 text-sm">
                        <span className="font-medium text-primary-dark">{p.title}</span>
                        <span className="ml-2 text-text-muted">{p.date}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-4">
                    <EmptyState
                      title="No programmes scheduled yet"
                      description="Check back soon for new activities from this ministry."
                    />
                  </div>
                )}
              </div>

              {ministry.gallery.length > 0 && (
                <div>
                  <SectionHeading eyebrow="Gallery" title="Ministry in Action" />
                  <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {ministry.gallery.map((img, i) => (
                      <div key={i} className="relative aspect-square overflow-hidden rounded-card bg-primary">
                        <Image src={img} alt={`${ministry.name} gallery image ${i + 1}`} fill sizes="(min-width: 640px) 240px, 45vw" className="object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <aside className="space-y-8">
            <div className="rounded-card border border-grey-light bg-background-soft p-6">
              <h3 className="font-display text-lg text-primary-dark">Meeting Info</h3>
              <p className="mt-2 text-sm text-text-muted">{ministry.meetingInfo}</p>
              {leader && (
                <>
                  <h3 className="mt-6 font-display text-lg text-primary-dark">Ministry Leader</h3>
                  <p className="mt-2 text-sm text-text-muted">{leader.name}</p>
                </>
              )}
            </div>

            <div className="rounded-card border border-grey-light bg-white p-6">
              <h3 className="font-display text-lg text-primary-dark">
                Join {ministry.name}
              </h3>
              <p className="mt-2 text-sm text-text-muted">
                Interested in serving or getting involved? Send us your details.
              </p>
              <div className="mt-6">
                <JoinMinistryForm ministryName={ministry.name} />
              </div>
            </div>
          </aside>
        </div>
      </Reveal>
    </>
  );
}
