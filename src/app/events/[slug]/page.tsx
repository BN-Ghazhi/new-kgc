import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Calendar, Clock, MapPin, User } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import EventRegistrationForm from "@/components/forms/EventRegistrationForm";
import { events } from "@/data/events";
import { formatEventDate } from "@/lib/utils";
import { eventSchema } from "@/lib/structuredData";
import Reveal from "@/components/ui/Reveal";

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (!event) return { title: "Event Not Found" };
  return { title: event.title, description: event.description };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (!event) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema(event)) }}
      />
      <PageHero
        eyebrow={event.category}
        title={event.title}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Events", href: "/events" },
          { label: event.title },
        ]}
      />

      <Reveal as="section" className="py-20 sm:py-28">
        <div className="container-app grid gap-16 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="relative aspect-video overflow-hidden rounded-card bg-primary">
              <Image src={event.image} alt={`${event.title} event image`} fill sizes="(min-width: 1024px) 800px, 100vw" className="object-cover" />
            </div>

            <div className="mt-10">
              <SectionHeading eyebrow="About This Event" title="Event Details" />
              <p className="mt-4 text-base leading-relaxed text-text-muted">
                {event.description}
              </p>
            </div>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-card border border-grey-light bg-background-soft p-4">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <div>
                  <dt className="text-xs text-text-muted">Date</dt>
                  <dd className="text-sm font-medium text-text-dark">
                    {formatEventDate(event)}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-card border border-grey-light bg-background-soft p-4">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <div>
                  <dt className="text-xs text-text-muted">Time</dt>
                  <dd className="text-sm font-medium text-text-dark">{event.time}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-card border border-grey-light bg-background-soft p-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <div>
                  <dt className="text-xs text-text-muted">Venue</dt>
                  <dd className="text-sm font-medium text-text-dark">{event.venue}</dd>
                </div>
              </div>
              {event.contactPerson && (
                <div className="flex items-start gap-3 rounded-card border border-grey-light bg-background-soft p-4">
                  <User className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <div>
                    <dt className="text-xs text-text-muted">Contact</dt>
                    <dd className="text-sm font-medium text-text-dark">{event.contactPerson}</dd>
                  </div>
                </div>
              )}
            </dl>

            {event.gallery && event.gallery.length > 0 && (
              <div className="mt-12">
                <SectionHeading eyebrow="Gallery" title="Photographs" />
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {event.gallery.map((img, i) => (
                    <div
                      key={img}
                      className="relative aspect-[3/2] overflow-hidden rounded-card bg-primary"
                    >
                      <Image
                        src={img}
                        alt={`${event.title} photograph ${i + 2}`}
                        fill
                        sizes="(min-width: 640px) 45vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="rounded-card border border-grey-light bg-white p-6">
            <h3 className="font-display text-lg text-primary-dark">Register</h3>
            <p className="mt-2 text-sm text-text-muted">
              Reserve your spot for {event.title}.
            </p>
            <div className="mt-6">
              <EventRegistrationForm eventTitle={event.title} />
            </div>
          </aside>
        </div>
      </Reveal>
    </>
  );
}
