"use client";

import { useState } from "react";
import { Navigation } from "lucide-react";
import ServiceSchedule from "@/components/ui/ServiceSchedule";
import Button from "@/components/ui/Button";
import { branches } from "@/data/branches";
import type { Branch } from "@/types";

interface BranchSelectorProps {
  initialBranch?: Branch;
}

/**
 * Branch selector with service times display for the "I'm New" page.
 */
export default function BranchSelector({ initialBranch }: BranchSelectorProps) {
  const defaultBranch = initialBranch || branches.find((b) => b.isHeadquarters) || branches[0];
  const [selectedBranch, setSelectedBranch] = useState<Branch>(defaultBranch);

  return (
    <div className="space-y-6">
      {/* Branch Selector */}
      <div>
        <label htmlFor="branch-select" className="block text-sm font-semibold text-primary-dark">
          Select Your Branch
        </label>
        <select
          id="branch-select"
          value={selectedBranch.slug}
          onChange={(e) => {
            const branch = branches.find((b) => b.slug === e.target.value);
            if (branch) setSelectedBranch(branch);
          }}
          className="mt-2 w-full rounded-control border border-grey-light bg-white px-4 py-2.5 text-sm text-text-dark focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        >
          {branches.map((branch) => (
            <option key={branch.slug} value={branch.slug}>
              {branch.displayName}
              {branch.isHeadquarters ? " (Headquarters)" : ""}
            </option>
          ))}
        </select>
      </div>

      {/* Service Schedule for Selected Branch */}
      {selectedBranch.serviceTimes && selectedBranch.serviceTimes.length > 0 ? (
        <ServiceSchedule
          serviceTimes={selectedBranch.serviceTimes}
          branchName={selectedBranch.displayName}
          heading="Service Times"
          showIcons={true}
          showCurrentDayHighlight={true}
        />
      ) : (
        <div className="rounded-control border border-grey-light bg-background-soft p-6 text-center">
          <p className="text-sm text-text-muted">
            Service times for {selectedBranch.displayName} are being confirmed. Please check back soon.
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3">
        <Button href={`/branches/${selectedBranch.slug}`} size="sm">
          View Full Branch Page
        </Button>
        {selectedBranch.googleMaps && (
          <a
            href={selectedBranch.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-control border border-grey-light px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary/5"
          >
            <Navigation className="h-4 w-4" aria-hidden /> Get Directions
          </a>
        )}
      </div>

      {/* Location Info */}
      {(selectedBranch.area || selectedBranch.city) && (
        <div className="rounded-control border border-grey-light bg-white p-4 text-sm text-text-muted">
          <p>
            <span className="font-semibold text-primary-dark">{selectedBranch.area}</span>
            {selectedBranch.city && <>, {selectedBranch.city}</>}
            {selectedBranch.region && <>, {selectedBranch.region}</>}
          </p>
        </div>
      )}
    </div>
  );
}
