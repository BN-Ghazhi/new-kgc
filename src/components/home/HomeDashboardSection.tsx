import Image from "next/image";
import Link from "next/link";
import { PlayCircle, MapPin, Clock, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import SermonArchiveLinks from "@/components/cards/SermonArchiveLinks";
import { churchInfo } from "@/data/site";
import { sermons } from "@/data/sermons";
import { events } from "@/data/events";
import { formatDate, sortServiceTimes } from "@/lib/utils";

export default function HomeDashboardSection() {
  const latestSermon = sermons.find((s) => s.featured) ?? sermons[0];
  // eslint-disable-next-line react-hooks/purity -- comparing event dates against "now" is a legitimate use of the current time, not a source of render instability
  const now = Date.now();
  const upcomingEvent = events
    .filter((e) => new Date(e.startDate).getTime() >= now)
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())[0];
  const serviceTimes = sortServiceTimes(churchInfo.serviceTimes);

  return (
    <section className="surface-soft py-20 sm:py-28">
      <div className="container-app">
        <div className="max-w-xl">
          <p className="eyebrow-rule text-[11px] font-semibold uppercase tracking-[0.3em] text-secondary">
            This Week at Kingdom Grace
          </p>
          <h2 className="mt-4 font-display text-3xl leading-[1.15] text-primary-dark sm:text-4xl">
            Join Us in Worship
          </h2>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-3">
        {/* Service Times */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-text-muted">
            Service Times (Weija HQ)
          </p>
          <div className="mt-6 space-y-3">
            {serviceTimes.map((service) => (
              <div
                key={service.id}
                className="flex items-center gap-3 rounded-control border border-grey-light bg-white p-3 transition-colors hover:border-secondary"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-primary text-[10px] font-bold uppercase tracking-wide text-white">
                  {service.day.slice(0, 3)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-primary-dark">
                    {service.name}
                  </p>
                  <p className="text-xs text-text-muted">
                    {service.displayTime ?? service.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <Button href="/branches" variant="secondary" size="sm" className="mt-6">
            View All Branches <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Button>
        </div>

        {/* Latest Sermon */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-text-muted">
            Latest Sermon
          </p>
          {latestSermon ? (
            <div className="mt-6 overflow-hidden rounded-card border border-grey-light bg-white">
              <Link href={`/sermons/${latestSermon.slug}`} className="relative block aspect-video overflow-hidden bg-primary">
                <Image
                  src={latestSermon.thumbnail}
                  alt={`${latestSermon.title} sermon thumbnail`}
                  fill
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="object-cover"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-primary-dark/20">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-primary">
                    <PlayCircle className="h-6 w-6" aria-hidden />
                  </span>
                </span>
              </Link>
              <div className="p-4">
                <h3 className="font-display text-base uppercase leading-snug text-primary-dark">
                  {latestSermon.title}
                </h3>
                <p className="mt-1 text-xs text-text-muted">{latestSermon.speaker}</p>
                <p className="mt-1 text-xs text-text-muted">
                  {latestSermon.scripture} · {formatDate(latestSermon.date)}
                </p>
                <Button
                  href={`/sermons/${latestSermon.slug}`}
                  variant="secondary"
                  size="sm"
                  className="mt-4"
                >
                  Watch or Listen <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-6 flex flex-col items-start gap-4 rounded-card border border-dashed border-grey-light bg-white p-6">
              <p className="text-sm text-text-muted">
                No sermons published on the site yet — catch up on our
                official archives.
              </p>
              <SermonArchiveLinks variant="secondary" />
            </div>
          )}
        </div>

        {/* Upcoming Event */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-text-muted">
            Upcoming Event
          </p>
          {upcomingEvent ? (
            <div className="mt-6 overflow-hidden rounded-card border border-grey-light bg-white">
              <div className="relative aspect-video overflow-hidden bg-primary">
                <Image
                  src={upcomingEvent.image}
                  alt={upcomingEvent.title}
                  fill
                  sizes="(min-width: 1024px) 400px, 100vw"
                  className="object-cover"
                />
                {/* A month-precision event's day is a placeholder, so the
                    badge shows month over year rather than a date we don't
                    actually have. */}
                <div className="absolute left-3 top-3 rounded-control bg-secondary px-2.5 py-1.5 text-center leading-none text-primary-dark">
                  <p className="text-sm font-bold">
                    {upcomingEvent.datePrecision === "month"
                      ? new Date(upcomingEvent.startDate).toLocaleDateString("en-US", { month: "short" })
                      : new Date(upcomingEvent.startDate).getDate()}
                  </p>
                  <p className="text-[10px] font-semibold uppercase">
                    {upcomingEvent.datePrecision === "month"
                      ? new Date(upcomingEvent.startDate).getFullYear()
                      : new Date(upcomingEvent.startDate).toLocaleDateString("en-US", { month: "short" })}
                  </p>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-display text-base uppercase leading-snug text-primary-dark">
                  {upcomingEvent.title}
                </h3>
                <p className="mt-1 text-xs text-text-muted">{upcomingEvent.category}</p>
                <div className="mt-2 space-y-1 text-xs text-text-muted">
                  <p className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-secondary" aria-hidden />
                    {upcomingEvent.time}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-secondary" aria-hidden />
                    {upcomingEvent.venue}
                  </p>
                </div>
                <Button href="/events" variant="secondary" size="sm" className="mt-4">
                  View All Events <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-6 flex flex-col items-start gap-4 rounded-card border border-dashed border-grey-light bg-white p-6">
              <p className="text-sm text-text-muted">
                No events published yet. Check back soon for upcoming
                programmes and gatherings.
              </p>
              <Button href="/events" variant="ghost" size="sm">
                View Events Page <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Button>
            </div>
          )}
        </div>
        </div>
      </div>
    </section>
  );
}