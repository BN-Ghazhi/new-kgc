import { Users, Heart, Bird, Cross } from "lucide-react";
import { churchInfo } from "@/data/site";

const missionIcons = [Users, Heart, Bird, Cross];

export default function VisionMissionSection() {
  return (
    <section className="surface-deep py-20 text-white sm:py-28">
      <div className="container-app grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-20">
        {/* Vision reads as a pull-quote — it is the single statement the
            section is built around, so it gets the largest type on the page
            outside the hero. */}
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow-rule text-[11px] font-semibold uppercase tracking-[0.3em] text-secondary">
            Our Vision
          </p>
          <p className="mt-6 border-l-2 border-secondary/60 pl-6 font-display text-2xl leading-[1.35] text-white sm:text-[1.75rem]">
            {churchInfo.vision}
          </p>
        </div>

        <div>
          <p className="eyebrow-rule text-[11px] font-semibold uppercase tracking-[0.3em] text-secondary">
            Our Mission
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {churchInfo.mission.map((point, i) => {
              const Icon = missionIcons[i % missionIcons.length];
              return (
                <div
                  key={point.title}
                  className="group rounded-card border border-white/15 bg-white/[0.06] p-6 transition-colors duration-300 hover:border-secondary/60 hover:bg-white/10"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-control border border-secondary/40 bg-secondary/10 text-secondary transition-colors duration-300 group-hover:bg-secondary group-hover:text-primary-dark">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="font-display text-3xl leading-none text-white/15">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-base text-white">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {point.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
