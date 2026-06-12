"use client";

import { bookmarkMyBlog, unBookmarkMyBlog } from "@/services/blogs.service";
import { useAuth } from "@/store/auth.store";
import { ApiError } from "@/lib/error";
import { BookmarkIcon, BookmarkOffIcon } from "lucide-react";

import { useRouter } from "next/navigation";
import { JSX, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { Variants } from "@/lib/enums";
import { CopyLinkButton } from "./copyLinkButton";

interface BlogPublicActionsProps {
  slug: string;
  variant?: Variants;
}

export const BlogPublicActions = ({
  slug,
  variant = Variants.PUBLIC,
}: BlogPublicActionsProps): JSX.Element | null => {
  const { user, token } = useAuth();

  const [isBookmarkPending, startBookmarkTransition] = useTransition();
  const router = useRouter();

  const isBookmarked = user?.bookmarks?.includes(slug);

  const onBookmarkToggle = () => {
    if (!token) {
      return toast.error("Please login to bookmark");
    }
    startBookmarkTransition(async () => {
      try {
        if (isBookmarked) {
          await unBookmarkMyBlog(slug);
          toast.success("Blog removed from Bookmarks");
        } else {
          await bookmarkMyBlog(slug);
          toast.success("Blog added to Bookmarks");
        }
        router.refresh();
      } catch (error) {
        if (error instanceof ApiError) toast.error(error?.message);
      }
    });
  };

  if (!slug || variant === Variants.PRIVATE) {
    return null;
  }

  return (
    <div className="flex items-center gap-1 shrink-0">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon-lg"
            onClick={onBookmarkToggle}
            disabled={isBookmarkPending}
          >
            {isBookmarked ? <BookmarkOffIcon /> : <BookmarkIcon />}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          {isBookmarked ? "Un Bookmark" : "Bookmark"}
        </TooltipContent>
      </Tooltip>
      <CopyLinkButton />
    </div>
  );
};
