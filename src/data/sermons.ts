import type { Sermon } from "@/types";
import { churchInfo } from "@/data/site";

/**
 * VERIFIED SERMON ARCHIVE PLATFORMS.
 *
 * Kingdom Grace Chapel's historical sermon broadcasts and livestreams
 * currently live on YouTube and Facebook. Until individual sermons are
 * added to this website (see below), these are the platforms visitors
 * are directed to.
 */
export const sermonPlatforms = {
  youtube: {
    name: "YouTube",
    label: "Watch on YouTube",
    description:
      "Explore sermons, worship services and previous broadcasts from Kingdom Grace Chapel on YouTube.",
    url: "https://www.youtube.com/@KGCHQ",
  },
  facebook: {
    name: "Facebook",
    label: "Watch on Facebook",
    description:
      "Watch previous Kingdom Grace Chapel sermon broadcasts and ministry messages on Facebook.",
    url: "https://web.facebook.com/R.S.OPrinciples/",
  },
};

/**
 * SERMON LIBRARY — currently PLACEHOLDER data (see the warning below).
 *
 * The Sermons page shows a polished empty state whenever this array is empty,
 * so emptying it again is always a safe fallback.
 *
 * SHAPE OF A VERIFIED SERMON
 * -----------------------------------
 * Add a new object to the array following the `Sermon` type, e.g.:
 *
 * {
 *   id: "2026-06-07-walking-in-grace",
 *   slug: "walking-in-grace",
 *   title: "Walking in Grace",
 *   speaker: "Bishop-Elect Dr. Seth Nana Opoku",
 *   date: "2026-06-07",           // verified date of the message
 *   scripture: "Ephesians 2:8–9", // verified scripture reference
 *   series: "Foundations of Faith",
 *   description: "A short, verified summary of the message.",
 *   thumbnail: "/images/sermons/walking-in-grace.jpg",
 *   platform: "youtube",          // "youtube" | "facebook" | "other"
 *   videoUrl: "https://www.youtube.com/watch?v=XXXXXXXXXXX", // exact video URL, once supplied
 *   featured: true,                // optional — highlights it at the top of the library
 *   duration: "58 min",            // optional
 * }
 *
 * Only add a sermon once its title, speaker, date, scripture and a valid
 * video/audio URL have been verified. Do not invent any of these fields.
 */
/**
 * ⚠️ PLACEHOLDER CONTENT — REPLACE BEFORE LAUNCH ⚠️
 *
 * These entries exist so the sermon library, filters and detail pages can be
 * reviewed with realistic content. Treat every field below as UNVERIFIED:
 *
 *  - Titles are taken from the church's own sermon artwork in
 *    /public/images/sermons, so the artwork and thumbnails are real.
 *  - Speaker is the verified General Overseer, but which messages he actually
 *    preached has NOT been confirmed.
 *  - Dates, scripture references, series names, descriptions and durations are
 *    ALL invented for layout purposes.
 *  - `videoUrl` points at the real @KGCHQ channel rather than a specific video,
 *    so no link is broken — but none of these opens the matching message.
 *
 * TO REPLACE: for each sermon confirm the title, speaker, date, scripture and
 * the exact video URL, then delete the `[Placeholder]` markers from
 * `description`. Remove any entry that does not correspond to a real message.
 */
export const sermons: Sermon[] = [
  {
    id: "placeholder-rising",
    slug: "rising",
    title: "Rising",
    speaker: churchInfo.generalOverseer.name,
    date: "2026-07-05",
    scripture: "[Placeholder reference]",
    series: "[Placeholder series]",
    description:
      "[Placeholder description — replace with a verified summary.] A message on rising from setback into the purpose God has prepared, and trusting His grace in the process.",
    thumbnail: "/images/sermons/RISING.jpg",
    platform: "youtube",
    // Channel link, not the specific message — replace with the exact video URL.
    videoUrl: sermonPlatforms.youtube.url,
    featured: true,
    duration: "[Placeholder]",
  },
  {
    id: "placeholder-overcome",
    slug: "overcome",
    title: "Overcome",
    speaker: churchInfo.generalOverseer.name,
    date: "2026-06-21",
    scripture: "[Placeholder reference]",
    series: "[Placeholder series]",
    description:
      "[Placeholder description — replace with a verified summary.] Encouragement for the believer facing opposition, and the victory available through Christ.",
    thumbnail: "/images/sermons/OVERCOME.jpg",
    platform: "youtube",
    videoUrl: sermonPlatforms.youtube.url,
    duration: "[Placeholder]",
  },
  {
    id: "placeholder-anchor-of-faith",
    slug: "anchor-of-faith",
    title: "Anchor of Faith",
    speaker: churchInfo.generalOverseer.name,
    date: "2026-06-07",
    scripture: "[Placeholder reference]",
    series: "[Placeholder series]",
    description:
      "[Placeholder description — replace with a verified summary.] On holding firm to the hope we have in Christ when circumstances are uncertain.",
    thumbnail: "/images/sermons/anchor Of Faith.jpg",
    platform: "youtube",
    videoUrl: sermonPlatforms.youtube.url,
    duration: "[Placeholder]",
  },
  {
    id: "placeholder-sacrifice",
    slug: "sacrifice",
    title: "Sacrifice",
    speaker: churchInfo.generalOverseer.name,
    date: "2026-05-24",
    scripture: "[Placeholder reference]",
    series: "[Placeholder series]",
    description:
      "[Placeholder description — replace with a verified summary.] A message on the cost of discipleship and the sufficiency of Christ's sacrifice.",
    thumbnail: "/images/sermons/SACRII.jpg",
    platform: "youtube",
    videoUrl: sermonPlatforms.youtube.url,
    duration: "[Placeholder]",
  },
  {
    id: "placeholder-achieve",
    slug: "achieve",
    title: "Achieve",
    speaker: churchInfo.generalOverseer.name,
    date: "2026-05-10",
    scripture: "[Placeholder reference]",
    series: "[Placeholder series]",
    description:
      "[Placeholder description — replace with a verified summary.] On pursuing the purpose God has given with diligence and dependence on His grace.",
    thumbnail: "/images/sermons/KGC Achieve.jpg",
    platform: "youtube",
    videoUrl: sermonPlatforms.youtube.url,
    duration: "[Placeholder]",
  },
  {
    id: "placeholder-adversity",
    slug: "adversity",
    title: "Adversity",
    speaker: churchInfo.generalOverseer.name,
    date: "2026-04-26",
    scripture: "[Placeholder reference]",
    series: "[Placeholder series]",
    description:
      "[Placeholder description — replace with a verified summary.] Standing in faith through seasons of difficulty, and the grace that sustains.",
    thumbnail: "/images/sermons/ADVER.jpg",
    platform: "youtube",
    videoUrl: sermonPlatforms.youtube.url,
    duration: "[Placeholder]",
  },
];

export const sermonSeries = Array.from(
  new Set(sermons.map((s) => s.series).filter(Boolean))
) as string[];

export const sermonSpeakers = Array.from(
  new Set(sermons.map((s) => s.speaker))
);

export const sermonYears = Array.from(
  new Set(sermons.map((s) => new Date(s.date).getFullYear().toString()))
);

export const bibleBooks = Array.from(
  new Set(sermons.map((s) => s.bibleBook).filter(Boolean))
) as string[];
