import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import TestimonyForm from "@/components/forms/TestimonyForm";
import EmptyState from "@/components/ui/EmptyState";
import { testimonies } from "@/data/testimonies";
import { formatDate } from "@/lib/utils";
import { Quote } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Testimonies",
  description: "Read and share testimonies of God's grace at Kingdom Grace Chapel.",
};

export default function TestimoniesPage() {
  return (
    <>
      <PageHero
        eyebrow="Stories of Grace"
        title="Testimonies"
        description="Read what God has been doing in the lives of our church family — and share your own story."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Testimonies" }]}
      />

      <Reveal as="section" className="py-20">
        <div className="container-app">
          <SectionHeading eyebrow="Recent Stories" title="Testimonies From Our Church Family" />
          {testimonies.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {testimonies.map((t) => (
                <blockquote key={t.id} className="flex flex-col rounded-card border border-grey-light bg-white p-6">
                  <Quote className="h-6 w-6 text-secondary" aria-hidden />
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-text-muted">
                    {t.excerpt}
                  </p>
                  <footer className="mt-4 text-sm font-semibold text-primary-dark">
                    — {t.isAnonymous ? "Anonymous" : t.name}
                    <span className="ml-2 font-normal text-text-muted">
                      {formatDate(t.dateSubmitted)}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <div className="mt-10">
              <EmptyState
                title="No testimonies published yet"
                description="Be the first to share what God has done — submit your story below."
              />
            </div>
          )}
        </div>
      </Reveal>

      <Reveal as="section" className="bg-background-soft py-20 sm:py-28">
        <div className="container-app max-w-2xl">
          <SectionHeading eyebrow="Share Your Story" title="Submit Your Testimony" />
          <div className="mt-8">
            <TestimonyForm />
          </div>
        </div>
      </Reveal>
    </>
  );
}
