import type { Branch } from "@/types";
import { churchInfo } from "./site";

/**
 * OFFICIAL BRANCH DIRECTORY for Kingdom Grace Chapel.
 *
 * Verified for every branch: name, display name, area, city, region,
 * headquarters status, branch pastor, and Google Maps link (where
 * supplied).
 *
 * NOT invented for branches other than the headquarters: service times,
 * phone, email, street address, description, and photography. These stay
 * as `null` / empty / clearly labelled placeholders until the church
 * supplies verified details — the UI renders "to be confirmed" copy for
 * these rather than guessing.
 *
 * BRANCH PASTORS
 * --------------
 * Every branch is led by a resident branch pastor, and each pastor's name
 * has now been supplied by the church, so every branch carries a
 * `pastorSlug` pointing at its leader in `data/leadership.ts`. Their
 * photographs and biographies are still outstanding — those entries are
 * flagged `isPlaceholderBio: true` there, not here.
 *
 * The headquarters is led by the Founder and General Overseer,
 * Bishop-Elect Dr. Seth Nana Opoku, with Rev. Matthew Frimpong as its
 * resident branch pastor.
 */
export const branches: Branch[] = [
  {
    id: "weija",
    slug: "weija-headquarters",
    name: "Weija Branch",
    displayName: "Weija Headquarters",
    area: "Weija",
    city: "Accra",
    region: "Greater Accra",
    isHeadquarters: true,
    description:
      "The headquarters of Kingdom Grace Chapel, where the church's leadership is based.",
    address: churchInfo.headquarters.address,
    isPlaceholderAddress: false,
    // The church's main published line — not yet confirmed as this specific branch's direct line.
    phone: null,
    email: null,
    pastorSlug: "bishop-elect-dr-seth-nana-opoku",
    serviceTimes: churchInfo.serviceTimes,
    googleMaps: "https://maps.app.goo.gl/rQaVQi9pZrZevNnX9",
    image: "/images/branches/branch-1.svg",
    gallery: ["/images/branches/branch-1.svg"],
    mapEmbedPlaceholder: false,
    latitude: 5.5708486,
    longitude: -0.3419578,
  },
  {
    id: "osu",
    slug: "osu",
    name: "Osu Branch",
    displayName: "Osu Branch",
    area: "Osu",
    city: "Accra",
    region: "Greater Accra",
    isHeadquarters: false,
    address: null,
    isPlaceholderAddress: true,
    phone: null,
    email: null,
    pastorSlug: "pas-george-akuamua",
    serviceTimes: [
      {
        id: "osu-sunday-grace-touch",
        name: "Grace Touch Service",
        day: "Sunday",
        time: "8:00 AM – 11:30 AM",
        displayTime: "8:00 AM – 11:30 AM",
        startTime: "08:00",
        endTime: "11:30",
        sortOrder: 1,
      },
      {
        id: "osu-tuesday-prayer-deliverance",
        name: "Prayer & Deliverance Service",
        day: "Tuesday",
        time: "7:00 PM – 9:00 PM",
        displayTime: "7:00 PM – 9:00 PM",
        startTime: "19:00",
        endTime: "21:00",
        sortOrder: 3,
      },
    ],
    googleMaps:
      "https://maps.app.goo.gl/xp6asxqiDW3rjgSc9",
    image: "/images/branches/branch-2.svg",
    gallery: ["/images/branches/branch-2.svg"],
    mapEmbedPlaceholder: false,
    latitude: 5.5553363,
    longitude: -0.1829524,
  },
  {
    id: "kaneshie-mataheko",
    slug: "kaneshie-mataheko",
    name: "Kaneshie Mataheko Branch",
    displayName: "Kaneshie Mataheko Branch",
    area: "Kaneshie Mataheko",
    city: "Accra",
    region: "Greater Accra",
    isHeadquarters: false,
    address: null,
    isPlaceholderAddress: true,
    phone: null,
    email: null,
    pastorSlug: "pas-seth-dumeloameo",
    serviceTimes: [
      {
        id: "kaneshie-sunday-grace-touch",
        name: "Grace Touch Service",
        day: "Sunday",
        time: "8:00 AM – 11:30 AM",
        displayTime: "8:00 AM – 11:30 AM",
        startTime: "08:00",
        endTime: "11:30",
        sortOrder: 1,
      },
      {
        id: "kaneshie-wednesday-prayer-deliverance",
        name: "Prayer & Deliverance Service",
        day: "Wednesday",
        time: "7:00 PM – 9:00 PM",
        displayTime: "7:00 PM – 9:00 PM",
        startTime: "19:00",
        endTime: "21:00",
        sortOrder: 4,
      },
    ],
    googleMaps: "https://maps.app.goo.gl/SXUYLt6vSvK53VFr8",
    // Real photograph of the branch building, supplied by the church.
    image: "/images/branches/kaneshie-mataheko-branch.png",
    gallery: ["/images/branches/kaneshie-mataheko-branch.png"],
    mapEmbedPlaceholder: true,
  },
  {
    id: "kwabenya",
    slug: "kwabenya",
    name: "Kwabenya Branch",
    displayName: "Kwabenya Branch",
    area: "Abuom Top",
    city: "Accra",
    region: "Greater Accra",
    isHeadquarters: false,
    address: null,
    isPlaceholderAddress: true,
    phone: null,
    email: null,
    pastorSlug: "pas-praise-opoku",
    serviceTimes: [
      {
        id: "kwabenya-sunday-grace-touch",
        name: "Grace Touch Service",
        day: "Sunday",
        time: "8:00 AM – 11:30 AM",
        displayTime: "8:00 AM – 11:30 AM",
        startTime: "08:00",
        endTime: "11:30",
        sortOrder: 1,
      },
      {
        id: "kwabenya-thursday-prayer-deliverance",
        name: "Prayer & Deliverance Service",
        day: "Thursday",
        time: "7:00 PM – 9:00 PM",
        displayTime: "7:00 PM – 9:00 PM",
        startTime: "19:00",
        endTime: "21:00",
        sortOrder: 5,
      },
    ],
    // Not yet available — do not generate a fake map link.
    googleMaps: null,
    image: "/images/branches/branch-4.svg",
    gallery: ["/images/branches/branch-4.svg"],
    mapEmbedPlaceholder: true,
  },
  {
    id: "la",
    slug: "la",
    name: "La Branch",
    displayName: "La Branch",
    area: "La",
    city: "Accra",
    region: "Greater Accra",
    isHeadquarters: false,
    address: null,
    isPlaceholderAddress: true,
    phone: null,
    email: null,
    pastorSlug: "pas-emmanuel-k-agyin",
    serviceTimes: [
      {
        id: "la-sunday-grace-touch",
        name: "Grace Touch Service",
        day: "Sunday",
        time: "8:00 AM – 11:30 AM",
        displayTime: "8:00 AM – 11:30 AM",
        startTime: "08:00",
        endTime: "11:30",
        sortOrder: 1,
      },
      {
        id: "la-friday-prayer-deliverance",
        name: "Prayer & Deliverance Service",
        day: "Friday",
        time: "7:00 PM – 9:00 PM",
        displayTime: "7:00 PM – 9:00 PM",
        startTime: "19:00",
        endTime: "21:00",
        sortOrder: 5,
      },
    ],
    googleMaps: "https://maps.app.goo.gl/7rXuSbZg76K8hukh9",
    image: "/images/branches/branch-1.svg",
    gallery: ["/images/branches/branch-1.svg"],
    mapEmbedPlaceholder: false,
    latitude: 5.5707795,
    longitude: -0.1554774,
  },
  {
    id: "nungua",
    slug: "nungua",
    name: "Nungua Branch",
    displayName: "Nungua Branch",
    area: "Nungua",
    city: "Accra",
    region: "Greater Accra",
    isHeadquarters: false,
    address: null,
    isPlaceholderAddress: true,
    phone: null,
    email: null,
    pastorSlug: "proph-patrick-josiah",
    serviceTimes: [
      {
        id: "nungua-sunday-grace-touch",
        name: "Grace Touch Service",
        day: "Sunday",
        time: "8:00 AM – 11:30 AM",
        displayTime: "8:00 AM – 11:30 AM",
        startTime: "08:00",
        endTime: "11:30",
        sortOrder: 1,
      },
      {
        id: "nungua-friday-prayer-deliverance",
        name: "Prayer & Deliverance Service",
        day: "Friday",
        time: "7:00 PM – 9:00 PM",
        displayTime: "7:00 PM – 9:00 PM",
        startTime: "19:00",
        endTime: "21:00",
        sortOrder: 5,
      },
    ],
    googleMaps:
      "https://maps.app.goo.gl/6gSDGx89D3eABaPx8",
    // Real photograph of the branch building, supplied by the church.
    image: "/images/branches/nungua-branch.png",
    gallery: ["/images/branches/nungua-branch.png"],
    mapEmbedPlaceholder: false,
    latitude: 5.5923619,
    longitude: -0.0837636,
  },
  {
    id: "kasoa-buduburam",
    slug: "kasoa-buduburam",
    name: "Kasoa Buduburam Branch",
    displayName: "Kasoa Buduburam Branch",
    area: "Buduburam",
    city: "Kasoa",
    region: "Central Region",
    isHeadquarters: false,
    address: null,
    isPlaceholderAddress: true,
    phone: null,
    email: null,
    pastorSlug: "pas-samuel-asafo",
    serviceTimes: [
      {
        id: "kasoa-sunday-grace-touch",
        name: "Grace Touch Service",
        day: "Sunday",
        time: "8:00 AM – 11:30 AM",
        displayTime: "8:00 AM – 11:30 AM",
        startTime: "08:00",
        endTime: "11:30",
        sortOrder: 1,
      },
      {
        id: "kasoa-friday-prayer-deliverance",
        name: "Prayer & Deliverance Service",
        day: "Friday",
        time: "7:00 PM – 9:00 PM",
        displayTime: "7:00 PM – 9:00 PM",
        startTime: "19:00",
        endTime: "21:00",
        sortOrder: 5,
      },
    ],
    googleMaps:
      "https://maps.app.goo.gl/hxohB1dmTu4jNNUn7",
    // Real photograph of the branch building, supplied by the church.
    image: "/images/branches/kasoa-buduburam-branch.png",
    gallery: ["/images/branches/kasoa-buduburam-branch.png"],
    mapEmbedPlaceholder: false,
    latitude: 5.4974199,
    longitude: -0.4803116,
  },
];

/** Distinct regions, derived from the data above. */
export const regions = Array.from(new Set(branches.map((b) => b.region)));

/** Slugs to feature in the curated homepage branch preview. */
export const homepagePreviewSlugs = ["weija-headquarters", "osu", "kaneshie-mataheko", "la"];

export type BranchFilterValue = "" | "headquarters" | (string & {});

/** Options for the branch directory filter: All Branches, Headquarters, then each region. */
export const branchFilterOptions: { label: string; value: BranchFilterValue }[] = [
  { label: "Headquarters", value: "headquarters" },
  ...regions.map((r) => ({ label: r, value: r })),
];

/** Shared filter predicate used by the branch directory and homepage preview. */
export function matchesBranchFilter(branch: Branch, filter: BranchFilterValue) {
  if (!filter) return true;
  if (filter === "headquarters") return branch.isHeadquarters;
  return branch.region === filter;
}
