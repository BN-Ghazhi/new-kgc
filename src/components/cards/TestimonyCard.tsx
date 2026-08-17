import { Quote } from "lucide-react";
import type { Testimony } from "@/types";

export default function TestimonyCard({ testimony }: { testimony: Testimony }) {
  return (
    <blockquote className="flex h-full flex-col rounded-card border-l-2 border-secondary bg-white/10 p-7 backdrop-blur-sm">
      <Quote className="h-7 w-7 text-secondary" aria-hidden />
      <p className="mt-4 flex-1 text-base leading-relaxed text-white/90">
        {testimony.excerpt}
      </p>
      <footer className="mt-5 text-sm font-semibold text-secondary-light">
        — {testimony.isAnonymous ? "Anonymous" : testimony.name}
      </footer>
    </blockquote>
  );
}
