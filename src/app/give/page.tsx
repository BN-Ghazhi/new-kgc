import type { Metadata } from "next";
import { Gift, Smartphone, Globe2, ShieldCheck, Mail } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { churchInfo } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Give",
  description: "Support the mission and ministry of Kingdom Grace Chapel through giving.",
};

const supported = [
  "Weekly worship gatherings and church operations",
  "Ministry programmes for children, youth, women and men",
  "Missions and evangelism in Ghana and beyond",
  "Community outreach and support for those in need",
  "Facilities and church development",
];

/**
 * Mobile Money uses the church's main MTN line (churchInfo.contact.phone).
 *
 * Bank transfer is left off until the church supplies verified account
 * details; international giving points to the finance office.
 * Never put a guessed account number here: if a visitor copies it, real
 * money goes to a real stranger's account.
 */
const MOMO_NUMBER = "024 463 4135"; // Same line as churchInfo.contact.phone, in local MoMo format.

const methods = [
  {
    icon: Smartphone,
    title: "MTN Mobile Money",
    description: `Send your gift by MTN MoMo to ${MOMO_NUMBER}. Use "Tithe", "Offering" or the name of the project as the reference.`,
  },
  {
    icon: Globe2,
    title: "International Giving",
    description:
      "If you are giving from outside Ghana, including from our United Kingdom branch, please contact the finance office below and we will send you the details you need.",
  },
];

export default function GivePage() {
  return (
    <>
      <PageHero
        eyebrow="Give"
        title="Partner With Us Through Giving"
        description="“Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.” — 2 Corinthians 9:7"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Give" }]}
        surface="blaze"
      />

      <Reveal as="section" className="py-20 sm:py-28">
        <div className="container-app grid gap-16 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionHeading eyebrow="Why We Give" title="Giving as an Act of Worship" />
            <p className="mt-4 text-base leading-relaxed text-text-muted">
              Giving is one of the ways we worship God and partner together
              in the mission of {churchInfo.name}. Every gift, whatever the
              size, helps us reach more people with the Gospel and serve our
              community with excellence.
            </p>

            <h3 className="mt-10 font-display text-xl text-primary-dark">
              What Your Giving Supports
            </h3>
            <ul className="mt-4 space-y-3">
              {supported.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-text-muted">
                  <Gift className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>

            <h3 className="mt-10 font-display text-xl text-primary-dark">
              Ways to Give
            </h3>
            <div className="mt-4 grid gap-6 sm:grid-cols-2">
              {methods.map(({ icon: Icon, title, description }) => (
                <div key={title} className="rounded-card border border-grey-light bg-white p-6">
                  <Icon className="h-6 w-6 text-primary" aria-hidden />
                  <h4 className="mt-3 font-display text-base text-primary-dark">{title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-text-muted">{description}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-card border border-grey-light bg-background-soft p-6">
              <ShieldCheck className="h-6 w-6 text-primary" aria-hidden />
              <h3 className="mt-3 font-display text-lg text-primary-dark">
                Giving Security
              </h3>
              <p className="mt-2 text-sm text-text-muted">
                All gifts to {churchInfo.name} are handled with transparency
                and accountability by our finance office. Giving is recorded,
                applied to the purposes listed
                above, and accounted for by the church leadership. If you have
                any question about a gift you have made, please contact the
                finance office and we will gladly answer it.
              </p>
            </div>
            <div className="rounded-card border border-grey-light bg-white p-6">
              <Mail className="h-6 w-6 text-primary" aria-hidden />
              <h3 className="mt-3 font-display text-lg text-primary-dark">
                Contact the Finance Office
              </h3>
              <div className="mt-2 space-y-1 text-sm text-text-muted">
                <a href={churchInfo.contact.emailLink} className="block break-all hover:text-primary">
                  {churchInfo.contact.email}
                </a>
                <a href={churchInfo.contact.phoneLink} className="block hover:text-primary">
                  {churchInfo.contact.phone}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </Reveal>
    </>
  );
}
