"use client";

import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import "./globals.css";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <ErrorBoundary error={error} retry={retry} />
      </body>
    </html>
  );
}
