import Image from "next/image";
import type { Leader } from "@/types";
import { FacebookIcon } from "@/components/ui/SocialIcons";

export default function LeaderCard({ leader }: { leader: Leader }) {
  const facebook = leader.social?.find((s) => s.platform === "facebook");

  return (
    <article className="hover-lift rounded-card border border-grey-light bg-white p-6 text-center shadow-sm hover:border-secondary/70">
      <div className="relative mx-auto aspect-square w-32 overflow-hidden rounded-full bg-primary">
        <Image
          src={leader.photo}
          alt={leader.imageAlt ?? `Portrait of ${leader.name}`}
          fill
          sizes="128px"
          className="object-cover"
        />
      </div>
      <h3 className="mt-4 font-display text-lg text-primary-dark">
        {leader.name}
      </h3>
      <p className="text-sm font-medium text-secondary">{leader.position}</p>
      {/* Surfaces the `isPlaceholderBio` flag so an unverified profile is
          obvious on the page, not just in the data file. */}
      {leader.isPlaceholderBio && (
        <p className="mt-2 inline-block rounded-full border border-dashed border-grey-light bg-background-soft px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-text-muted">
          Profile to be confirmed
        </p>
      )}
      <p className="mt-3 text-sm leading-relaxed text-text-muted">
        {leader.shortBio ?? leader.bio}
      </p>
      {facebook && (
        <a
          href={facebook.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={facebook.label}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-secondary"
        >
          <FacebookIcon className="h-4 w-4" aria-hidden /> Facebook
        </a>
      )}
    </article>
  );
}
