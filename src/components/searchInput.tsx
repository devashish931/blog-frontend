"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDebounce } from "@/hooks/useDebounce";
import { Button } from "./ui/button";
import { InputField } from "./inputField";

export interface SearchInputProps extends Omit<
  React.ComponentProps<"input">,
  "onChange" | "value"
> {
  value: string;
  onChange: (value: string) => void;
  onDebouncedChange?: (value: string) => void;
  debounceMs?: number;
  onClear?: () => void;
  containerClassName?: string;
  searchIconClassName?: string;
  clearButtonClassName?: string;
}

const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  (
    {
      value,
      onChange,
      onDebouncedChange,
      debounceMs = 500,
      onClear,
      placeholder = "Search…",
      className,
      containerClassName,
      searchIconClassName,
      clearButtonClassName,
      ...props
    },
    ref,
  ) => {
    const debouncedValue = useDebounce(value, debounceMs);
    const isFirstRender = React.useRef(true);

    React.useEffect(() => {
      if (isFirstRender.current) {
        isFirstRender.current = false;
        return;
      }
      onDebouncedChange?.(debouncedValue);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedValue]);

    const handleClear = () => {
      onChange("");
      onDebouncedChange?.("");
      onClear?.();
    };

    return (
      <div className={cn("relative flex items-center", containerClassName)}>
        <Search
          className={cn(
            "absolute left-2.5 size-3.5 text-muted-foreground pointer-events-none",
            searchIconClassName,
          )}
        />
        <InputField
          ref={ref}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cn("pl-8", value ? "pr-8" : "pr-3", className)}
          {...props}
        />
        {value && (
          <Button
            type="button"
            onClick={handleClear}
            className={cn("absolute right-2.5", clearButtonClassName)}
            variant="ghost"
            size="icon-sm"
            aria-label="Clear search"
          >
            <X className="size-3.5" />
          </Button>
        )}
      </div>
    );
  },
);
SearchInput.displayName = "SearchInput";

export { SearchInput };
