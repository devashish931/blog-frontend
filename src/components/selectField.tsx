"use client";

import React, { ChangeEvent, JSX, useEffect, useState } from "react";
import { Field, FieldError, FieldLabel } from "./ui/field";
import { Select as SelectPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { InputField } from "./inputField";
import { useDebounce } from "@/hooks/useDebounce";

import { SearchIcon } from "lucide-react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

export interface SelectFieldProps<
  T extends FieldValues,
> extends React.ComponentProps<typeof SelectPrimitive.Root> {
  name: Path<T>;
  label: string;
  error?: string;
  className?: string;
  options?: { label: string; value: string }[];
  searchable?: boolean;
  onSearchChange?: (value: string) => void;
  control: Control<T>;
}

const InputClass = cn(
  "flex w-full !h-9 rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
);

export const SelectField = <T extends FieldValues>({
  label,

  className,
  error,
  required,
  name,
  options = [],
  searchable = false,
  onSearchChange,
  control,
}: SelectFieldProps<T>): JSX.Element => {
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    if (searchable) {
      onSearchChange?.(debouncedSearch);
    }
  }, [debouncedSearch, searchable, onSearchChange]);

  const searchChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event?.target?.value;
    setSearch(value?.trim());
  };

  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor={name} className="gap-0.5">
        {label}
        {required && <span className="text-destructive">*</span>}
      </FieldLabel>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select
            name={name}
            value={field?.value}
            onValueChange={field?.onChange}
          >
            <SelectTrigger
              id={name}
              aria-invalid={!!error}
              className={cn(InputClass, className)}
            >
              <SelectValue placeholder="Select Category" />
            </SelectTrigger>
            <SelectContent position={"popper"}>
              {searchable && (
                <div className="relative p-1 pb-0">
                  <InputField
                    id="select-input"
                    name="select-input"
                    value={search}
                    onChange={searchChangeHandler}
                    className="border-gray-500 pl-8 h-8"
                    placeholder="Search in options"
                  />
                  <SearchIcon className="absolute top-3 left-3 text-gray-300 w-4 h-4" />
                </div>
              )}
              <SelectGroup>
                {options?.length ? (
                  options?.map(({ label, value }) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))
                ) : (
                  <p className="px-2 py-2.5 text-sm">No Select Items</p>
                )}
              </SelectGroup>
            </SelectContent>
          </Select>
        )}
      ></Controller>

      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
};
