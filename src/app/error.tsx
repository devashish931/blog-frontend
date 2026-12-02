"use client";

import { Button } from "@/components/ui/button";
import { useEffect } from "react";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20">
      <h2 className="text-2xl font-semibold">Something went wrong!</h2>

      <p className="text-sm text-muted-foreground">
        We couldn&apos;t load this page. Please check your connection and try
        again.
      </p>

      <Button onClick={retry}>Try again</Button>
    </div>
  );
}
