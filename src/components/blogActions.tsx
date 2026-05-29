"use client";

import { ROUTES } from "@/lib/constants";
import {
  deleteMyBlog,
  publishMyBlog,
  unpublishMyBlog,
} from "@/services/blogs.service";
import { useAuth } from "@/store/auth.store";
import { useConfirmDialog } from "@/store/confirmDialog.store";
import { BLOG_STATUS } from "@/types/blog.types";
import { ApiError } from "@/lib/error";
import { Globe, Pencil, Trash2, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { JSX, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

interface BlogActionsProps {
  slug: string;
  status: BLOG_STATUS;
  onDeleteConfirm?: () => void;
}

export const BlogActions = ({
  slug,
  status,
  onDeleteConfirm,
}: BlogActionsProps): JSX.Element | null => {
  const { openConfirmDialog, onClose } = useConfirmDialog();
  const { token } = useAuth();
  const [isDeletePending, startDeleteTransition] = useTransition();
  const [isPublishPending, startPublishTransition] = useTransition();
  const router = useRouter();

  const isPublished = status === BLOG_STATUS.PUBLISHED;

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

  if (!slug || !token) {
    return null;
  }

  return (
    <div className="flex items-center gap-1 shrink-0">
      <Button
        variant="outline"
        size="sm"
        onClick={onPublishToggle}
        disabled={isPublishPending}
      >
        {isPublished ? <EyeOff /> : <Globe />}
        {isPublished ? "Unpublish" : "Publish"}
      </Button>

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
            onClick={onBlogDelete}
            disabled={isDeletePending}
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
          >
            <Trash2 />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Delete</TooltipContent>
      </Tooltip>
    </div>
  );
};
