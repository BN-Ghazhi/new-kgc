import { churchInfo } from "@/data/site";
import { sermonPlatforms } from "@/data/sermons";
import type { ChurchEvent, Sermon, Branch, Leader } from "@/types";

const siteUrl = "https://www.kingdomgracechapel.org";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Church",
    name: churchInfo.name,
    alternateName: churchInfo.shortName,
    slogan: churchInfo.slogan,
    url: siteUrl,
    logo: `${siteUrl}${churchInfo.logo}`,
    image: `${siteUrl}${churchInfo.logo}`,
    telephone: churchInfo.contact.phone,
    email: churchInfo.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: churchInfo.headquarters.address,
      addressCountry: churchInfo.country,
    },
    sameAs: Array.from(
      new Set([
        ...churchInfo.social.map((s) => s.url),
        sermonPlatforms.youtube.url,
        sermonPlatforms.facebook.url,
      ])
    ),
  };
}

export function eventSchema(event: ChurchEvent) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    // ISO 8601 allows a bare "YYYY-MM", which schema.org accepts. For a
    // month-precision event that is emitted instead of the placeholder day, so
    // search engines aren't told a specific date we haven't confirmed.
    startDate:
      event.datePrecision === "month"
        ? event.startDate.slice(0, 7)
        : event.startDate,
    ...(event.datePrecision === "month"
      ? {}
      : { endDate: event.endDate ?? event.startDate }),
    // Absolute URLs, as schema.org requires. Google uses these for Event rich
    // results, so the lead image and any gallery photographs are all listed.
    image: [event.image, ...(event.gallery ?? [])].map((src) => `${siteUrl}${src}`),
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: event.venue,
    },
    description: event.description,
    organizer: {
      "@type": "Organization",
      name: churchInfo.name,
      url: siteUrl,
    },
  };
}

export function sermonSchema(sermon: Sermon) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: sermon.title,
    description: sermon.description,
    uploadDate: sermon.date,
    thumbnailUrl: `${siteUrl}${sermon.thumbnail}`,
    publisher: {
      "@type": "Organization",
      name: churchInfo.name,
    },
  };
}

const SCHEMA_DAY_OF_WEEK: Record<string, string> = {
  sunday: "https://schema.org/Sunday",
  monday: "https://schema.org/Monday",
  tuesday: "https://schema.org/Tuesday",
  wednesday: "https://schema.org/Wednesday",
  thursday: "https://schema.org/Thursday",
  friday: "https://schema.org/Friday",
  saturday: "https://schema.org/Saturday",
};

export function branchSchema(branch: Branch) {
  const openingHoursSpecification = branch.serviceTimes
    .filter((s) => s.startTime && s.endTime)
    .map((s) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: SCHEMA_DAY_OF_WEEK[s.day.toLowerCase()] ?? s.day,
      opens: s.startTime,
      closes: s.endTime,
      description: s.name,
    }));

  return {
    "@context": "https://schema.org",
    "@type": "Church",
    name: branch.displayName,
    parentOrganization: {
      "@type": "Church",
      name: churchInfo.name,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: branch.city,
      addressRegion: branch.region,
      ...(branch.address ? { streetAddress: branch.address } : {}),
    },
    ...(branch.googleMaps ? { hasMap: branch.googleMaps } : {}),
    // Emitted only for branches whose coordinates came from their official
    // Google Maps listing — never approximated from an area name.
    ...(branch.latitude !== undefined && branch.longitude !== undefined
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: branch.latitude,
            longitude: branch.longitude,
          },
        }
      : {}),
    ...(openingHoursSpecification.length > 0 ? { openingHoursSpecification } : {}),
  };
}

export function personSchema(leader: Leader) {
  const facebook = leader.social?.find((s) => s.platform === "facebook");
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: leader.name,
    jobTitle: leader.position,
    ...(leader.title ? { honorificPrefix: leader.title } : {}),
    affiliation: {
      "@type": "Church",
      name: churchInfo.name,
    },
    ...(leader.education ? { alumniOf: leader.education } : {}),
    ...(facebook ? { sameAs: [facebook.url] } : {}),
    ...(leader.imageAlt
      ? { image: `${siteUrl}${leader.photo}`, description: leader.imageAlt }
      : {}),
  };
}
