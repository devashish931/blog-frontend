"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  activateCategory,
  deactivateCategory,
} from "@/services/category.service";
import { useConfirmDialog } from "@/store/confirmDialog.store";
import { ApiError } from "@/lib/error";
import { toast } from "sonner";
import { ToggleLeft, ToggleRight } from "lucide-react";

interface ToggleCategoryButtonProps {
  slug: string;
  isActive: boolean;
}

export function ToggleCategoryButton({
  slug,
  isActive,
}: ToggleCategoryButtonProps) {
  const [isPending, startTransition] = useTransition();
  const { openConfirmDialog, onClose } = useConfirmDialog();
  const router = useRouter();

  const handleToggle = () => {
    if (isActive) {
      openConfirmDialog(() => {
        onClose?.();
        startTransition(async () => {
          try {
            await deactivateCategory(slug);
            toast.success("Category deactivated");
            router.refresh();
          } catch (error) {
            if (error instanceof ApiError) toast.error(error.message);
            else toast.error("Failed to deactivate category");
          }
        });
      });
    } else {
      startTransition(async () => {
        try {
          await activateCategory(slug);
          toast.success("Category activated");
          router.refresh();
        } catch (error) {
          if (error instanceof ApiError) toast.error(error.message);
          else toast.error("Failed to activate category");
        }
      });
    }
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleToggle}
          disabled={isPending}
          className={
            isActive
              ? "text-green-600 hover:text-green-700 hover:bg-green-50"
              : "text-muted-foreground hover:text-foreground"
          }
        >
          {isActive ? (
            <ToggleRight className="size-4" />
          ) : (
            <ToggleLeft className="size-4" />
          )}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{isActive ? "Deactivate" : "Activate"}</TooltipContent>
    </Tooltip>
  );
}
