"use client";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";
import { ErrorTypes } from "@/lib/enums";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    console.error(error);
    if (error.message === "Unauthorized access") {
      router.push(ROUTES.auth.login + "?redirect=" + pathname);
    }
  }, [error, router, pathname]);

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20">
      <h2 className="text-2xl font-semibold">
        {error.message || "Something went wrong!"}
      </h2>

      <p className="text-sm text-muted-foreground">Please Try again</p>
      <Button onClick={retry}>Retry</Button>
    </div>
  );
}
