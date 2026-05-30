"use client";

import { SearchInput } from "@/components/searchInput";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

interface BlogSearchProps {
  currentSearch?: string;
  placeholder?: string;
  debounceMs?: number;
  className?: string;
}

export function BlogSearch({
  currentSearch = "",
  placeholder = "Search posts…",
  debounceMs = 500,
  className,
}: BlogSearchProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(currentSearch);

  const pushSearch = (search: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (search) {
      params.set("search", search);
    } else {
      params.delete("search");
    }
    params.delete("page");
    const qs = params.toString();
    router.push(`${pathname}${qs ? `?${qs}` : ""}`);
  };

  return (
    <SearchInput
      value={value}
      onChange={setValue}
      onDebouncedChange={pushSearch}
      debounceMs={debounceMs}
      placeholder={placeholder}
      containerClassName={className}
    />
  );
}
