"use client";

import { ROUTES } from "@/lib/constants";
import Link from "next/link";
import { JSX, useTransition } from "react";
import { Button } from "./ui/button";
import { useConfirmDialog } from "@/store/confirmDialog.store";
import { useAuth } from "@/store/auth.store";
import { deleteMyBlog } from "@/services/blogs.service";
import { ApiError } from "@/lib/error";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { EditIcon, TrashIcon } from "lucide-react";

interface BlogActionsProps {
  slug: string;
  onDeleteConfirm?: () => void;
}

export const BlogActions = ({
  slug,
  onDeleteConfirm,
}: BlogActionsProps): JSX.Element | null => {
  const { openConfirmDialog, onClose } = useConfirmDialog();
  const { token } = useAuth();
  const [isDeletePending, startDeleteTransition] = useTransition();
  const router = useRouter();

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

  if (!slug || !token) {
    return null;
  }

  return (
    <div className="flex items-center gap-2 shrink-0">
      <Button variant="outline" asChild>
        <Link href={ROUTES.my.blogs.edit(slug)}>
          <EditIcon /> Edit
        </Link>
      </Button>
      <Button
        onClick={onBlogDelete}
        type="button"
        variant="outline"
        className="border-destructive text-destructive hover:bg-destructive/10 hover:text-destructive"
        disabled={isDeletePending}
      >
        <TrashIcon /> {isDeletePending ? "Deleting..." : "Delete"}
      </Button>
    </div>
  );
};
