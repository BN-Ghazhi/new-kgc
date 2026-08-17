"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Users } from "lucide-react";
import { generalOverseer } from "@/data/leadership";
import SectionHeading from "@/components/ui/SectionHeading";

export default function LeadershipToggle() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="leadership-panel"
        className="inline-flex items-center gap-2 rounded-control border border-grey-light px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary/5"
      >
        <Users className="h-4 w-4" aria-hidden />
        Our Leadership
        <ChevronDown
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>

      {open && (
        <div
          id="leadership-panel"
          className="mt-8 grid items-center gap-10 sm:grid-cols-2"
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-card bg-primary shadow-xl">
            <Image
              src={generalOverseer.photo}
              alt={generalOverseer.imageAlt ?? `Portrait of ${generalOverseer.name}`}
              fill
              sizes="(min-width: 640px) 320px, 100vw"
              className="object-cover object-top"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow={generalOverseer.position}
              title={generalOverseer.name}
              description={generalOverseer.shortBio}
            />
            <Link
              href="/leadership"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:text-secondary"
            >
              Meet Our General Overseer <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
