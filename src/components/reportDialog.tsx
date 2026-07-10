"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { useReportDialog } from "@/store/reportDialog.store";
import { cn } from "@/lib/utils";

const BLOG_REASONS = [
  "Spam or misleading content",
  "Hate speech or harassment",
  "Misinformation or false claims",
  "Copyright infringement",
  "Inappropriate or adult content",
  "Other",
] as const;

const USER_REASONS = [
  "Spam or bot activity",
  "Hate speech or harassment",
  "Impersonation",
  "Inappropriate behavior",
  "Threats or violence",
  "Other",
] as const;

export function ReportDialog() {
  const { isOpen, type, onReport, onClose } = useReportDialog();
  const [selected, setSelected] = useState("");
  const [customReason, setCustomReason] = useState("");

  const reasons = type === "blog" ? BLOG_REASONS : USER_REASONS;
  const isOther = selected === "Other";
  const canSubmit = selected && (!isOther || customReason.trim().length > 0);

  const reset = () => {
    setSelected("");
    setCustomReason("");
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose();
      setTimeout(reset, 150);
    }
  };

  const handleSubmit = () => {
    if (!canSubmit) return;
    onReport(isOther ? customReason.trim() : selected);
    onClose();
    setTimeout(reset, 150);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Report {type === "blog" ? "Blog" : "User"}</DialogTitle>
          <DialogDescription>
            Why are you reporting this {type}? Your report will be reviewed by
            our team.
          </DialogDescription>
        </DialogHeader>

        <RadioGroup value={selected} onValueChange={setSelected} className="gap-1">
          {reasons.map((reason) => (
            <Label
              key={reason}
              htmlFor={reason}
              className={cn(
                "flex items-center gap-3 rounded-md border px-3 py-2.5 cursor-pointer font-normal transition-colors",
                selected === reason
                  ? "border-primary/40 bg-primary/5"
                  : "border-border hover:bg-muted/50",
              )}
            >
              <RadioGroupItem value={reason} id={reason} />
              {reason}
            </Label>
          ))}
        </RadioGroup>

        {isOther && (
          <Textarea
            placeholder="Describe your reason (required)..."
            value={customReason}
            onChange={(e) => setCustomReason(e.target.value)}
            className="resize-none min-h-20 text-xs"
          />
        )}

        <DialogFooter showCloseButton>
          <Button
            size="sm"
            variant="destructive"
            onClick={handleSubmit}
            disabled={!canSubmit}
          >
            Submit Report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
