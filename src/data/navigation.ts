import type { NavLink } from "@/types";
import { sermonPlatforms } from "./sermons";

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Kingdom Grace Chapel", href: "/about" },
      { label: "Vision, Mission & Values", href: "/about/vision" },
      { label: "Church Leadership", href: "/leadership" },
    ],
  },
  {
    label: "Sermons",
    href: "/sermons",
    children: [
      { label: "Sermon Library", href: "/sermons" },
      { label: "YouTube Sermons", href: sermonPlatforms.youtube.url, external: true },
      { label: "Facebook Sermons", href: sermonPlatforms.facebook.url, external: true },
      { label: "Watch Live", href: "/watch-live" },
    ],
  },
  { label: "Giving", href: "/give" },
  { label: "Contact", href: "/contact" },
];

export const footerQuickLinks: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Ministries", href: "/ministries" },
  { label: "Branches", href: "/branches" },
  { label: "Sermons", href: "/sermons" },
  { label: "Events", href: "/events" },
  { label: "Watch Live", href: "/watch-live" },
];

export const footerSupportLinks: NavLink[] = [
  { label: "Giving", href: "/give" },
  { label: "Prayer Request", href: "/prayer-request" },
  { label: "I'm New", href: "/new-here" },
  { label: "Contact Us", href: "/contact" },
];

export const footerLegalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];
