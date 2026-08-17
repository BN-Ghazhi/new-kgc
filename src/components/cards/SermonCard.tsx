import Image from "next/image";
import Link from "next/link";
import { PlayCircle, Headphones } from "lucide-react";
import type { Sermon } from "@/types";
import { formatDate } from "@/lib/utils";

export default function SermonCard({ sermon }: { sermon: Sermon }) {
  return (
    <article className="hover-lift group overflow-hidden rounded-card border border-grey-light bg-white shadow-sm hover:border-secondary/70">
      <Link href={`/sermons/${sermon.slug}`} className="block">
        <div className="card-media relative aspect-video bg-primary">
          <Image
            src={sermon.thumbnail}
            alt={`${sermon.title} sermon thumbnail`}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-primary-dark/85 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.15em] text-white">
            <PlayCircle className="h-3.5 w-3.5" aria-hidden />
            Watch
          </span>
        </div>
      </Link>
      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-secondary">
          {sermon.series ?? "Message"}
        </p>
        <h3 className="mt-1 font-display text-lg text-primary-dark">
          <Link href={`/sermons/${sermon.slug}`} className="hover:underline">
            {sermon.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-text-muted">
          {sermon.speaker} · {formatDate(sermon.date)}
        </p>
        <p className="mt-1 text-sm font-medium text-primary">
          {sermon.scripture}
        </p>
        <div className="mt-4 flex items-center gap-4 text-sm">
          <Link
            href={`/sermons/${sermon.slug}`}
            className="flex items-center gap-1.5 text-primary hover:text-secondary"
          >
            <PlayCircle className="h-4 w-4" aria-hidden /> Video
          </Link>
          <Link
            href={`/sermons/${sermon.slug}`}
            className="flex items-center gap-1.5 text-primary hover:text-secondary"
          >
            <Headphones className="h-4 w-4" aria-hidden /> Audio
          </Link>
        </div>
      </div>
    </article>
  );
}
