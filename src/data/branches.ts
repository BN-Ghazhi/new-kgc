import type { Branch } from "@/types";
import { churchInfo } from "./site";

/**
 * OFFICIAL BRANCH DIRECTORY for Kingdom Grace Chapel.
 *
 * Verified for every branch: name, display name, area, city, region,
 * headquarters status, branch pastor, and Google Maps link (where
 * supplied).
 *
 * CONTACT: every branch uses the church's main email
 * (churchInfo.contact.email). The Ghana branches use the main church phone
 * line; the UK branch uses its own UK numbers from its published banner.
 *
 * INTRODUCTIONS (`description`) are written only from the verified facts
 * above (location and pastor). Still outstanding for some branches:
 * street address, map link and photography; these stay `null` / placeholder
 * until the church supplies verified details.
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
      "Weija Headquarters is the home of Kingdom Grace Chapel and the base of the church's leadership. Under the Founder and General Overseer, Bishop-Elect Dr. Seth Nana Opoku, with Rev. Matthew Frimpong as resident branch pastor, it is a place of worship, prayer and the teaching of God's Word. You are welcome to join us.",
    address: churchInfo.headquarters.address,
    isPlaceholderAddress: false,
    phone: churchInfo.contact.phone,
    email: churchInfo.contact.email,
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
    description:
      "The Osu Branch of Kingdom Grace Chapel serves the Osu community in Accra under the leadership of Pas. George Akuamua. It is a family of believers gathered for worship, prayer and the teaching of God's Word. You are welcome to join us.",
    address: null,
    isPlaceholderAddress: true,
    phone: churchInfo.contact.phone,
    email: churchInfo.contact.email,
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
    description:
      "The Kaneshie Mataheko Branch of Kingdom Grace Chapel serves the Kaneshie Mataheko community in Accra under the leadership of Pas. Seth Dumeloameo. It is a family of believers gathered for worship, prayer and the teaching of God's Word. You are welcome to join us.",
    address: null,
    isPlaceholderAddress: true,
    phone: churchInfo.contact.phone,
    email: churchInfo.contact.email,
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
    description:
      "The Kwabenya Branch of Kingdom Grace Chapel, located at Abuom Top, serves the Kwabenya community in Accra under the leadership of Pas. Praise Opoku. It is a family of believers gathered for worship, prayer and the teaching of God's Word. You are welcome to join us.",
    address: null,
    isPlaceholderAddress: true,
    phone: churchInfo.contact.phone,
    email: churchInfo.contact.email,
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
    description:
      "The La Branch of Kingdom Grace Chapel serves the La community in Accra under the leadership of Pas. Emmanuel K. Agyin. It is a family of believers gathered for worship, prayer and the teaching of God's Word. You are welcome to join us.",
    address: null,
    isPlaceholderAddress: true,
    phone: churchInfo.contact.phone,
    email: churchInfo.contact.email,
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
    description:
      "The Nungua Branch of Kingdom Grace Chapel serves the Nungua community in Accra under the leadership of Proph. Patrick Josiah. It is a family of believers gathered for worship, prayer and the teaching of God's Word. You are welcome to join us.",
    address: null,
    isPlaceholderAddress: true,
    phone: churchInfo.contact.phone,
    email: churchInfo.contact.email,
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
    description:
      "The Kasoa Buduburam Branch of Kingdom Grace Chapel serves Buduburam and the wider Kasoa area in the Central Region under the leadership of Pas. Samuel Asafo. It is a family of believers gathered for worship, prayer and the teaching of God's Word. You are welcome to join us.",
    address: null,
    isPlaceholderAddress: true,
    phone: churchInfo.contact.phone,
    email: churchInfo.contact.email,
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
  {
    id: "uk-andover",
    slug: "united-kingdom",
    name: "United Kingdom Branch",
    displayName: "United Kingdom Branch",
    area: "Andover",
    city: "Hampshire",
    region: "United Kingdom",
    isHeadquarters: false,
    description:
      "The United Kingdom Branch of Kingdom Grace Chapel meets at King Arthur's Hall in Andover, Hampshire, under the leadership of Rev. Samuel Antwi. It brings the church's ministry of grace to the UK, with worship, prayer and the teaching of God's Word every Sunday. You are welcome to join us.",
    // Details below are taken from the branch's own published banner.
    address: "King Arthur's Hall, Andover, Hampshire SP10 4BS, United Kingdom",
    isPlaceholderAddress: false,
    phone: "07368 973175 / 07863 500428",
    email: churchInfo.contact.email,
    pastorSlug: "rev-samuel-antwi",
    serviceTimes: [
      {
        id: "uk-sunday-service",
        name: "Sunday Service",
        day: "Sunday",
        time: "9:30 AM – 11:30 AM",
        displayTime: "9:30 AM – 11:30 AM",
        startTime: "09:30",
        endTime: "11:30",
        sortOrder: 1,
      },
    ],
    googleMaps: null,
    // Real photograph of the branch venue, supplied by the church.
    image: "/images/branches/uk-andover-branch.jpg",
    gallery: ["/images/branches/uk-andover-branch.jpg"],
    mapEmbedPlaceholder: true,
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
