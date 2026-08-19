import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Phone, Mail, Navigation, ShieldCheck } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import EmptyState from "@/components/ui/EmptyState";
import ServiceSchedule from "@/components/ui/ServiceSchedule";
import EventCard from "@/components/cards/EventCard";
import { branches } from "@/data/branches";
import { leadership } from "@/data/leadership";
import { events } from "@/data/events";
import {
  getLeaderBySlug,
  getBranchMapQuery,
  getMapEmbedUrl,
  hasExactLocation,
  hasPlaceholderImage,
} from "@/lib/utils";
import { branchSchema } from "@/lib/structuredData";
import Reveal from "@/components/ui/Reveal";

export function generateStaticParams() {
  return branches.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const branch = branches.find((b) => b.slug === slug);
  if (!branch) return { title: "Branch Not Found" };
  return {
    title: branch.displayName,
    description: `${branch.displayName} — ${branch.area}, ${branch.city}, ${branch.region}.`,
  };
}

export default async function BranchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const branch = branches.find((b) => b.slug === slug);
  if (!branch) notFound();

  // A verified photograph rather than one of the generic placeholder graphics.
  const hasRealPhoto = !hasPlaceholderImage(branch);
  // Every branch's gallery currently holds only its own hero image, which the
  // banner already shows — so drop it and let the section disappear rather
  // than printing the same photograph twice under a "Branch Photos" heading.
  const galleryImages = branch.gallery.filter((img) => img !== branch.image);

  const pastor = getLeaderBySlug(branch.pastorSlug);
  // The resident Branch Pastor assigned to this branch, where that is someone
  // other than the leader already named above (at the headquarters, `pastor`
  // is the Founder and General Overseer).
  const residentPastor = leadership.find(
    (l) =>
      l.branchSlug === branch.slug &&
      l.position === "Branch Pastor" &&
      l.slug !== branch.pastorSlug
  );
  // Matched on `branchSlug` rather than the free-text `venue`, so the venue
  // can read naturally for visitors without breaking this association.
  const branchEvents = events
    .filter((e) => e.branchSlug === branch.slug || e.venue === branch.name)
    .slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(branchSchema(branch)) }}
      />
      <PageHero
        eyebrow={branch.isHeadquarters ? "Headquarters" : branch.region}
        title={branch.displayName}
        description={`${branch.area}, ${branch.city}`}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Branches", href: "/branches" },
          { label: branch.displayName },
        ]}
        /* Real photography becomes the banner backdrop. The generic
           `branch-*.svg` placeholders are flat graphics that look wrong
           stretched behind text, so those branches keep the plain gradient
           hero and show the placeholder in the body instead. */
        image={hasRealPhoto ? branch.image : undefined}
      />

      <Reveal as="section" className="py-20 sm:py-28">
        <div className="container-app grid gap-16 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {/* Shown only when the hero isn't already carrying the photo, so
                the same image never appears twice on the page. */}
            {!hasRealPhoto && (
              <>
                <div className="relative aspect-video overflow-hidden rounded-card bg-primary">
                  <Image src={branch.image} alt={`${branch.displayName} building`} fill sizes="(min-width: 1024px) 800px, 100vw" className="object-cover" />
                </div>
                <p className="mt-2 text-xs text-text-muted">
                  Branch photo placeholder — replace once real photography is supplied.
                </p>
              </>
            )}

            <div className={hasRealPhoto ? "space-y-10" : "mt-10 space-y-10"}>
              {branch.isHeadquarters && (
                <div className="flex items-center gap-3 rounded-card border border-secondary/30 bg-secondary/10 px-5 py-4">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-secondary" aria-hidden />
                  <p className="text-sm font-semibold text-primary-dark">
                    Headquarters of Kingdom Grace Chapel
                  </p>
                </div>
              )}

              <div>
                <SectionHeading eyebrow="About This Branch" title="Introduction" />
                <p className="mt-4 text-base leading-relaxed text-text-muted">
                  {branch.description ??
                    `[Placeholder introduction for ${branch.displayName} — replace with verified branch details once supplied.]`}
                </p>
              </div>

              <div>
                <SectionHeading eyebrow="Location" title="Branch Information" />
                <dl className="mt-4 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-card border border-grey-light bg-background-soft p-4">
                    <dt className="text-xs text-text-muted">Area</dt>
                    <dd className="text-sm font-medium text-text-dark">{branch.area}</dd>
                  </div>
                  <div className="rounded-card border border-grey-light bg-background-soft p-4">
                    <dt className="text-xs text-text-muted">City</dt>
                    <dd className="text-sm font-medium text-text-dark">{branch.city}</dd>
                  </div>
                  <div className="rounded-card border border-grey-light bg-background-soft p-4">
                    <dt className="text-xs text-text-muted">Region</dt>
                    <dd className="text-sm font-medium text-text-dark">{branch.region}</dd>
                  </div>
                </dl>
              </div>

              {/* Every branch is led by a branch pastor, so this section
                  always renders. Where the pastor's name has not yet been
                  supplied, the role is still stated and the name is marked
                  as pending rather than the section disappearing. */}
              <div>
                <SectionHeading
                  eyebrow="Leadership"
                  title={branch.isHeadquarters ? "Founder and General Overseer" : "Branch Pastor"}
                />
                {pastor ? (
                  <p className="mt-4 text-base text-text-muted">{pastor.name}</p>
                ) : (
                  <p className="mt-4 text-base text-text-muted">
                    This branch is led by a resident branch pastor. Their name
                    is being confirmed with the church office — please{" "}
                    <Link href="/contact" className="font-medium text-primary underline underline-offset-4">
                      contact us
                    </Link>{" "}
                    in the meantime.
                  </p>
                )}
                {/* At the headquarters the section above names the Founder and
                    General Overseer, so the resident branch pastor is stated
                    separately rather than being displaced by him. */}
                {branch.isHeadquarters && residentPastor && (
                  <p className="mt-4 text-base text-text-muted">
                    <span className="font-medium text-text-dark">Branch Pastor:</span>{" "}
                    {residentPastor.name}
                  </p>
                )}
              </div>

              <div>
                <SectionHeading eyebrow="When to Join Us" title="Service Times" />
                {branch.serviceTimes.length > 0 ? (
                  <ServiceSchedule
                    serviceTimes={branch.serviceTimes}
                    branchName={branch.displayName}
                    showIcons={true}
                    showCurrentDayHighlight={true}
                  />
                ) : (
                  <div className="mt-6">
                    <EmptyState
                      title="Service times to be confirmed"
                      description="This branch's service schedule hasn't been verified yet. Check back soon."
                    />
                  </div>
                )}
              </div>

              <div>
                <SectionHeading eyebrow="Programmes" title="Upcoming Events" />
                {branchEvents.length > 0 ? (
                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    {branchEvents.map((event) => (
                      <EventCard key={event.slug} event={event} />
                    ))}
                  </div>
                ) : (
                  <div className="mt-6">
                    <EmptyState
                      title="No events scheduled at this branch yet"
                      description="Check back soon for upcoming programmes."
                    />
                  </div>
                )}
              </div>

              {galleryImages.length > 0 && (
                <div>
                  <SectionHeading eyebrow="Gallery" title="Branch Photos" />
                  <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {galleryImages.map((img, i) => (
                      <div key={img} className="relative aspect-square overflow-hidden rounded-card bg-primary">
                        <Image src={img} alt={`${branch.displayName} photo ${i + 1}`} fill sizes="(min-width: 640px) 240px, 45vw" className="object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-card border border-grey-light bg-background-soft p-6">
              <h3 className="font-display text-lg text-primary-dark">Contact</h3>
              <div className="mt-4 space-y-3 text-sm text-text-muted">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {branch.address ?? "Street address to be confirmed"}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {branch.phone ?? "Phone to be confirmed"}
                </p>
                <p className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <span className="min-w-0 break-all">
                    {branch.email ?? "Email to be confirmed"}
                  </span>
                </p>
              </div>

              {branch.googleMaps ? (
                <a
                  href={branch.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-control bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-light"
                >
                  <Navigation className="h-4 w-4" aria-hidden /> Get Directions
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="mt-5 inline-flex cursor-not-allowed items-center gap-2 rounded-control bg-grey-light px-5 py-2.5 text-sm font-semibold text-text-muted"
                >
                  <Navigation className="h-4 w-4" aria-hidden /> Map Coming Soon
                </button>
              )}
            </div>

            <div className="overflow-hidden rounded-card border border-grey-light">
              <iframe
                title={`Map of ${branch.displayName}`}
                src={getMapEmbedUrl(
                  getBranchMapQuery(branch),
                  // Exact coordinates or a verified street address both justify
                  // a close zoom; an area-only query does not.
                  hasExactLocation(branch) || branch.address ? 16 : 13
                )}
                className="aspect-square w-full rounded-card"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            {/* The caveat is only true when the map is an area approximation.
                Branches with verified coordinates are pinned exactly, even
                though a postal street address hasn't been supplied. */}
            {!branch.address && !hasExactLocation(branch) && (
              <p className="mt-2 text-xs text-text-muted">
                An exact street address hasn&apos;t been verified for this
                branch yet — map centred on {branch.area}, {branch.city}.
              </p>
            )}
          </aside>
        </div>
      </Reveal>
    </>
  );
}
