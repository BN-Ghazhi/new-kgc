import Link from "next/link";
import { MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import { branches } from "@/data/branches";
import { churchInfo } from "@/data/site";
import { getMapEmbedUrl } from "@/lib/utils";

export default function BranchesSection() {
  const headquarters = branches.find((b) => b.isHeadquarters);

  return (
    /* Cream, not wine: it sits between the Ministries field and the giving
       band, and a light break keeps the red sections feeling rich rather
       than relentless. */
    <section className="surface-soft py-20 sm:py-28">
      <div className="container-app grid gap-12 lg:grid-cols-[1fr_1fr_auto]">
        <div>
          <p className="eyebrow-rule text-[11px] font-semibold uppercase tracking-[0.3em] text-secondary">
            Our Branches
          </p>
          <h2 className="mt-4 font-display text-3xl leading-[1.15] text-primary-dark sm:text-4xl">
            We Are Closer Than You Think
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-muted">
            With branches across communities in Ghana, we are taking the
            Grace to more people, raising leaders and transforming lives.
          </p>
          <Button href="/branches" className="mt-6">
            Find a Branch Near You
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
          {branches.map((branch) => (
            <Link
              key={branch.slug}
              href={`/branches/${branch.slug}`}
              className="flex items-start gap-2.5 text-sm text-text-dark hover:text-primary-light"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden />
              <span>
                <span className="block font-semibold">{branch.displayName}</span>
                <span className="block text-xs text-text-muted">
                  {branch.area}, {branch.city}
                </span>
              </span>
            </Link>
          ))}
        </div>

        {/* Headquarters map. Uses the keyless `output=embed` endpoint via
            getMapEmbedUrl, the same approach as the contact page. */}
        <div className="mx-auto w-full max-w-sm lg:max-w-75">
          <div className="overflow-hidden rounded-card border border-grey-light bg-white shadow-sm">
            <iframe
              title={`Map of ${churchInfo.headquarters.name} — ${churchInfo.headquarters.address}`}
              src={getMapEmbedUrl(churchInfo.headquarters.address, 15)}
              className="block h-56 w-full rounded-card lg:h-72"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          {headquarters?.googleMaps ? (
            <a
              href={headquarters.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-text-dark transition-colors hover:text-secondary-light"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-secondary" aria-hidden />
              Get directions to our headquarters
            </a>
          ) : (
            <p className="mt-3 flex items-center gap-1.5 text-xs text-text-muted">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-secondary" aria-hidden />
              {churchInfo.headquarters.address}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
