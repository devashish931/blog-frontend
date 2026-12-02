"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  MoreHorizontalIcon,
  UserIcon,
  FileExclamationPointIcon,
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
import { USER_ROLES } from "@/lib/enums";
import { reportUser, deactivateUser } from "@/services/user.service";

interface AuthorActionsProps {
  username?: string;
  variant?: Variants;
  onProfile?: boolean;
}

export function AuthorActions({
  username,
  variant = Variants.PUBLIC,
  onProfile = false,
}: AuthorActionsProps) {
  const { user, isLoggedIn } = useAuth();
  const { openConfirmDialog, onClose } = useConfirmDialog();
  const { openReportDialog } = useReportDialog();
  const router = useRouter();

  const [isReportPending, startReportTransition] = useTransition();
  const [isDeactivatePending, startDeactivateTransition] = useTransition();

  const isAdmin = user?.role === USER_ROLES.ADMIN;
  const isOwnProfile = username && user?.username === username;

  const onReport = () => {
    if (!isLoggedIn) return toast.error("Please login to report");
    if (!username) return;

    openReportDialog("user", (reason) => {
      startReportTransition(async () => {
        try {
          await reportUser(username, reason);
          toast.success("User reported");
        } catch (error) {
          if (error instanceof ApiError) toast.error(error.message);
        }
      });
    });
  };

  const onDeactivate = () => {
    if (!username) return;
    openConfirmDialog(() => {
      onClose?.();
      startDeactivateTransition(async () => {
        try {
          await deactivateUser(username);
          toast.success("User deactivated");
          router.refresh();
        } catch (error) {
          if (error instanceof ApiError) toast.error(error.message);
        }
      });
    });
  };

  if (!username || variant === Variants.PRIVATE || isOwnProfile) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="size-7 shrink-0">
          <MoreHorizontalIcon />
          <span className="sr-only">Author options</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start">
        {!onProfile && (
          <>
            <DropdownMenuItem
              onClick={() => router.push(ROUTES.authors.profile(username))}
            >
              <UserIcon />
              View Profile
            </DropdownMenuItem>

            <DropdownMenuSeparator />
          </>
        )}

        {variant === Variants.ADMIN && isAdmin ? (
          <DropdownMenuItem
            variant="destructive"
            onClick={onDeactivate}
            disabled={isDeactivatePending}
          >
            <ShieldOff />
            Deactivate User
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem
            variant="destructive"
            onClick={onReport}
            disabled={isReportPending}
          >
            <FileExclamationPointIcon />
            Report User
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
