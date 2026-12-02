"use client";

import { useTransition } from "react";
import { useAuth } from "@/store/auth.store";
import { useReportDialog } from "@/store/reportDialog.store";
import { reportUser } from "@/services/user.service";
import { ApiError } from "@/lib/error";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { FileExclamationPointIcon } from "lucide-react";

interface ReportUserButtonProps {
  username: string;
}

export function ReportUserButton({ username }: ReportUserButtonProps) {
  const { isLoggedIn, user } = useAuth();
  const { openReportDialog } = useReportDialog();
  const [isPending, startTransition] = useTransition();

  const isOwnProfile = user?.username === username;

  if (isOwnProfile) return null;

  const onReport = () => {
    if (!isLoggedIn) return toast.error("Please login to report");

    openReportDialog("user", (reason) => {
      startTransition(async () => {
        try {
          await reportUser(username, reason);
          toast.success("User reported");
        } catch (error) {
          if (error instanceof ApiError) toast.error(error.message);
        }
      });
    });
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onReport}
      disabled={isPending}
      className="text-destructive border-destructive/30 hover:bg-destructive/10 hover:text-destructive"
    >
      <FileExclamationPointIcon />
      Report
    </Button>
  );
}
