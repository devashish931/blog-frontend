"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { deactivateUser } from "@/services/user.service";
import { useConfirmDialog } from "@/store/confirmDialog.store";
import { ApiError } from "@/lib/error";
import { toast } from "sonner";
import { UserX } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function DeactivateUserButton({ username }: { username: string }) {
  const [isPending, startTransition] = useTransition();
  const { openConfirmDialog, onClose } = useConfirmDialog();
  const router = useRouter();

  const handleDeactivate = () => {
    openConfirmDialog(() => {
      onClose?.();
      startTransition(async () => {
        try {
          await deactivateUser(username);
          toast.success("User deactivated");
          router.refresh();
        } catch (error) {
          if (error instanceof ApiError) toast.error(error.message);
          else toast.error("Failed to deactivate user");
        }
      });
    });
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleDeactivate}
          disabled={isPending}
          className="text-destructive hover:text-destructive hover:bg-destructive/10"
        >
          <UserX className="size-3.5" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>Deactivate account</TooltipContent>
    </Tooltip>
  );
}
