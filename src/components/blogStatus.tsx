import { cn } from "@/lib/utils";
import { BLOG_STATUS } from "@/types/blog.types";

interface BlogStatusProps {
  status: BLOG_STATUS;
}

const STATUS_CONFIG = {
  [BLOG_STATUS.PUBLISHED]: {
    label: "Published",
    className:
      "text-green-700 bg-green-50 border-green-200 dark:text-green-400 dark:bg-green-950/40 dark:border-green-800",
  },
  [BLOG_STATUS.DRAFT]: {
    label: "Draft",
    className:
      "text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-400 dark:bg-amber-950/40 dark:border-amber-800",
  },
  [BLOG_STATUS.ARCHIVED]: {
    label: "Archived",
    className: "text-muted-foreground bg-muted border-border",
  },
};

export const BlogStatus = ({ status }: BlogStatusProps) => {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border px-1.5 py-0.5 text-xs font-medium capitalize",
        STATUS_CONFIG[status]?.className,
      )}
    >
      {STATUS_CONFIG[status]?.label}
    </span>
  );
};
