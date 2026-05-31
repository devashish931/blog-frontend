"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface FilterSelectProps {
  value?: string;
  defaultValue: string;
  defaultLabel?: string;
  onSelect?: (value: string) => void;
  options: readonly { label: string; value: string }[];
  hidden?: boolean;
}

export const FilterSelect = ({
  value,
  defaultValue,
  defaultLabel,
  onSelect,
  options,
  hidden,
}: FilterSelectProps) => {
  if (hidden) return null;

  return (
    <Select value={value || defaultValue} onValueChange={onSelect}>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {defaultLabel && defaultValue ? (
            <SelectItem value={defaultValue}>{defaultLabel}</SelectItem>
          ) : null}
          {options.map(({ label, value }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};
