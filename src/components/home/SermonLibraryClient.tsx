"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PlayCircle } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SearchInput from "@/components/ui/SearchInput";
import FilterSelect from "@/components/ui/FilterSelect";
import Pagination from "@/components/ui/Pagination";
import SermonCard from "@/components/cards/SermonCard";
import SermonPlatformCard from "@/components/cards/SermonPlatformCard";
import SermonArchiveLinks from "@/components/cards/SermonArchiveLinks";
import EmptyState from "@/components/ui/EmptyState";
import Button from "@/components/ui/Button";
import { FacebookIcon, YoutubeIcon } from "@/components/ui/SocialIcons";
import {
  sermons,
  sermonPlatforms,
  sermonSeries,
  sermonSpeakers,
  sermonYears,
  bibleBooks,
} from "@/data/sermons";
import { formatDate } from "@/lib/utils";
import Reveal from "@/components/ui/Reveal";

const PAGE_SIZE = 6;

// External broadcast links supplied by the site editor. These are
// shown on the Sermons page as external items and are NOT added to
// the `sermons` array (which is reserved for verified, local records).
const externalBroadcasts: Array<{
  url: string;
  title?: string;
  speaker?: string;
  date?: string; // ISO
  thumbnail?: string;
}> = [
  {
    url: "https://www.youtube.com/live/SSrXICsXzNY?si=IYJ9uKhoTH9xOdLv",
    title: "12 pillars for rising over the storms of life",
    speaker: "Bishp Elect Dr. Seth Nana Opoku",
    date: "2026-07-19",
    thumbnail: "/images/sermons/RISING.jpg",
  },
  {
    url: "https://www.youtube.com/live/7GJyiBZ18as?si=yUVUUGFVRaTuKWV4",
    thumbnail: "/images/sermons/ADVER.jpg",
  },
  {
    url: "https://www.youtube.com/live/nSHoDQksMvg?si=q6uC4C_HJv4beH4A",
    thumbnail: "/images/sermons/OVERCOME.jpg",
  },
  {
    url: "https://www.youtube.com/live/jE4xKI13IAw?si=6EvXVfMQopoNEonD",
    title: "Father's Day Service",
    speaker: "Rev. Matthew Frimpong",
    date: "2026-06-21",
    thumbnail: "/images/sermons/fatherss dd.jpg",
  },
  {
    url: "https://www.youtube.com/live/9HKRsyLsD5k?si=2sqziYDnXOR-dWxD",
    title: "Anchor Of Faith",
    speaker: "Bishp Elect Dr. Seth Nana Opoku",
    date: "2026-05-31",
    thumbnail: "/images/sermons/anchor Of Faith.jpg",
  },
];

