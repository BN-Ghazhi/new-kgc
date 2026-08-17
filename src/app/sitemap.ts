import type { MetadataRoute } from "next";
import { ministries } from "@/data/ministries";
import { branches } from "@/data/branches";
import { sermons } from "@/data/sermons";
import { events } from "@/data/events";

const siteUrl = "https://www.kingdomgracechapel.org";

const staticRoutes = [
  "",
  "/about",
  "/about/vision",
  "/leadership",
  "/ministries",
  "/branches",
  "/sermons",
  "/events",
  "/watch-live",
  "/give",
  "/prayer-request",
  "/testimonies",
  "/new-here",
  "/membership",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  const ministryEntries: MetadataRoute.Sitemap = ministries.map((m) => ({
    url: `${siteUrl}/ministries/${m.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const branchEntries: MetadataRoute.Sitemap = branches.map((b) => ({
    url: `${siteUrl}/branches/${b.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const sermonEntries: MetadataRoute.Sitemap = sermons.map((s) => ({
    url: `${siteUrl}/sermons/${s.slug}`,
    lastModified: new Date(s.date),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  const eventEntries: MetadataRoute.Sitemap = events.map((e) => ({
    url: `${siteUrl}/events/${e.slug}`,
    lastModified: new Date(e.startDate),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [
    ...staticEntries,
    ...ministryEntries,
    ...branchEntries,
    ...sermonEntries,
    ...eventEntries,
  ];
}
