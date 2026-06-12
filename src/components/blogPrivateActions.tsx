"use client";

import { ROUTES } from "@/lib/constants";
import {
  archiveMyBlog,
  deleteMyBlog,
  publishMyBlog,
  unarchiveMyBlog,
  unpublishMyBlog,
} from "@/services/blogs.service";
import { useAuth } from "@/store/auth.store";
import { useConfirmDialog } from "@/store/confirmDialog.store";
import { BLOG_STATUS } from "@/types/blog.types";
import { ApiError } from "@/lib/error";
import {
  Globe,
  Pencil,
  Trash2,
  EyeOff,
  Eye,
  ArchiveIcon,
  ArchiveRestoreIcon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { JSX, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { Variants } from "@/lib/enums";
import { Separator } from "./ui/separator";

interface BlogPrivateActionsProps {
  slug: string;
  status: BLOG_STATUS;
  onDeleteConfirm?: () => void;
  variant?: Variants;
}

export const BlogPrivateActions = ({
  slug,
  status,
  onDeleteConfirm,
  variant = Variants.PRIVATE,
}: BlogPrivateActionsProps): JSX.Element | null => {
  const { openConfirmDialog, onClose } = useConfirmDialog();

  const { token } = useAuth();
  const [isDeletePending, startDeleteTransition] = useTransition();
  const [isPublishPending, startPublishTransition] = useTransition();
  const [isArchivePending, startArchiveTransition] = useTransition();
  const router = useRouter();

  const isPublished = status === BLOG_STATUS.PUBLISHED;
  const isArchived = status === BLOG_STATUS.ARCHIVED;

  const deleteBlog = () => {
    startDeleteTransition(async () => {
      try {
        await deleteMyBlog(slug);
        toast.success("Blog deleted successfully");
        router.push(ROUTES.my.blogs.list);
      } catch (error) {
        if (error instanceof ApiError) toast.error(error?.message);
      }
    });
  };

  const onBlogDelete = () => {
    openConfirmDialog(async () => {
      onClose?.();
      onDeleteConfirm?.();
      deleteBlog();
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
        if (error instanceof ApiError) toast.error(error?.message);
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
        if (error instanceof ApiError) toast.error(error?.message);
      }
    });
  };

  if (!slug || !token || variant === Variants.PUBLIC) {
    return null;
  }

  return (
    <div className="flex items-center gap-1 shrink-0">
      <Tooltip open={isArchived && !isArchivePending ? undefined : false}>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            onClick={onPublishToggle}
            disabled={isPublishPending || isArchived}
          >
            {isPublished ? <EyeOff /> : <Globe />}
            {isPublished ? "Unpublish" : "Publish"}
          </Button>
        </TooltipTrigger>
        <TooltipContent>Remove from Archive to Publish</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon-lg" asChild>
            <Link href={ROUTES.my.blogs.preview(slug)}>
              <Eye />
            </Link>
          </Button>
        </TooltipTrigger>
        <TooltipContent>Preview</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon-lg" asChild>
            <Link href={ROUTES.my.blogs.edit(slug)}>
              <Pencil />
            </Link>
          </Button>
        </TooltipTrigger>
        <TooltipContent>Edit</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon-lg"
            onClick={onArchiveToggle}
            disabled={isArchivePending}
          >
            {isArchived ? <ArchiveRestoreIcon /> : <ArchiveIcon />}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{isArchived ? "Un Archive" : "Archive"}</TooltipContent>
      </Tooltip>

      <Separator orientation="vertical" />

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon-lg"
            onClick={onBlogDelete}
            disabled={isDeletePending}
            className="bg-destructive/10! text-destructive hover:text-destructive hover:bg-destructive/15!"
          >
            <Trash2 />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Delete</TooltipContent>
      </Tooltip>
    </div>
  );
};
