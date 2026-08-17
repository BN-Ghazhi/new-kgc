import Image from "next/image";
import Link from "next/link";
import { MapPin, Navigation, Calendar, Clock, UserRound } from "lucide-react";
import type { Branch } from "@/types";
import { getLeaderBySlug } from "@/lib/utils";

export default function BranchCard({ branch }: { branch: Branch }) {
  const pastor = getLeaderBySlug(branch.pastorSlug);

  return (
    <article className="hover-lift group overflow-hidden rounded-card border border-grey-light bg-white shadow-sm hover:border-secondary/70">
      <div className="card-media relative aspect-[16/10] bg-primary">
        <Image
          src={branch.image}
          alt={`${branch.displayName} building`}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {branch.isHeadquarters && (
          <span className="absolute left-3 top-3 rounded-full bg-secondary px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-primary-dark">
            Headquarters
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="font-display text-lg text-primary-dark">
          {branch.displayName}
        </h3>
        <p className="text-xs font-semibold uppercase tracking-wide text-secondary">
          {branch.region}
        </p>
        <div className="mt-3 space-y-1.5 text-sm text-text-muted">
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
            {branch.area}, {branch.city}
          </p>
          {/* Every branch has a branch pastor; where the name is not yet
              confirmed, say so rather than dropping the line entirely. */}
          <p className="flex items-start gap-2">
            <UserRound className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
            {pastor ? (
              <span>
                {branch.isHeadquarters ? "Founder and General Overseer" : "Branch Pastor"}:{" "}
                {pastor.name}
              </span>
            ) : (
              <span>Branch Pastor — name to be confirmed</span>
            )}
          </p>
        </div>

        {/* Service preview — show Sunday service if available */}
        {branch.serviceTimes && branch.serviceTimes.length > 0 && (
          <div className="mt-4 rounded-control border-l-2 border-secondary bg-background-soft p-3">
            {(() => {
              const sundayService = branch.serviceTimes.find(
                (s) => s.day.toLowerCase() === "sunday"
              );
              return sundayService ? (
                <div className="space-y-1.5 text-xs">
                  <p className="flex items-center gap-2 font-semibold text-primary-dark">
                    <Calendar className="h-3.5 w-3.5" aria-hidden /> {sundayService.day}
                  </p>
                  <p className="text-text-muted">{sundayService.name}</p>
                  <p className="flex items-center gap-2 font-medium text-text-dark">
                    <Clock className="h-3.5 w-3.5" aria-hidden />
                    {sundayService.displayTime || sundayService.time}
                  </p>
                  {branch.serviceTimes.length > 1 && (
                    <p className="pt-1.5 text-text-muted">
                      <span className="font-semibold">
                        View branch for full weekly schedule
                      </span>
                    </p>
                  )}
                </div>
              ) : null;
            })()}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
          <Link
            href={`/branches/${branch.slug}`}
            className="inline-flex items-center rounded-control border border-grey-light px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary hover:border-primary hover:bg-primary/5"
          >
            View Branch
          </Link>
          {branch.googleMaps ? (
            <a
              href={branch.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-control bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-primary-light"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden /> Get Directions
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-control bg-grey-light px-4 py-2 text-xs font-semibold uppercase tracking-wider text-text-muted"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden /> Map Coming Soon
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
