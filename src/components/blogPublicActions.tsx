"use client";

import {
  bookmarkMyBlog,
  reportBlog,
  unBookmarkMyBlog,
} from "@/services/blogs.service";
import { useAuth } from "@/store/auth.store";
import { useReportDialog } from "@/store/reportDialog.store";
import { ApiError } from "@/lib/error";
import {
  BookmarkIcon,
  BookmarkOffIcon,
  FileExclamationPointIcon,
  MoreHorizontalIcon,
} from "lucide-react";

import { useRouter } from "next/navigation";
import { JSX, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { Variants } from "@/lib/enums";
import { CopyLinkButton } from "./copyLinkButton";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "./ui/dropdown-menu";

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
  const { user, isLoggedIn } = useAuth();
  const { openReportDialog } = useReportDialog();

  const [isBookmarkPending, startBookmarkTransition] = useTransition();
  const [isReportPending, startReportTransition] = useTransition();
  const router = useRouter();

  const isBookmarked = user?.bookmarks?.includes(slug);

  const onBookmarkToggle = () => {
    if (!isLoggedIn) {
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
    if (!isLoggedIn) return toast.error("Please login to report");
    if (isReported) return toast.info("Blog already reported");

    openReportDialog("blog", (reason) => {
      startReportTransition(async () => {
        try {
          await reportBlog(slug, reason);
          toast.success("Blog reported");
          router.refresh();
        } catch (error) {
          if (error instanceof ApiError) toast.error(error?.message);
        }
      });
    });
  };

  if (!slug || variant === Variants.PRIVATE || variant === Variants.ADMIN) {
    return null;
  }

  return (
    <div className="flex items-center gap-1 shrink-0">
      {/* Primary: bookmark */}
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

      {/* Primary: copy link */}
      <CopyLinkButton />

      {/* Secondary actions: dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-lg">
            <MoreHorizontalIcon />
            <span className="sr-only">More options</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            variant="destructive"
            onClick={onReportBlog}
            disabled={isReported || isReportPending}
          >
            <FileExclamationPointIcon />
            {isReported ? "Already Reported" : "Report Blog"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
