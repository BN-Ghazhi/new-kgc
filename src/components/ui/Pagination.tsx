"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export default function Pagination({
  page,
  totalPages,
  onChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        aria-label="Previous page"
        className="flex h-10 w-10 items-center justify-center rounded-control border border-grey-light text-primary shadow-xs transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out-soft hover:border-primary hover:bg-primary/5 hover:shadow-sm active:scale-95 motion-reduce:active:scale-100 disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden />
      </button>
      {Array.from({ length: totalPages }).map((_, i) => {
        const num = i + 1;
        return (
          <button
            key={num}
            type="button"
            onClick={() => onChange(num)}
            aria-current={page === num ? "page" : undefined}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-control text-sm font-medium",
              page === num
                ? "bg-primary text-white"
                : "text-primary hover:bg-primary/5"
            )}
          >
            {num}
          </button>
        );
      })}
      <button
        type="button"
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        aria-label="Next page"
        className="flex h-10 w-10 items-center justify-center rounded-control border border-grey-light text-primary shadow-xs transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out-soft hover:border-primary hover:bg-primary/5 hover:shadow-sm active:scale-95 motion-reduce:active:scale-100 disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronRight className="h-4 w-4" aria-hidden />
      </button>
    </nav>
  );
}
