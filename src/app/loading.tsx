import LoadingSkeleton from "@/components/ui/LoadingSkeleton";

export default function Loading() {
  return (
    <div className="container-app py-20">
      <LoadingSkeleton className="h-10 w-64 mb-6" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <LoadingSkeleton count={6} className="h-64 w-full" />
      </div>
    </div>
  );
}
