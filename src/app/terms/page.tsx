import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { churchInfo } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and Conditions for ${churchInfo.name}.`,
};

/**
 * ⚠️ PLACEHOLDER — NOT LEGAL ADVICE — MUST BE REVIEWED BEFORE LAUNCH ⚠️
 *
 * Draft wording only, so the page is not blank. It has NOT been reviewed by
 * anyone legally qualified. The liability and giving/refund sections in
 * particular carry real legal and financial consequences and must be settled
 * by the church and its advisers, not left as drafted here.
 *
 * TO REPLACE: have these terms reviewed under Ghanaian law, align the giving
 * and refund wording with the finance office's actual policy, then remove the
 * `[Placeholder]` markers.
 */
const sections = [
  {
    title: "Acceptance of Terms",
    body: `[Placeholder — confirm before launch.] By using this website you agree to these terms. If you do not agree with them, please do not use the site. These terms apply to everyone who visits, browses or submits a form on ${churchInfo.name}'s website.`,
  },
  {
    title: "Use of Content",
    body: `[Placeholder — confirm before launch.] The text, images, sermons and other media on this site belong to ${churchInfo.name} unless stated otherwise. You are welcome to view, share and quote our content for personal, non-commercial and ministry purposes with attribution. Please do not republish, sell or alter it without written permission.`,
  },
  {
    title: "Submissions You Make",
    body: "[Placeholder — confirm before launch.] When you send a prayer request, testimony, enquiry or registration through this site, please provide accurate information. If you submit a testimony, you confirm it is your own account and you agree that the church may publish it — we will not publish a testimony without consent.",
  },
  {
    title: "Event Registration & Giving",
    body: "[PLACEHOLDER — the finance office must confirm the giving and refund policy before this page is published.] Event registrations are subject to available capacity and may be changed if a programme is rescheduled. Gifts to the church are ordinarily treated as voluntary donations rather than purchases; any refund policy must be confirmed by the finance office.",
  },
  {
    title: "Third-Party Links",
    body: "[Placeholder — confirm before launch.] This site links to and embeds third-party services, including Google Maps, YouTube and Facebook. We are not responsible for the content or practices of those services, and your use of them is governed by their own terms.",
  },
  {
    title: "Limitation of Liability",
    body: "[PLACEHOLDER — this section must be reviewed by a legal adviser before publication.] This website and its content are provided as they are. We take care to keep information accurate and current, but we cannot guarantee it is free of error or always available.",
  },
  {
    title: "Changes to These Terms",
    body: "[Placeholder — confirm before launch.] We may update these terms from time to time. Any change will be published on this page with a revised date above, and continuing to use the site means you accept the updated terms.",
  },
  {
    title: "Governing Law",
    body: `[PLACEHOLDER — confirm the governing jurisdiction with a legal adviser.] These terms are intended to be governed by the laws of ${churchInfo.country}.`,
  },
  {
    title: "Contact Us",
    body: `If you have questions about these terms, please contact us at ${churchInfo.contact.email}.`,
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms and Conditions"
        description="[Placeholder — this page must be reviewed and completed with verified, legally accurate content before launch.]"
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
          {/* Deliberately left as a placeholder: printing a real date here
              would imply this text had been reviewed and approved on that
              date. Set it when the reviewed version is published. */}
          <p className="text-xs text-text-muted">
            Last updated: [Placeholder — set this date when the reviewed
            version is published]
          </p>
        </div>
      </Reveal>
    </>
  );
}
