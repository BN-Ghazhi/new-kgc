import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className ?? undefined
      )}
    >
      {/* The eyebrow carries its own leading rule (see `.eyebrow-rule`),
          which replaces the underline bar that used to sit below the title. */}
      {eyebrow && (
        <p
          className={cn(
            "eyebrow-rule mb-4 text-[11px] font-semibold uppercase tracking-[0.3em]",
            // `inline-flex` from .eyebrow-rule ignores the parent's
            // text-center, so centre the marker explicitly.
            align === "center" && "justify-center",
            light ? "text-secondary-light" : "text-secondary"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-3xl leading-[1.15] sm:text-4xl",
          light ? "text-white" : "text-primary-dark"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            light ? "text-white/75" : "text-text-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
