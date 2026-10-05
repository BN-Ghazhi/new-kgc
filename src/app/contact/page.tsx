import type { Metadata } from "next";
import { MapPin, Phone, Mail, Navigation, MessageCircle } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/forms/ContactForm";
import SocialLinks from "@/components/layout/SocialLinks";
import { churchInfo, instagramHandle } from "@/data/site";
import { branches } from "@/data/branches";
import { getMapEmbedUrl } from "@/lib/utils";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${churchInfo.name} — ${churchInfo.slogan}.`,
};

export default function ContactPage() {
  const headquarters = branches.find((b) => b.isHeadquarters);

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Us"
        description="We'd love to hear from you. Reach out with any questions."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <Reveal as="section" className="py-20 sm:py-28">
        <div className="container-app grid gap-16 lg:grid-cols-3">
          <div className="space-y-6">
            <div className="rounded-card border border-grey-light bg-background-soft p-6">
              <h3 className="font-display text-lg text-primary-dark">
                Get in Touch
              </h3>
              <div className="mt-4 space-y-3 text-sm text-text-muted">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {churchInfo.headquarters.address}
                </p>
                {headquarters?.googleMaps ? (
                  <a
                    href={headquarters.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-primary"
                  >
                    <Navigation className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                    GPS: {churchInfo.contact.gpsCode}
                  </a>
                ) : (
                  <p className="flex items-center gap-2">
                    <Navigation className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                    GPS: {churchInfo.contact.gpsCode}
                  </p>
                )}
                <a
                  href={churchInfo.contact.phoneLink}
                  className="flex items-center gap-2 hover:text-primary"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {churchInfo.contact.phone}
                </a>
                <a
                  href={churchInfo.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-primary"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  WhatsApp: {churchInfo.contact.whatsapp}
                </a>
                <a
                  href={churchInfo.contact.emailLink}
                  className="flex items-start gap-2 hover:text-primary"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <span className="min-w-0 break-all">{churchInfo.contact.email}</span>
                </a>
              </div>
            </div>
            <div className="rounded-card border border-grey-light bg-white p-6">
              <h3 className="font-display text-lg text-primary-dark">
                Follow Us
              </h3>
              <SocialLinks links={churchInfo.social} className="mt-4" variant="light" />
              <p className="mt-3 text-xs text-text-muted">
                Instagram: {instagramHandle}
              </p>
            </div>
            <div className="overflow-hidden rounded-card border border-grey-light">
              <iframe
                title={`Map of ${churchInfo.headquarters.address}`}
                src={getMapEmbedUrl(churchInfo.headquarters.address, 15)}
                className="aspect-square w-full rounded-card"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-card border border-grey-light bg-white p-6 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </Reveal>
    </>
  );
}
