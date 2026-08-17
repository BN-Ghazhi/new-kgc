import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import NewMemberForm from "@/components/forms/NewMemberForm";
import { churchInfo } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Become a Member",
  description: `Take the next step and become a member of ${churchInfo.name}.`,
};

export default function MembershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Take the Next Step"
        title="Become a Member"
        description={`We're excited that you're considering membership at ${churchInfo.name}. Fill out the form below to get started.`}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Become a Member" }]}
      />

      <Reveal as="section" className="py-20 sm:py-28">
        <div className="container-app grid gap-16 lg:grid-cols-3">
          <div>
            <SectionHeading eyebrow="Why Join" title="What Membership Means" />
            {/* ⚠️ PLACEHOLDER copy — the membership process has NOT been
                confirmed with leadership. Replace before launch. */}
            <p className="mt-4 text-sm leading-relaxed text-text-muted">
              [Placeholder — confirm the membership process with church
              leadership.] Membership at {churchInfo.name} is a commitment to
              belong to this church family — to worship together, grow in the
              Word, and serve alongside one another rather than attend alone.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              [Placeholder — confirm whether membership classes are required,
              and what follows.] Once you submit the form below, a member of
              our team will be in touch to welcome you and explain the next
              steps.
            </p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-text-muted">
              <li>[Placeholder] Belong to a committed church family</li>
              <li>[Placeholder] Grow through teaching, prayer and discipleship</li>
              <li>[Placeholder] Serve in a ministry suited to your gifts</li>
              <li>[Placeholder] Receive pastoral care and support</li>
            </ul>
          </div>
          <div className="lg:col-span-2">
            <div className="rounded-card border border-grey-light bg-white p-6 sm:p-8">
              <NewMemberForm />
            </div>
          </div>
        </div>
      </Reveal>
    </>
  );
}
