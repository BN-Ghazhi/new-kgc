"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import FilterSelect from "@/components/ui/FilterSelect";
import EventCard from "@/components/cards/EventCard";
import EmptyState from "@/components/ui/EmptyState";
import SectionHeading from "@/components/ui/SectionHeading";
import { events, eventCategories } from "@/data/events";
import { formatEventDate } from "@/lib/utils";
import Reveal from "@/components/ui/Reveal";

export default function EventsListingClient() {
  const [category, setCategory] = useState("");

  // eslint-disable-next-line react-hooks/purity -- comparing event dates against "now" is a legitimate use of the current time, not a source of render instability
  const now = useMemo(() => Date.now(), []);
  const upcoming = events.filter((e) => new Date(e.startDate).getTime() >= now);
  const past = events.filter((e) => new Date(e.startDate).getTime() < now);
  const featured = upcoming[0];

  const filteredUpcoming = useMemo(() => {
    const list = featured ? upcoming.filter((e) => e.slug !== featured.slug) : upcoming;
    return category ? list.filter((e) => e.category === category) : list;
  }, [upcoming, category, featured]);

  return (
    <>
      <PageHero
        eyebrow="Mark Your Calendar"
        title="Upcoming Events"
        description="Join us for worship, fellowship and outreach throughout the year."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Events" }]}
      />

      {featured && (
        <section className="py-16">
          <div className="container-app">
            <div className="grid gap-8 overflow-hidden rounded-card bg-primary p-8 text-white sm:p-12 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-secondary-light">
                  Featured Event
                </p>
                <h2 className="mt-2 font-display text-3xl">{featured.title}</h2>
                {/* The featured block previously carried no photograph at all,
                    so the events page showed the convention without an image
                    even once real photography existed. */}
                <div className="relative mt-5 aspect-[3/2] overflow-hidden rounded-card bg-primary-dark">
                  <Image
                    src={featured.image}
                    alt={`${featured.title} photograph`}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-5 text-white/80">{featured.description}</p>
                <a
                  href={`/events/${featured.slug}`}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-primary-dark hover:bg-secondary-light"
                >
                  View Details &amp; Register
                </a>
              </div>
              <div className="rounded-card bg-white/10 p-6 text-sm">
                <p><span className="text-white/60">Date:</span> {formatEventDate(featured)}</p>
                <p className="mt-2"><span className="text-white/60">Time:</span> {featured.time}</p>
                <p className="mt-2"><span className="text-white/60">Venue:</span> {featured.venue}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="pb-10">
        <div className="container-app flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Browse" title="All Upcoming Events" />
          <div className="w-full sm:w-56">
            <FilterSelect
              id="event-category"
              label="All Categories"
              value={category}
              onChange={setCategory}
              options={eventCategories.map((c) => ({ label: c, value: c }))}
            />
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-app">
          {filteredUpcoming.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredUpcoming.map((event, i) => (
                <Reveal key={event.slug} delay={Math.min(i * 110, 550)}>
                  <EventCard event={event} />
                </Reveal>
              ))}
            </div>
          ) : events.length === 0 ? (
            <EmptyState
              title="No events published yet"
              description="Check back soon for upcoming programmes and gatherings."
            />
          ) : (
            <EmptyState
              title="No events match this category"
              description="Try a different category or check back soon."
            />
          )}
        </div>
      </section>

      {past.length > 0 && (
        <section className="bg-background-soft py-20">
          <div className="container-app">
            <SectionHeading eyebrow="Look Back" title="Past Events" />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {past.map((event, i) => (
                <Reveal key={event.slug} delay={Math.min(i * 110, 550)}>
                  <EventCard event={event} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
