import type { ChurchEvent } from "@/types";
import { churchInfo } from "@/data/site";

/**
 * EVENTS — currently PLACEHOLDER data (see the warning below).
 *
 * The Events page shows a polished empty state whenever this array is empty,
 * so emptying it again is always a safe fallback.
 *
 * SHAPE OF A VERIFIED EVENT
 * -----------------------------------
 * Add a new object to the array following the `ChurchEvent` type, e.g.:
 *
 * {
 *   slug: "annual-thanksgiving-service",
 *   title: "Annual Thanksgiving Service",  // verified title
 *   image: "/images/events/thanksgiving.jpg",
 *   startDate: "2026-08-16",               // verified ISO date
 *   time: "10:00 AM – 1:00 PM",            // verified display time
 *   venue: "Kingdom Grace Chapel — Headquarters",
 *   description: "A verified summary of the event.",
 *   category: "Worship",                   // one of the EventCategory options
 *   contactPerson: "Verified contact name, once supplied",
 * }
 *
 * Only add an event once its title, date, time, venue and description have
 * been verified. Do not invent any of these fields.
 */
/**
 * ⚠️ PARTIALLY CONFIRMED CONTENT — REPLACE THE PLACEHOLDERS BEFORE LAUNCH ⚠️
 *
 * Greater Grace is a REAL annual convention. Confirmed: it is held each
 * October, and it takes place at the Weija headquarters. Still NOT confirmed:
 * the exact dates within October and the daily times. The `startDate` below is
 * a PLACEHOLDER guess at an October window purely so the event renders — do
 * not publish those dates as-is.
 *
 * The recurring services (Sunday, Monday, Tuesday, Friday) are already listed
 * as verified `serviceTimes` in site.ts and are intentionally NOT duplicated
 * here — this array is for dated events only.
 *
 * TO COMPLETE: confirm Greater Grace's exact dates, daily times and guest
 * ministers with leadership, then remove the remaining `[Placeholder]`
 * markers. Delete any entry that is not a confirmed event.
 */
export const events: ChurchEvent[] = [
  {
    slug: "greater-grace-convention",
    title: "Greater Grace Convention",
    image: "/images/events/event-1.svg",
    // [PLACEHOLDER DATES] Only the month (October) is verified.
    startDate: "2026-10-14",
    endDate: "2026-10-18",
    time: "[Placeholder — confirm daily times]",
    // Confirmed: the convention is always held at the Weija headquarters.
    // `branchSlug` is what ties the event to that branch's page; `venue` is
    // free display text, so it uses the visitor-facing headquarters name.
    venue: "Kingdom Grace Chapel — Weija Headquarters",
    branchSlug: "weija-headquarters",
    description:
      "[Placeholder dates and times — not yet confirmed.] Greater Grace is our annual convention, held each October at our Weija headquarters. Believers come from our branches to worship together, to sit under the Word, and to seek God for the season ahead.",
    speaker: churchInfo.generalOverseer.name,
    category: "Conference",
  },
];

export const eventCategories = Array.from(
  new Set(events.map((e) => e.category))
);
