import type { Metadata } from "next";
import { HandHeart, Phone, Mail } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import PrayerForm from "@/components/forms/PrayerForm";
import { churchInfo } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Prayer Request",
  description: "Submit a prayer request to Kingdom Grace Chapel.",
};

export default function PrayerRequestPage() {
  return (
    <>
      <PageHero
        eyebrow="We're Here for You"
        title="Submit a Prayer Request"
        description="No request is too big or too small. Our prayer team would be honoured to stand with you in faith."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Prayer Request" }]}
      />

      <Reveal as="section" className="py-20 sm:py-28">
        <div className="container-app max-w-2xl">
          <div className="mb-8 flex items-start gap-3 rounded-card border border-grey-light bg-background-soft p-5">
            <HandHeart className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
            <p className="text-sm text-text-muted">
              Your request is sent to our prayer team on WhatsApp. When you
              submit, WhatsApp opens with your request ready — just press
              send. You may mark it as confidential, and it will only be seen
              by our dedicated prayer team.
            </p>
          </div>
          <PrayerForm />

          <div className="mt-8 flex flex-col gap-2 border-t border-grey-light pt-6 text-sm text-text-muted sm:flex-row sm:items-center sm:gap-6">
            <span>Prefer to reach us directly?</span>
            <a href={churchInfo.contact.phoneLink} className="flex items-center gap-1.5 text-primary hover:text-secondary">
              <Phone className="h-4 w-4" aria-hidden /> {churchInfo.contact.phone}
            </a>
            <a href={churchInfo.contact.emailLink} className="flex items-center gap-1.5 text-primary hover:text-secondary">
              <Mail className="h-4 w-4" aria-hidden /> {churchInfo.contact.email}
            </a>
          </div>
        </div>
      </Reveal>
    </>
  );
}
