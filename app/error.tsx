"use client";

import { ErrorState } from "@/components/shared/ErrorState";
import { SiteShell } from "@/components/layout/SiteShell";

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <SiteShell>
      <ErrorState
        title="Unexpected error"
        message={error.message || "Something went wrong while loading this page."}
        onRetry={reset}
      />
    </SiteShell>
  );
}
