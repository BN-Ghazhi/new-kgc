"use client";

import { useState } from "react";
import { X } from "lucide-react";
import Link from "next/link";
import { events } from "@/data/events";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  const featured = events[0];

  if (!visible || !featured) return null;

  return (
    /* Plum rather than the darkest tone: the header below is deep purple,
       and matching it made the two merge into a single slab. Keep in sync
       with the `html` background in globals.css, which paints the
       overscroll area above this bar. */
    <div className="relative bg-primary text-white">
      <div className="container-app flex items-center justify-center gap-3 py-2.5 text-center text-[11px] tracking-wide sm:text-xs">
        <p>
          <span className="font-semibold uppercase tracking-[0.2em] text-secondary">
            Save the date
          </span>
          <span className="mx-2.5 text-white/30" aria-hidden>
            /
          </span>
          {featured.title} —{" "}
          <Link
            href={`/events/${featured.slug}`}
            className="font-medium underline decoration-secondary/60 underline-offset-4 transition-colors hover:text-secondary-light"
          >
            details &amp; registration
          </Link>
        </p>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss announcement"
          className="absolute right-4 flex h-6 w-6 items-center justify-center rounded-full hover:bg-white/10"
        >
          <X className="h-3.5 w-3.5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
