import { CATEGORY_COLOR_MAP } from "@/lib/constants";

import { cn } from "@/lib/utils";

import { ICategory } from "@/types/category.types";
import { cva } from "class-variance-authority";

interface CategoryProps extends ICategory {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const Category = ({
  name,
  color,
  className,
  size = "sm",
}: CategoryProps) => {
  const variants = cva(
    "rounded-full inline w-fit capitalize font-semibold text-nowrap transition-colors",
    {
      variants: {
        size: {
          sm: "px-2 py-1 text-[10px]",
          md: "px-2.5 py-1.5 text-[12px]",
          lg: "px-3 py-2 text-[14px]",
        },
      },
      defaultVariants: {
        size: "sm",
      },
    },
  );

  return (
    <span
      className={cn(
        variants({ size }),
        CATEGORY_COLOR_MAP[color]?.background || "bg-gray-100",
        CATEGORY_COLOR_MAP[color]?.text || "text-gray-700",
        className,
      )}
    >
      {name}
    </span>
  );
};
