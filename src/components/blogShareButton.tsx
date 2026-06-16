"use client";

import { useState } from "react";
import { Share2, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface BlogShareButtonProps {
  count?: number;
}

export function BlogShareButton({ count = 28 }: BlogShareButtonProps) {
  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ url, title: document.title });
      } else {
        await navigator.clipboard.writeText(url);
      }
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch {
      // user cancelled native share dialog
    }
  };

  return (
    <button
      // onClick={handleShare}
      className={cn(
        "flex items-center gap-1.5 text-sm transition-colors",
        shared
          ? "text-green-600"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      {shared ? <Check className="size-4" /> : <Share2 className="size-4" />}
      {count}
    </button>
  );
}
