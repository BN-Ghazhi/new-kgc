import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlayCircle, Headphones, Download, FileText, Share2 } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import SermonCard from "@/components/cards/SermonCard";
import { sermons } from "@/data/sermons";
import { formatDate } from "@/lib/utils";
import { sermonSchema } from "@/lib/structuredData";
import Reveal from "@/components/ui/Reveal";

export function generateStaticParams() {
  return sermons.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sermon = sermons.find((s) => s.slug === slug);
  if (!sermon) return { title: "Sermon Not Found" };
  return { title: sermon.title, description: sermon.description };
}

export default async function SermonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sermon = sermons.find((s) => s.slug === slug);
  if (!sermon) notFound();

  const related = sermons.filter((s) => s.slug !== sermon.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sermonSchema(sermon)) }}
      />
      <PageHero
        eyebrow={sermon.series ?? "Message"}
        title={sermon.title}
        description={`${sermon.speaker} · ${formatDate(sermon.date)}`}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Sermons", href: "/sermons" },
          { label: sermon.title },
        ]}
      />

      <Reveal as="section" className="py-20 sm:py-28">
        <div className="container-app grid gap-16 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-card bg-primary">
              <Image src={sermon.thumbnail} alt={`${sermon.title} thumbnail`} fill sizes="(min-width: 1024px) 800px, 100vw" className="object-cover opacity-70" />
              {sermon.videoUrl ? (
                <a
                  href={sermon.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Watch ${sermon.title}`}
                  className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-primary"
                >
                  <PlayCircle className="h-8 w-8" aria-hidden />
                </a>
              ) : (
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-primary">
                  <PlayCircle className="h-8 w-8" aria-hidden />
                </span>
              )}
            </div>
            <p className="mt-2 text-xs text-text-muted">
              {sermon.videoUrl
                ? `Watch on ${sermon.platform === "facebook" ? "Facebook" : "YouTube"} — opens in a new tab.`
                : "Video embed placeholder — connect a YouTube/Vimeo player here."}
            </p>

            <div className="mt-6 flex items-center gap-3 rounded-card border border-grey-light bg-background-soft p-5">
              <Headphones className="h-5 w-5 shrink-0 text-primary" aria-hidden />
              <div className="flex-1">
                <p className="text-sm font-medium text-primary-dark">Audio Player</p>
                <p className="text-xs text-text-muted">
                  {sermon.audioUrl ? (
                    <a href={sermon.audioUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      Listen to the audio version
                    </a>
                  ) : (
                    "Audio player placeholder — connect an audio source here."
                  )}
                </p>
              </div>
            </div>

            <div className="mt-10">
              <SectionHeading eyebrow="Scripture" title={sermon.scripture} />
              <p className="mt-4 text-base leading-relaxed text-text-muted">
                {sermon.description}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              {sermon.downloadLinkPlaceholder !== undefined || true ? (
                <a href="#" className="inline-flex items-center gap-2 rounded-control border border-grey-light px-5 py-2.5 text-sm font-medium text-primary hover:bg-primary/5">
                  <Download className="h-4 w-4" aria-hidden /> Download Notes
                </a>
              ) : null}
              <a href="#" className="inline-flex items-center gap-2 rounded-control border border-grey-light px-5 py-2.5 text-sm font-medium text-primary hover:bg-primary/5">
                <FileText className="h-4 w-4" aria-hidden /> View Notes
              </a>
              <button type="button" className="inline-flex items-center gap-2 rounded-control border border-grey-light px-5 py-2.5 text-sm font-medium text-primary hover:bg-primary/5">
                <Share2 className="h-4 w-4" aria-hidden /> Share
              </button>
            </div>
          </div>

          <aside className="rounded-card border border-grey-light bg-white p-6">
            <h3 className="font-display text-lg text-primary-dark">Sermon Details</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-text-muted">Speaker</dt>
                <dd className="min-w-0 text-right font-medium text-text-dark">{sermon.speaker}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-text-muted">Date</dt>
                <dd className="min-w-0 text-right font-medium text-text-dark">{formatDate(sermon.date)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-text-muted">Scripture</dt>
                <dd className="min-w-0 text-right font-medium text-text-dark">{sermon.scripture}</dd>
              </div>
              {sermon.series && (
                <div className="flex justify-between gap-3">
                  <dt className="shrink-0 text-text-muted">Series</dt>
                  <dd className="min-w-0 text-right font-medium text-text-dark">{sermon.series}</dd>
                </div>
              )}
            </dl>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="container-app mt-20">
            <SectionHeading eyebrow="Keep Watching" title="Related Sermons" />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((s) => (
                <SermonCard key={s.slug} sermon={s} />
              ))}
            </div>
          </div>
        )}

        <div className="container-app mt-16 text-center">
          <Link href="/sermons" className="font-semibold text-primary hover:text-secondary">
            &larr; Back to Sermon Library
          </Link>
        </div>
      </Reveal>
    </>
  );
}
