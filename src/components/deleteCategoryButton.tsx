"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { deleteCategory } from "@/services/category.service";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { useConfirmDialog } from "@/store/confirmDialog.store";

export function DeleteCategoryButton({ slug }: { slug: string }) {
  const [isPending, startTransition] = useTransition();
  const { openConfirmDialog, onClose } = useConfirmDialog();
  const router = useRouter();

  const handleDelete = async () => {
    openConfirmDialog(() => {
      onClose?.();
      startTransition(async () => {
        try {
          await deleteCategory(slug);
          toast.success("Category deleted");
          router.refresh();
        } catch {
          toast.error("Failed to delete category");
        }
      });
    });
  };

  return (
    <Button
      size="sm"
      variant="ghost"
      className="text-destructive hover:text-destructive hover:bg-destructive/10"
      onClick={handleDelete}
      disabled={isPending}
    >
      <Trash2 className="size-3.5" />
    </Button>
  );
}
