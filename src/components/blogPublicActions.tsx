"use client";

import {
  bookmarkMyBlog,
  reportMyBlog,
  unBookmarkMyBlog,
} from "@/services/blogs.service";
import { useAuth } from "@/store/auth.store";
import { ApiError } from "@/lib/error";
import {
  BookmarkIcon,
  BookmarkOffIcon,
  FileExclamationPointIcon,
} from "lucide-react";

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
  isReported?: boolean;
}

export const BlogPublicActions = ({
  slug,
  isReported = false,
  variant = Variants.PUBLIC,
}: BlogPublicActionsProps): JSX.Element | null => {
  const { user, token } = useAuth();

  const [isBookmarkPending, startBookmarkTransition] = useTransition();
  const [isReportPending, startReportTransition] = useTransition();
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

  const onReportBlog = () => {
    if (!token) {
      return toast.error("Please login to report");
    }
    startReportTransition(async () => {
      try {
        if (isReported) {
          toast.info("Blog already reported");
        } else {
          await reportMyBlog(slug);
          toast.success("Blog reported");
        }
        router.refresh();
      } catch (error) {
        if (error instanceof ApiError) toast.error(error?.message);
      }
    });
  };

  if (!slug || variant === Variants.PRIVATE || variant === Variants.ADMIN) {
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
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon-lg"
            onClick={onReportBlog}
            disabled={isReported || isReportPending}
            className="bg-destructive/10! text-destructive hover:text-destructive hover:bg-destructive/15!"
          >
            <FileExclamationPointIcon />
          </Button>
        </TooltipTrigger>
        <TooltipContent>{isReported ? "Reported" : "Report"}</TooltipContent>
      </Tooltip>
    </div>
  );
};
