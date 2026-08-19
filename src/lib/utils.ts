import type { Branch, ChurchEvent, ServiceTime } from "@/types";
import { branches } from "@/data/branches";
import { leadership } from "@/data/leadership";
import { ministries } from "@/data/ministries";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatDate(iso: string, options?: Intl.DateTimeFormatOptions) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...options,
  });
}

/**
 * Renders an event's date at the precision that is actually known.
 *
 * For a month-precision event this deliberately omits the day — its
 * `startDate` carries a placeholder day (the 1st) only so the event can be
 * sorted, and printing it would present a guess as a confirmed date.
 */
export function formatEventDate(event: ChurchEvent) {
  if (event.datePrecision === "month") {
    return formatDate(event.startDate, {
      day: undefined,
      month: "long",
      year: "numeric",
    });
  }
  const start = formatDate(event.startDate);
  return event.endDate ? `${start} – ${formatDate(event.endDate)}` : start;
}

export function getLeaderBySlug(slug?: string) {
  if (!slug) return undefined;
  return leadership.find((l) => l.slug === slug);
}

export const WEEKDAY_ORDER = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export function getWeekdayOrder(day: string) {
  const normalized = day.trim();
  return WEEKDAY_ORDER.indexOf(normalized as typeof WEEKDAY_ORDER[number]);
}

export function sortServiceTimes(serviceTimes: ServiceTime[]) {
  return [...serviceTimes].sort((a, b) => {
    const orderA = a.sortOrder ?? getWeekdayOrder(a.day);
    const orderB = b.sortOrder ?? getWeekdayOrder(b.day);
    if (orderA !== orderB) return orderA - orderB;
    return a.name.localeCompare(b.name);
  });
}

export function getAccraWeekdayName() {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "Africa/Accra",
      weekday: "long",
    }).format(new Date());
  } catch {
    return new Date().toLocaleDateString("en-US", { weekday: "long" });
  }
}

export function getBranchBySlug(slug?: string) {
  if (!slug) return undefined;
  return branches.find((b) => b.slug === slug);
}

export function getMinistryBySlug(slug?: string) {
  if (!slug) return undefined;
  return ministries.find((m) => m.slug === slug);
}

/**
 * No-API-key Google Maps embed URL for a text query (address or area/city).
 * Uses the classic `output=embed` endpoint, which works for any public
 * search query without a Google Cloud API key or billing account.
 */
export function getMapEmbedUrl(query: string, zoom = 14) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&output=embed`;
}

/**
 * Best available location query for a branch, most precise first:
 *
 * 1. Verified coordinates — taken from the branch's official Google Maps
 *    listing, so the embed pins the building itself rather than relying on
 *    Google to geocode a place name.
 * 2. A verified street address.
 * 3. Its area/city/region — an approximate area, used only while neither of
 *    the above has been supplied for that branch.
 */
export function getBranchMapQuery(branch: Branch) {
  if (branch.latitude !== undefined && branch.longitude !== undefined) {
    return `${branch.latitude},${branch.longitude}`;
  }
  if (branch.address) {
    return /ghana/i.test(branch.address) ? branch.address : `${branch.address}, Ghana`;
  }
  return `${branch.area}, ${branch.city}, ${branch.region}, Ghana`;
}

/**
 * True when a branch still uses one of the generic `branch-*.svg` placeholder
 * graphics rather than a real photograph of the building. Drives the "photo
 * placeholder" caption, so branches with real photography don't carry a
 * caption calling their own photo a placeholder.
 */
export function hasPlaceholderImage(branch: Branch) {
  return /\/branch-\d+\.svg$/.test(branch.image);
}

/** True when a branch has verified coordinates, so its map is exact. */
export function hasExactLocation(branch: Branch) {
  return branch.latitude !== undefined && branch.longitude !== undefined;
}
