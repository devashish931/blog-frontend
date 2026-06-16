"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface BlogLikeButtonProps {
  initialCount?: number;
}

export function BlogLikeButton({ initialCount = 142 }: BlogLikeButtonProps) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(initialCount);

  const handleLike = () => {
    setCount((prev) => (liked ? prev - 1 : prev + 1));
    setLiked((prev) => !prev);
  };

  return (
    <button
      onClick={handleLike}
      className={cn(
        "flex items-center gap-1.5 text-sm transition-colors",
        liked
          ? "text-red-500"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      <Heart
        className={cn(
          "size-4 transition-all duration-150",
          liked && "fill-red-500 scale-110",
        )}
      />
      {count}
    </button>
  );
}
