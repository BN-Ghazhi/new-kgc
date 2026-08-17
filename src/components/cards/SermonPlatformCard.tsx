import type { ReactNode } from "react";
import { ExternalLink } from "lucide-react";

interface SermonPlatformCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  buttonLabel: string;
  href: string;
  ariaLabel: string;
}

/**
 * A premium card pointing visitors to an external sermon archive
 * (YouTube or Facebook). Reused on the Sermons page and, where
 * relevant, the homepage.
 */
export default function SermonPlatformCard({
  icon,
  title,
  description,
  buttonLabel,
  href,
  ariaLabel,
}: SermonPlatformCardProps) {
  return (
    <div className="hover-lift flex flex-col rounded-card border border-grey-light bg-white p-6 shadow-sm hover:border-secondary/70 sm:p-8">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
        {icon}
      </span>
      <h3 className="mt-4 font-display text-xl text-primary-dark">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">
        {description}
      </p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className="mt-6 inline-flex w-fit items-center gap-2 rounded-control bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-light"
      >
        {buttonLabel} <ExternalLink className="h-4 w-4" aria-hidden />
      </a>
    </div>
  );
}