export default function SermonLibraryClient() {
  const [query, setQuery] = useState("");
  const [speaker, setSpeaker] = useState("");
  const [series, setSeries] = useState("");
  const [year, setYear] = useState("");
  const [book, setBook] = useState("");
  const [page, setPage] = useState(1);

  const hasSermons = sermons.length > 0;
  const featured = sermons.find((s) => s.featured) ?? sermons[0];

  const filtered = useMemo(() => {
    return sermons.filter((s) => {
      const matchesQuery = s.title.toLowerCase().includes(query.toLowerCase());
      const matchesSpeaker = speaker ? s.speaker === speaker : true;
      const matchesSeries = series ? s.series === series : true;
      const matchesYear = year
        ? new Date(s.date).getFullYear().toString() === year
        : true;
      const matchesBook = book ? s.bibleBook === book : true;
      return matchesQuery && matchesSpeaker && matchesSeries && matchesYear && matchesBook;
    });
  }, [query, speaker, series, year, book]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const updateFilter = (setter: (v: string) => void) => (v: string) => {
    setter(v);
    setPage(1);
  };

  return (
    <>
      <PageHero
        eyebrow="Grow in the Word"
        title="Sermons and Messages"
        description="Be strengthened through biblical teaching, apostolic insight and messages of grace from Kingdom Grace Chapel. Explore previous sermons, worship services and ministry broadcasts from over the years on our official YouTube and Facebook platforms."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Sermons" }]}
      />

      {/* YouTube & Facebook sermon archive */}
      <section className="py-16 sm:py-20">
        <div className="container-app">
          <div className="grid gap-6 sm:grid-cols-2">
            <SermonPlatformCard
              icon={<YoutubeIcon className="h-6 w-6" />}
              title="Kingdom Grace Chapel on YouTube"
              description="Watch sermons, worship services, special programmes and previous livestreams from Kingdom Grace Chapel."
              buttonLabel="View Sermons on YouTube"
              href={sermonPlatforms.youtube.url}
              ariaLabel="Watch Kingdom Grace Chapel sermons on YouTube"
            />
            <SermonPlatformCard
              icon={<FacebookIcon className="h-6 w-6" />}
              title="Kingdom Grace Chapel on Facebook"
              description="Explore previous sermon broadcasts, ministry teachings and church livestreams shared over the years."
              buttonLabel="View Sermons on Facebook"
              href={sermonPlatforms.facebook.url}
              ariaLabel="Watch Kingdom Grace Chapel sermons on Facebook"
            />
          </div>
        </div>
      </section>

      {/* External Broadcasts — direct links to specific recent YouTube videos */}
      <section className="py-6 sm:py-8">
        <div className="container-app">
          <h3 className="font-display text-lg text-primary-dark">Recent External Broadcasts</h3>
          <p className="mt-2 text-sm text-text-muted">Direct links to recent broadcasts on our official YouTube channel. These are external videos and are not yet local sermon records on this site.</p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {externalBroadcasts.map((b) => (
              <div key={b.url} className="flex flex-col rounded-card border border-grey-light bg-white overflow-hidden">
                {b.thumbnail ? (
                  <div className="card-media relative aspect-video w-full bg-primary">
                    <Image src={b.thumbnail} alt={b.title ?? "External broadcast thumbnail"} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                ) : null}
                <div className="p-6">
                  {b.title ? (
                    <h4 className="font-display text-base text-primary-dark">{b.title}</h4>
                  ) : (
                    <h4 className="font-display text-base text-primary-dark">External Broadcast</h4>
                  )}
                  {b.speaker && <p className="mt-1 text-sm text-text-muted">{b.speaker}</p>}
                  {b.date && <p className="mt-1 text-sm text-text-muted">{formatDate(b.date)}</p>}
                  <div className="mt-4">
                    <a
                      href={b.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={b.title ? `Watch ${b.title} on YouTube` : `Watch external broadcast on YouTube`}
                      className="inline-flex items-center gap-2 rounded-control bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-light"
                    >
                      Watch on YouTube
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured sermon — only rendered once verified sermon data exists */}
      {hasSermons && featured && (
        <section className="pb-16">
          <div className="container-app">
            <div className="grid gap-10 overflow-hidden rounded-card border border-grey-light bg-white lg:grid-cols-2">
              <div className="relative aspect-video overflow-hidden bg-primary lg:aspect-auto">
                <Image src={featured.thumbnail} alt={`${featured.title} thumbnail`} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
                <Link
                  href={`/sermons/${featured.slug}`}
                  aria-label={`Play ${featured.title}`}
                  className="absolute inset-0 flex items-center justify-center bg-primary-dark/20 hover:bg-primary-dark/30"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-primary">
                    <PlayCircle className="h-8 w-8" aria-hidden />
                  </span>
                </Link>
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-wide text-secondary">
                  Featured Sermon
                </p>
                <h2 className="mt-2 font-display text-2xl text-primary-dark sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-2 text-sm text-text-muted">
                  {featured.speaker} · {formatDate(featured.date)}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-text-muted">
                  {featured.description}
                </p>
                <Link
                  href={`/sermons/${featured.slug}`}
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-light"
                >
                  Watch Now
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Sermon library — search, filters, results (or the archive-unavailable empty state) */}
      <section className="pb-20 sm:pb-28">
        <div className="container-app">
          {hasSermons ? (
            <>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <div className="sm:flex-1">
                  <SearchInput
                    id="sermon-search"
                    label="Search sermons"
                    value={query}
                    onChange={updateFilter(setQuery)}
                    placeholder="Search by title…"
                  />
                </div>
                <div className="sm:w-44">
                  <FilterSelect id="sermon-speaker" label="All Speakers" value={speaker} onChange={updateFilter(setSpeaker)} options={sermonSpeakers.map((s) => ({ label: s, value: s }))} />
                </div>
                <div className="sm:w-44">
                  <FilterSelect id="sermon-series" label="All Series" value={series} onChange={updateFilter(setSeries)} options={sermonSeries.map((s) => ({ label: s, value: s }))} />
                </div>
                <div className="sm:w-36">
                  <FilterSelect id="sermon-year" label="All Years" value={year} onChange={updateFilter(setYear)} options={sermonYears.map((y) => ({ label: y, value: y }))} />
                </div>
                <div className="sm:w-44">
                  <FilterSelect id="sermon-book" label="All Bible Books" value={book} onChange={updateFilter(setBook)} options={bibleBooks.map((b) => ({ label: b, value: b }))} />
                </div>
              </div>

              {paged.length > 0 ? (
                <>
                  <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {paged.map((sermon, i) => (
                      <Reveal key={sermon.slug} delay={Math.min(i * 110, 550)}>
                        <SermonCard sermon={sermon} />
                      </Reveal>
                    ))}
                  </div>
                  <Pagination page={page} totalPages={totalPages} onChange={setPage} />
                </>
              ) : (
                <div className="mt-10">
                  <EmptyState
                    title="No sermons match your filters"
                    description="Try adjusting your search or filters to find what you're looking for."
                  />
                </div>
              )}
            </>
          ) : (
            <EmptyState
              title="Our complete sermon archive is currently available on YouTube and Facebook"
              description="Individual messages will also be added to this website soon."
              action={<SermonArchiveLinks />}
            />
          )}
        </div>
      </section>

      {/* Watch Live CTA */}
      <section className="bg-primary py-16 text-white sm:py-20">
        <div className="container-app flex flex-col items-center gap-4 text-center">
          <h2 className="font-display text-2xl sm:text-3xl">Join Us Live</h2>
          <p className="max-w-lg text-white/80">
            Can&apos;t find what you&apos;re looking for? Join our next service live and be part of the congregation in real time.
          </p>
          <Button href="/watch-live" variant="primary">
            Watch Live
          </Button>
        </div>
      </section>

      {/* Prayer request CTA */}
      <section className="py-16 sm:py-20">
        <div className="container-app flex flex-col items-center gap-4 rounded-card border border-grey-light bg-background-soft px-6 py-14 text-center sm:px-16">
          <h2 className="font-display text-2xl text-primary-dark sm:text-3xl">
            Need Prayer?
          </h2>
          <p className="max-w-lg text-text-muted">
            Our prayer team would be honoured to stand with you in faith,
            whether you&apos;re watching a message today or every week.
          </p>
          <Button href="/prayer-request">Submit a Prayer Request</Button>
        </div>
      </section>
    </>
  );
}
