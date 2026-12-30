import { Skeleton } from "@/components/ui/skeleton";
import { StatusShell } from "@/components/ui/status-card";

export function CancelBookingSkeleton() {
  return (
    <StatusShell aria-busy="true">
      <p className="sr-only" role="status">
        Loading this booking
      </p>

      <Skeleton className="mx-auto mb-1 h-8 w-3/4" />
      <Skeleton className="mx-auto mt-3 mb-6 h-17 w-full" />
      <Skeleton className="mb-6 h-21 w-full rounded-lg sm:h-16" />
      <div className="flex flex-col gap-3">
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-9 w-full" />
      </div>
    </StatusShell>
  );
}
