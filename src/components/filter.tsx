"use client";

import { BLOG_STATUS } from "@/types/blog.types";
import { ICategory } from "@/types/category.types";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { ButtonGroup } from "./ui/button-group";
import { Button } from "./ui/button";
import { FilterSelect } from "./filterSelect";

const DEFAULT_STATUS_OPTIONS = [
  { label: "All", value: "" },
  { label: "Published", value: BLOG_STATUS.PUBLISHED },
  { label: "Draft", value: BLOG_STATUS.DRAFT },
  { label: "Archived", value: BLOG_STATUS.ARCHIVED },
];

const DATE_RANGE_FILTERS = [
  { label: "This week", value: "week" },
  { label: "This month", value: "month" },
  { label: "This year", value: "year" },
  { label: "Older", value: "older" },
] as const;

const SORT_OPTIONS = [
  { label: "Newest first", value: "newest" },
  { label: "Oldest first", value: "oldest" },
  { label: "A–Z", value: "a-z" },
  { label: "Z-A", value: "z-a" },
] as const;

interface FilterOption {
  label: string;
  value: string;
}

interface FilterProps {
  statusOptions?: FilterOption[];
  currentStatus?: string;
  currentSort?: string;
  currentCategory?: string;
  currentDateRange?: string;
  categories?: ICategory[];
  hide?: {
    status?: boolean;
    dateRange?: boolean;
    category?: boolean;
    sort?: boolean;
  };
}

export function Filter({
  statusOptions,
  currentStatus = "",
  currentSort = "",
  currentCategory = "",
  currentDateRange = "",
  categories = [],
  hide,
}: FilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const resolvedStatusOptions = statusOptions ?? DEFAULT_STATUS_OPTIONS;
  const categoryOptions = categories.map(({ name, slug }) => ({
    label: name,
    value: slug,
  }));

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  };

  const effectiveSort = currentSort || "newest";

  return (
    <div className="flex gap-2.5 items-center justify-between">
      <ButtonGroup hidden={hide?.status}>
        {resolvedStatusOptions.map(({ label, value }) => (
          <Button
            key={value}
            size="sm"
            onClick={() => updateParam("status", value)}
            variant={currentStatus === value ? "default" : "outline"}
            className="h-7"
          >
            {label}
          </Button>
        ))}
      </ButtonGroup>

      <div className="flex items-center gap-2 flex-wrap">
        <FilterSelect
          value={currentDateRange}
          defaultValue="__all"
          defaultLabel="Any Time"
          options={DATE_RANGE_FILTERS}
          onSelect={(v) => updateParam("dateRange", v === "__all" ? "" : v)}
          hidden={hide?.dateRange}
        />

        <FilterSelect
          value={effectiveSort}
          defaultValue="newest"
          options={SORT_OPTIONS}
          onSelect={(v) => updateParam("sort", v === "newest" ? "" : v)}
          hidden={hide?.sort}
        />

        {categories.length > 0 && (
          <FilterSelect
            value={currentCategory}
            defaultValue="__all"
            defaultLabel="All Categories"
            options={categoryOptions}
            onSelect={(v) => updateParam("category", v === "__all" ? "" : v)}
            hidden={hide?.category}
          />
        )}
      </div>
    </div>
  );
}
