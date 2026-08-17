"use client";

import { useMemo, useState } from "react";
import { MapPin } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SearchInput from "@/components/ui/SearchInput";
import FilterSelect from "@/components/ui/FilterSelect";
import BranchCard from "@/components/cards/BranchCard";
import EmptyState from "@/components/ui/EmptyState";
import {
  branches,
  branchFilterOptions,
  matchesBranchFilter,
  type BranchFilterValue,
} from "@/data/branches";
import { churchInfo } from "@/data/site";
import { getMapEmbedUrl } from "@/lib/utils";
import Reveal from "@/components/ui/Reveal";

export default function BranchesDirectoryClient() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<BranchFilterValue>("");

  const headquarters = branches.find((b) => b.isHeadquarters);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return branches.filter((b) => {
      const matchesQuery =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.displayName.toLowerCase().includes(q) ||
        b.area.toLowerCase().includes(q) ||
        b.city.toLowerCase().includes(q) ||
        b.serviceTimes.some(
          (s) =>
            s.name.toLowerCase().includes(q) || s.day.toLowerCase().includes(q)
        );
      return matchesQuery && matchesBranchFilter(b, filter);
    });
  }, [query, filter]);

  return (
    <>
      <PageHero
        eyebrow={`${branches.length} Locations`}
        title="Church Branches"
        description="Find a Kingdom Grace Chapel branch near you across Ghana."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Branches" }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-app">
          {headquarters && (
            <div className="mb-14">
              <h2 className="font-display text-2xl text-primary-dark">
                Headquarters
              </h2>
              <div className="mt-6 max-w-xl">
                <BranchCard branch={headquarters} />
              </div>
            </div>
          )}

          <h2 className="font-display text-2xl text-primary-dark">
            All Branches
          </h2>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <SearchInput
              id="branches-search"
              label="Search branches"
              value={query}
              onChange={setQuery}
              placeholder="Search by branch name, area or city…"
            />
            <div className="sm:w-56">
              <FilterSelect
                id="branches-filter"
                label="All Branches"
                value={filter}
                onChange={(v) => setFilter(v as BranchFilterValue)}
                options={branchFilterOptions}
              />
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-card border border-grey-light">
            <iframe
              title="Map centred on Kingdom Grace Chapel headquarters, Weija"
              src={getMapEmbedUrl(churchInfo.headquarters.address, 10)}
              className="aspect-[21/9] w-full rounded-card"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-text-muted">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
            Centred on our Weija headquarters — open a branch below for
            directions to that specific location.
          </p>

          {filtered.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((branch, i) => (
                <Reveal key={branch.slug} delay={Math.min(i * 110, 550)}>
                  <BranchCard branch={branch} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-8">
              <EmptyState
                title="No branches match your search"
                description="Try a different name, area or city, or clear the filter."
              />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
