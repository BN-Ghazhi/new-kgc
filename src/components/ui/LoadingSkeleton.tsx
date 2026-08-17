import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
  className?: string;
  count?: number;
}

export default function LoadingSkeleton({
  className,
  count = 1,
}: LoadingSkeletonProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          aria-hidden
          className={cn(
            // `relative overflow-hidden` contains the sweeping highlight below.
            "relative overflow-hidden rounded-card bg-grey-light/70",
            className ?? "h-48 w-full"
          )}
        >
          {/* Shimmer sweep. Falls back to a static block under
              prefers-reduced-motion via the global animation override. */}
          <div className="animate-shimmer absolute inset-0 bg-linear-to-r from-transparent via-white/55 to-transparent" />
        </div>
      ))}
    </>
  );
}
