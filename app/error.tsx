"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <h2 className="text-xl font-semibold text-[var(--foreground)] mb-2">
        Something went wrong
      </h2>
      <p className="text-[var(--muted)] mb-6">
        We couldn&apos;t load this page. Please try again.
      </p>
      <button
        onClick={reset}
        className="px-6 py-3 rounded-lg bg-[var(--accent)] text-white font-medium hover:bg-[var(--accent-hover)] transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
