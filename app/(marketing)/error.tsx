"use client";

import { ErrorState } from "@/components/shared/ErrorState";

export default function MarketingError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorState
      title="Unable to load page"
      message={error.message || "Please try again in a moment."}
      onRetry={reset}
    />
  );
}
