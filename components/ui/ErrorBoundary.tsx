"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/ui/ErrorState";

export function ErrorBoundary({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="app-container flex flex-1 items-center py-10">
      <div className="w-full">
        <ErrorState
          title="Something went wrong"
          description="This page hit an unexpected error. Try again, or refresh if it keeps happening."
          onRetry={retry}
        />
      </div>
    </main>
  );
}
