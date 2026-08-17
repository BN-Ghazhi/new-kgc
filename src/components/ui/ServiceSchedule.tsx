"use client";

import type { ServiceTime } from "@/types";
import { Calendar, Clock } from "lucide-react";
import { getAccraWeekdayName, sortServiceTimes } from "@/lib/utils";

interface ServiceScheduleProps {
  /** Array of service times to display. Should be sorted by sortOrder. */
  serviceTimes: ServiceTime[];
  /** Optional heading for the schedule section. */
  heading?: string;
  /** Whether to show in compact mode (e.g., on branch cards). */
  compact?: boolean;
  /** Branch name for context (optional). */
  branchName?: string;
  /** Whether to show icons next to day/time. */
  showIcons?: boolean;
  /**
   * Subtly marks today's service(s) using the visitor-independent
   * Africa/Accra day. This is a "today" label, not a live "happening now"
   * indicator — it does not check the current time.
   */
  showCurrentDayHighlight?: boolean;
}

/**
 * Reusable component to display service schedules.
 * Renders services sorted by day of week.
 * Accessible for screen readers.
 */
export default function ServiceSchedule({
  serviceTimes,
  heading,
  compact = false,
  branchName,
  showIcons = true,
  showCurrentDayHighlight = false,
}: ServiceScheduleProps) {
  if (!serviceTimes || serviceTimes.length === 0) {
    return null;
  }

  const sorted = sortServiceTimes(serviceTimes);
  const today = showCurrentDayHighlight ? getAccraWeekdayName() : null;

  return (
    <div className={compact ? "" : "space-y-6"}>
      {heading && !compact && (
        <div>
          <h3 className="font-display text-lg text-primary-dark">{heading}</h3>
          {branchName && <p className="mt-1 text-sm text-text-muted">{branchName}</p>}
        </div>
      )}

      <div
        className={
          compact
            ? "space-y-3"
            : "grid gap-4 sm:grid-cols-2 lg:grid-cols-1"
        }
        role="region"
        aria-label={`Service schedule${branchName ? ` for ${branchName}` : ""}`}
      >
        {sorted.map((service) => {
          const isToday = today !== null && service.day.toLowerCase() === today.toLowerCase();
          return (
          <div
            key={service.id}
            className={
              (compact
                ? "flex flex-col gap-1 border-b border-grey-light pb-3 last:border-b-0"
                : "rounded-control border border-grey-light bg-background-soft p-4 sm:p-5") +
              (isToday ? " ring-1 ring-primary/40" : "")
            }
          >
            {/* Day and Service Name */}
            <div className="flex items-start gap-3">
              {showIcons && (
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                </div>
              )}
              <div className="flex-1">
                <p className="flex flex-wrap items-center gap-2 font-semibold text-primary-dark">
                  {service.day}
                  {isToday && (
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-primary">
                      Today
                    </span>
                  )}
                </p>
                <p className="text-sm text-text-muted">{service.name}</p>
              </div>
            </div>

            {/* Time */}
            <div className="flex items-center gap-3 pl-9">
              {showIcons && (
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </div>
              )}
              <div className="flex-1">
                <time className="text-sm font-medium text-text-dark">
                  {service.displayTime || service.time}
                </time>
              </div>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
}
