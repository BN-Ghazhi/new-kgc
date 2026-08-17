import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { churchInfo } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${churchInfo.name}.`,
};

/**
 * ⚠️ PLACEHOLDER — NOT LEGAL ADVICE — MUST BE REVIEWED BEFORE LAUNCH ⚠️
 *
 * This is draft wording only, written to describe what the site currently
 * does so the page is not blank. It has NOT been reviewed by anyone
 * legally qualified and is not a compliant privacy policy.
 *
 * Note it deliberately does NOT claim submissions are stored or emailed:
 * the server actions in src/lib/actions.ts are still mocks that only log to
 * the console. Once a real integration (Formspree / Resend / Supabase /
 * Firebase) is connected, this policy MUST be updated to name that
 * processor, state where data is held, and give a retention period.
 *
 * TO REPLACE: have this reviewed against Ghana's Data Protection Act, 2012
 * (Act 843) — and GDPR if the church receives visitors from the EU/UK —
 * then remove the `[Placeholder]` markers.
 */
const sections = [
  {
    title: "Information We Collect",
    body: "[Placeholder — confirm before launch.] This website collects only the information you choose to enter into its forms. Depending on the form, that may include your name, email address, telephone number, branch or location, and the content of a message, prayer request, testimony, event registration or membership enquiry.",
  },
  {
    title: "How We Use Your Information",
    body: "[Placeholder — confirm before launch.] Information you submit is used solely to respond to you and to carry out what you asked for — replying to an enquiry, praying over a request, processing an event registration, or following up a membership application. We do not sell your information, and we do not use it for advertising.",
  },
  {
    title: "Cookies",
    body: "[Placeholder — confirm before launch.] This site uses a cookie to remember that you have dismissed the cookie notice, so it is not shown on every visit. If analytics or embedded media are added later, this section must be updated to describe the cookies they set.",
  },
  {
    title: "Third-Party Services",
    body: "[Placeholder — confirm before launch.] Some pages embed content from third parties, including Google Maps for our location and YouTube or Facebook for sermon media. When that content loads, those providers may receive your IP address and set their own cookies under their own privacy policies. We do not control those policies.",
  },
  {
    title: "Data Sharing",
    body: "[Placeholder — confirm before launch.] We do not sell or rent your information. It is seen only by the church staff and volunteers who need it to respond to you, and it is shared outside the church only where we are legally required to do so.",
  },
  {
    title: "Data Retention",
    body: "[PLACEHOLDER — a retention period must be decided by church leadership and stated here.] We keep submitted information only as long as needed for the purpose you gave it.",
  },
  {
    title: "Your Rights",
    body: `[Placeholder — confirm before launch.] You may ask what information we hold about you, ask us to correct it, or ask us to delete it. To make any of these requests, email ${churchInfo.contact.email} and we will respond as soon as we reasonably can.`,
  },
  {
    title: "Children's Privacy",
    body: "[Placeholder — confirm before launch.] This website is not directed at children, and we do not knowingly collect information from a child through it. Where a parent registers a child for a church programme, that information is provided by the parent.",
  },
  {
    title: "Changes to This Policy",
    body: "[Placeholder — confirm before launch.] We may update this policy from time to time. Any change will be published on this page with a revised date above.",
  },
  {
    title: "Contact Us",
    body: `If you have questions about this policy, please contact us at ${churchInfo.contact.email}.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        description="[Placeholder — this page must be reviewed and completed with verified, legally accurate content before launch.]"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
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
