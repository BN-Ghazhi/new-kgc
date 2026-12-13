import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { churchInfo } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and Conditions for ${churchInfo.name}.`,
};

/**
 * Plain-language terms for a church website. No refund policy is stated
 * yet; add one only once the finance office has set it. Have the whole page
 * checked by an adviser when convenient.
 */
const LAST_UPDATED = "13 December 2026";

const sections = [
  {
    title: "About These Terms",
    body: `These terms apply to everyone who visits or uses ${churchInfo.name}'s website. By using the site you agree to them. If you do not agree, please do not use the site.`,
  },
  {
    title: "Use of Our Content",
    body: `The text, photographs, sermons and other media on this site belong to ${churchInfo.name} unless stated otherwise. You are welcome to view, share and quote them for personal, non-commercial and ministry purposes, as long as you name the church as the source. Please do not sell, alter or republish them in full without our written permission.`,
  },
  {
    title: "Information You Send Us",
    body: "When you use any form on this site, please give accurate information and only send details about yourself, or about someone else with their permission. Do not send anything unlawful, abusive or misleading. Some forms finish by opening WhatsApp; your message is only sent when you press send there.",
  },
  {
    title: "Testimonies",
    body: "If you submit a testimony, you confirm that it is your own account and true to the best of your knowledge. We only publish a testimony when you have ticked the box giving permission. We may shorten or lightly edit it for length and clarity without changing its meaning, and we will remove it if you ask us to.",
  },
  {
    title: "Event Registration",
    body: "Registering for an event reserves a place but does not guarantee one; places depend on available space. Dates, times, venues and speakers may change, and we will do our best to let registered guests know.",
  },
  {
    title: "Giving",
    body: "Gifts to the church are voluntary donations, not payments for goods or services. Always check the details before you send a gift, and contact us if you are unsure.",
  },
  {
    title: "Other Websites and Services",
    body: "This site links to and uses other services, including WhatsApp, Google Maps, YouTube and Facebook. We are not responsible for their content or how they work, and your use of them is covered by their own terms.",
  },
  {
    title: "Accuracy and Availability",
    body: "We work to keep the information on this site accurate and up to date, but we cannot promise it is always complete, correct or available. Service times and event details can change, so please contact us if you need to be sure. As far as the law allows, we are not responsible for any loss that comes from relying on the site.",
  },
  {
    title: "Changes to These Terms",
    body: "We may update these terms from time to time. The date below shows when they last changed.",
  },
  {
    title: "Governing Law",
    body: `These terms are governed by the laws of ${churchInfo.country}. This does not take away any rights you have under the law of the country where you live.`,
  },
  {
    title: "Contact Us",
    body: `Questions about these terms can be sent to ${churchInfo.contact.email} or ${churchInfo.contact.phone}.`,
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms and Conditions"
        description="The terms for using our website."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
      />
      <Reveal as="section" className="py-20 sm:py-28">
        <div className="container-app max-w-3xl space-y-10">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-display text-xl text-primary-dark">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{s.body}</p>
            </div>
          ))}
          <p className="text-xs text-text-muted">Last updated: {LAST_UPDATED}</p>
        </div>
      </Reveal>
    </>
  );
}
