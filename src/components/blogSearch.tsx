"use client";

import { SearchInput } from "@/components/searchInput";
import { usePathname, useRouter } from "next/navigation";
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
  const [value, setValue] = useState(currentSearch);

  const pushSearch = (search: string) => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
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
