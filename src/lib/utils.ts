import type { Branch, ServiceTime } from "@/types";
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
 * Best available location query for a branch: its verified street address
 * if one exists, otherwise its area/city/region — an approximate area,
 * since no exact street address has been verified for that branch yet.
 */
export function getBranchMapQuery(branch: Branch) {
  if (branch.address) {
    return /ghana/i.test(branch.address) ? branch.address : `${branch.address}, Ghana`;
  }
  return `${branch.area}, ${branch.city}, ${branch.region}, Ghana`;
}
