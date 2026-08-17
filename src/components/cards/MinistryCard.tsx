import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Ministry } from "@/types";

export default function MinistryCard({ ministry }: { ministry: Ministry }) {
  return (
    <article className="hover-lift group overflow-hidden rounded-card border border-grey-light bg-white shadow-sm hover:border-secondary/70">
      <div className="card-media relative aspect-[4/3] bg-primary">
        <Image
          src={ministry.image}
          alt={`${ministry.name} ministry image`}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <h3 className="font-display text-lg text-primary-dark">
          {ministry.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-text-muted">
          {ministry.shortDescription}
        </p>
        <Link
          href={`/ministries/${ministry.slug}`}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-secondary"
        >
          Learn More <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
