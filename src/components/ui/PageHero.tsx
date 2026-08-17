import Breadcrumb from "@/components/ui/Breadcrumb";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumb: { label: string; href?: string }[];
}

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden surface-deep py-16 text-white sm:py-20">
      {/* Soft gold bloom in the upper right — gives each page header a
          graphic identity without needing a photograph on every route. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-secondary/15 blur-3xl"
      />
      <div className="container-app relative">
        <div className="animate-fade-in [&_a]:text-white/60 [&_a:hover]:text-white [&_span]:text-white">
          <Breadcrumb items={breadcrumb} />
        </div>
        <div className="mt-8 max-w-2xl border-l-2 border-secondary pl-6">
          {eyebrow && (
            <p className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.3em] text-secondary [animation-delay:120ms]">
              {eyebrow}
            </p>
          )}
          <h1 className="animate-fade-up mt-3 font-display text-4xl leading-[1.1] [animation-delay:260ms] sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="animate-fade-up mt-4 max-w-xl text-base text-white/75 [animation-delay:400ms] sm:text-lg">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
