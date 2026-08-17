import Image from "next/image";
import Link from "next/link";
import { MapPin, Mail, Phone, Navigation } from "lucide-react";
import { churchInfo } from "@/data/site";
import { branches } from "@/data/branches";
import {
  footerQuickLinks,
  footerSupportLinks,
  footerLegalLinks,
} from "@/data/navigation";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const headquarters = branches.find((b) => b.isHeadquarters);

  return (
    /* Flat primary-dark rather than `.surface-deep`: the footer is the page's
       base layer, and giving it the same gradient as the content sections
       above made the two blur together. */
    <footer className="bg-primary-dark text-white">
      <div className="h-1 bg-secondary" />
      <div className="container-app grid gap-12 sm:grid-cols-2 lg:grid-cols-5 py-16">
        <div>
          <div className="flex items-center gap-3">
            <span className="relative h-12 w-12 shrink-0">
              <Image
                src={churchInfo.logo}
                alt="Kingdom Grace Chapel official logo"
                fill
                sizes="48px"
                className="object-contain"
              />
            </span>
            <div>
              <span className="block font-display text-lg">{churchInfo.name}</span>
              <span className="block text-xs uppercase tracking-[0.15em] text-secondary-light">
                {churchInfo.slogan}
              </span>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            {churchInfo.name} exists to win souls, transform lives and raise
            responsible citizens and transformational ambassadors through the
            Gospel of Grace.
          </p>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-secondary">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {footerQuickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-secondary">
            Support
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {footerSupportLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-secondary">
            Contact Info
          </h3>
          <div className="mt-4 space-y-3 text-sm text-white/75">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden />
              {churchInfo.headquarters.address}
            </p>
            {headquarters?.googleMaps ? (
              <a
                href={headquarters.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white"
              >
                <Navigation className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
                GPS: {churchInfo.contact.gpsCode}
              </a>
            ) : (
              <p className="flex items-center gap-2">
                <Navigation className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
                GPS: {churchInfo.contact.gpsCode}
              </p>
            )}
            <a
              href={churchInfo.contact.phoneLink}
              className="flex items-center gap-2 hover:text-white"
            >
              <Phone className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
              {churchInfo.contact.phone}
            </a>
            <a
              href={churchInfo.contact.emailLink}
              className="flex items-start gap-2 hover:text-white"
            >
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden />
              {/* The address is a single unbreakable token and the footer
                  column is only ~200px at lg, so it must be allowed to
                  break mid-word rather than overflow the column. */}
              <span className="min-w-0 break-all">{churchInfo.contact.email}</span>
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-secondary">
            Follow Us
          </h3>
          <SocialLinks links={churchInfo.social} className="mt-4" />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-app flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {churchInfo.name}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {footerLegalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
            <span className="font-signature text-base italic text-secondary-light">
              {churchInfo.slogan}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
