import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { churchInfo } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${churchInfo.name}.`,
};

/**
 * Describes what the site actually does with data. Keep it in step with
 * src/lib/actions.ts, src/lib/sheets.ts and the forms: if a form starts
 * sending data somewhere new, update "Where Your Information Goes".
 *
 * Written in plain terms against Ghana's Data Protection Act, 2012 (Act 843)
 * and, for UK visitors, UK GDPR. It is not a substitute for legal advice;
 * have it checked by an adviser when convenient.
 */
const LAST_UPDATED = "13 December 2026";

const sections = [
  {
    title: "Who We Are",
    body: `This website is run by ${churchInfo.name}, headquartered at Weija, Accra, Ghana, with branches in Ghana and the United Kingdom. In this policy, "we" and "us" mean the church. We are responsible for the information you send us through this site.`,
  },
  {
    title: "Information We Collect",
    body: "We only collect what you choose to type into our forms. Depending on the form, that may include your name, phone number, email address, date of birth, gender, home address, preferred branch, the ministries you are interested in, and the content of a message, prayer request, testimony or event registration. We do not ask for payment details on this site.",
  },
  {
    title: "Where Your Information Goes",
    body: "Prayer requests are sent by WhatsApp: when you submit, WhatsApp opens with your request written out, and it is only sent when you press send. Contact messages, event registrations, membership forms, ministry sign-ups and testimonies are saved to a Google Sheet held in the church's own Google account; if that is unavailable, the form opens WhatsApp in the same way instead. Messages sent by WhatsApp are also handled under WhatsApp's own privacy policy, and information in our Google Sheet is stored by Google on our behalf.",
  },
  {
    title: "How We Use Your Information",
    body: "We use your information only to do what you asked: to reply to your message, pray over your request, register you for an event, follow up your membership or ministry sign-up, and, where you have given permission, publish your testimony. We do not sell your information, and we do not use it for advertising.",
  },
  {
    title: "Prayer Requests and Testimonies",
    body: "Requests marked confidential are seen only by our prayer team. A testimony is only published if you tick the box giving permission, and we will leave your name off if you ask to remain anonymous.",
  },
  {
    title: "Who Can See It",
    body: "Your information is seen only by the church staff, pastors and volunteers who need it to respond to you. We do not share it outside the church unless the law requires us to.",
  },
  {
    title: "How Long We Keep It",
    body: "Contact messages and prayer requests: up to 12 months. Event registrations: up to 12 months after the event. Ministry sign-ups and membership records: for as long as you are involved with the church, and removed within 12 months of you asking us to or leaving. Published testimonies: until you ask us to remove them.",
  },
  {
    title: "Cookies and Your Browser",
    body: "This site does not use advertising or tracking cookies, and it does not run analytics. It saves a small note in your browser so the cookie notice is not shown again once you have dismissed it. Pages that show a map embed Google Maps, and links to our YouTube and Facebook pages take you to those services; Google, YouTube and Facebook may set their own cookies under their own policies.",
  },
  {
    title: "Your Rights",
    body: `You can ask us what information we hold about you, ask us to correct it, or ask us to delete it, and you can withdraw permission to publish a testimony at any time. Email ${churchInfo.contact.email} or call ${churchInfo.contact.phone}, and we will respond within one month. If you are not satisfied with our answer, you can complain to Ghana's Data Protection Commission or, in the UK, the Information Commissioner's Office.`,
  },
  {
    title: "Children",
    body: "Our forms are meant for adults. If a child wishes to join a church programme, a parent or guardian should fill in the form for them.",
  },
  {
    title: "Changes to This Policy",
    body: "If we change how we handle your information, we will update this page and the date below.",
  },
  {
    title: "Contact Us",
    body: `Questions about this policy can be sent to ${churchInfo.contact.email} or ${churchInfo.contact.phone}.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        description="How we collect, use and protect the information you share with us."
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
          <p className="text-xs text-text-muted">Last updated: {LAST_UPDATED}</p>
        </div>
      </Reveal>
    </>
  );
}
