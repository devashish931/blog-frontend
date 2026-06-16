"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { deactivateBlog } from "@/services/blogs.service";
import { useConfirmDialog } from "@/store/confirmDialog.store";
import { ApiError } from "@/lib/error";
import { toast } from "sonner";
import { ShieldOff } from "lucide-react";

export function DeactivateBlogButton({ slug }: { slug: string }) {
  const [isPending, startTransition] = useTransition();
  const { openConfirmDialog, onClose } = useConfirmDialog();
  const router = useRouter();

  const handleDeactivate = () => {
    openConfirmDialog(() => {
      onClose?.();
      startTransition(async () => {
        try {
          await deactivateBlog(slug);
          toast.success("Blog deactivated");
          router.refresh();
        } catch (error) {
          if (error instanceof ApiError) toast.error(error.message);
          else toast.error("Failed to deactivate blog");
        }
      });
    });
  };

  return (
    <Button
      size="sm"
      variant="outline"
      onClick={handleDeactivate}
      disabled={isPending}
      className="text-destructive border-destructive/30 hover:bg-destructive/10 hover:text-destructive"
    >
      <ShieldOff className="size-3.5" />
      {isPending ? "Deactivating..." : "Deactivate"}
    </Button>
  );
}
