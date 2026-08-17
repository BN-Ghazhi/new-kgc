import type { Metadata } from "next";
import { Clock, MapPin, Shirt, Users, HelpCircle } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import BranchSelector from "@/components/forms/BranchSelector";
import Button from "@/components/ui/Button";
import { churchInfo } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "I'm New",
  description: `What to expect when you visit ${churchInfo.name} for the first time.`,
};

/**
 * ⚠️ Answers marked "[Placeholder]" are UNVERIFIED — REPLACE BEFORE LAUNCH ⚠️
 *
 * These are reasonable defaults so the FAQ reads as complete for review, but
 * arrival guidance, children's check-in and parking have NOT been confirmed
 * with the church. Delete the markers once leadership verifies each answer.
 */
const faqs = [
  { icon: Clock, title: "What time should I arrive?", answer: "[Placeholder — confirm exact arrival guidance.] We recommend arriving about 15 minutes before the service starts, so you have time to park, find a seat and settle in before we begin." },
  { icon: Shirt, title: "What should I wear?", answer: "Come as you are — there is no dress code. Most people dress smart-casual." },
  { icon: Users, title: "What about my children?", answer: "[Placeholder — confirm age groups and check-in process.] Our Children's Ministry welcomes children during the service, with teaching suited to each age group. A team member at the entrance can direct you to check-in on your first visit." },
  { icon: MapPin, title: "Where do I park?", answer: "[Placeholder — parking information will be added once confirmed.] Parking is available at our headquarters. If you are visiting for the first time, arrive a few minutes early and stewards will help you find a space." },
  { icon: Clock, title: "How long is the service?", answer: "[Placeholder — confirm typical service length.] Our main Sunday service runs from 8:00 AM to 11:30 AM, as listed in our service times." },
  { icon: Users, title: "Will I be singled out as a visitor?", answer: "[Placeholder — confirm how visitors are welcomed.] No. You are welcome to attend, observe and leave without being put on the spot. If you would like someone to talk to, our welcome team is glad to help." },
];

export default function NewHerePage() {
  return (
    <>
      <PageHero
        eyebrow="First Time Here?"
        title="Welcome — We're Glad You're Here"
        description="Here's everything you need to know for your first visit to Kingdom Grace Chapel."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "I'm New" }]}
      />

      <Reveal as="section" className="py-20">
        <div className="container-app max-w-2xl">
          <SectionHeading eyebrow="Join Us" title="Service Times by Branch" />
          <div className="mt-8">
            <BranchSelector />
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="bg-background-soft py-20">
        <div className="container-app max-w-3xl">
          <SectionHeading eyebrow="Good to Know" title="Frequently Asked Questions" />
          <div className="mt-10 space-y-6">
            {faqs.map(({ icon: Icon, title, answer }) => (
              <div key={title} className="flex gap-4 rounded-card border border-grey-light bg-white p-6">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <h3 className="font-display text-lg text-primary-dark">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-text-muted">{answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="py-20">
        <div className="container-app flex flex-col items-center gap-4 rounded-card bg-primary px-6 py-14 text-center text-white sm:px-16">
          <HelpCircle className="h-8 w-8 text-secondary" aria-hidden />
          <h2 className="font-display text-2xl sm:text-3xl">
            Have More Questions?
          </h2>
          <p className="max-w-lg text-white/80">
            Reach out — we&apos;d love to help you plan your visit.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-4">
            <Button href="/contact">Contact Us</Button>
            <Button href="/membership" variant="outline">
              Become a Member
            </Button>
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-6 text-sm text-white/80">
            <a href={churchInfo.contact.phoneLink} className="hover:text-white">
              {churchInfo.contact.phone}
            </a>
            <a href={churchInfo.contact.emailLink} className="hover:text-white">
              {churchInfo.contact.email}
            </a>
          </div>
        </div>
      </Reveal>
    </>
  );
}
