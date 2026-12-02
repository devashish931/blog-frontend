"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  MoreHorizontalIcon,
  BookmarkIcon,
  BookmarkOffIcon,
  FileExclamationPointIcon,
  Globe,
  EyeOff,
  Eye,
  Pencil,
  ArchiveIcon,
  ArchiveRestoreIcon,
  Trash2,
  ShieldOff,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "./ui/dropdown-menu";
import { useAuth } from "@/store/auth.store";
import { useConfirmDialog } from "@/store/confirmDialog.store";
import { useReportDialog } from "@/store/reportDialog.store";
import { ApiError } from "@/lib/error";
import { ROUTES } from "@/lib/constants";
import { Variants } from "@/lib/enums";
import { BLOG_STATUS } from "@/types/blog.types";
import {
  bookmarkMyBlog,
  unBookmarkMyBlog,
  reportBlog,
  publishMyBlog,
  unpublishMyBlog,
  archiveMyBlog,
  unarchiveMyBlog,
  deleteMyBlog,
  deactivateBlog,
} from "@/services/blogs.service";

interface BlogCardActionsProps {
  slug: string;
  status: BLOG_STATUS;
  variant?: Variants;
}

export function BlogCardActions({
  slug,
  status,
  variant = Variants.PUBLIC,
}: BlogCardActionsProps) {
  const { user, isLoggedIn } = useAuth();
  const { openConfirmDialog, onClose } = useConfirmDialog();
  const { openReportDialog } = useReportDialog();
  const router = useRouter();

  const [isBookmarkPending, startBookmarkTransition] = useTransition();
  const [isPublishPending, startPublishTransition] = useTransition();
  const [isArchivePending, startArchiveTransition] = useTransition();
  const [isDeletePending, startDeleteTransition] = useTransition();
  const [isDeactivatePending, startDeactivateTransition] = useTransition();

  const isBookmarked = user?.bookmarks?.includes(slug);
  const isPublished = status === BLOG_STATUS.PUBLISHED;
  const isArchived = status === BLOG_STATUS.ARCHIVED;

  const onBookmarkToggle = () => {
    if (!isLoggedIn) return toast.error("Please login to bookmark");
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
        if (error instanceof ApiError) toast.error(error.message);
      }
    });
  };

  const onReport = () => {
    if (!isLoggedIn) return toast.error("Please login to report");

    openReportDialog("blog", (reason) => {
      startBookmarkTransition(async () => {
        try {
          await reportBlog(slug, reason);
          toast.success("Blog reported");
          router.refresh();
        } catch (error) {
          if (error instanceof ApiError) toast.error(error.message);
        }
      });
    });
  };

  const onPublishToggle = () => {
    startPublishTransition(async () => {
      try {
        if (isPublished) {
          await unpublishMyBlog(slug);
          toast.success("Blog unpublished");
        } else {
          await publishMyBlog(slug);
          toast.success("Blog published");
        }
        router.refresh();
      } catch (error) {
        if (error instanceof ApiError) toast.error(error.message);
      }
    });
  };

  const onArchiveToggle = () => {
    startArchiveTransition(async () => {
      try {
        if (isArchived) {
          await unarchiveMyBlog(slug);
          toast.success("Blog removed from Archive");
        } else {
          await archiveMyBlog(slug);
          toast.success("Blog moved to Archive");
        }
        router.refresh();
      } catch (error) {
        if (error instanceof ApiError) toast.error(error.message);
      }
    });
  };

  const onDelete = () => {
    openConfirmDialog(async () => {
      onClose?.();
      startDeleteTransition(async () => {
        try {
          await deleteMyBlog(slug);
          toast.success("Blog deleted successfully");
          router.refresh();
        } catch (error) {
          if (error instanceof ApiError) toast.error(error.message);
        }
      });
    });
  };

  const onDeactivate = () => {
    openConfirmDialog(() => {
      onClose?.();
      startDeactivateTransition(async () => {
        try {
          await deactivateBlog(slug);
          toast.success("Blog deactivated");
          router.refresh();
        } catch (error) {
          if (error instanceof ApiError) toast.error(error.message);
        }
      });
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-7 shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          <MoreHorizontalIcon />
          <span className="sr-only">Blog options</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        {variant === Variants.PUBLIC && (
          <>
            <DropdownMenuItem
              onClick={onBookmarkToggle}
              disabled={isBookmarkPending}
            >
              {isBookmarked ? <BookmarkOffIcon /> : <BookmarkIcon />}
              {isBookmarked ? "Remove Bookmark" : "Bookmark"}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onClick={onReport}>
              <FileExclamationPointIcon />
              Report Blog
            </DropdownMenuItem>
          </>
        )}

        {variant === Variants.PRIVATE && (
          <>
            <DropdownMenuItem
              onClick={onPublishToggle}
              disabled={isPublishPending || isArchived}
            >
              {isPublished ? <EyeOff /> : <Globe />}
              {isPublished ? "Unpublish" : "Publish"}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => router.push(ROUTES.my.blogs.preview(slug))}
            >
              <Eye />
              Preview
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => router.push(ROUTES.my.blogs.edit(slug))}
            >
              <Pencil />
              Edit
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={onArchiveToggle}
              disabled={isArchivePending}
            >
              {isArchived ? <ArchiveRestoreIcon /> : <ArchiveIcon />}
              {isArchived ? "Un Archive" : "Archive"}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={onDelete}
              disabled={isDeletePending}
            >
              <Trash2 />
              Delete
            </DropdownMenuItem>
          </>
        )}

        {variant === Variants.ADMIN && (
          <DropdownMenuItem
            variant="destructive"
            onClick={onDeactivate}
            disabled={isDeactivatePending}
          >
            <ShieldOff />
            Deactivate
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
