"use client";

import { ErrorBoundary } from "@/components/ui/ErrorBoundary";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return <ErrorBoundary error={error} retry={retry} />;
}
