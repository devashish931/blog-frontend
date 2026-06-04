"use client";

import React, { JSX } from "react";
import { Field, FieldError, FieldLabel } from "./ui/field";
import { cn } from "@/lib/utils";
import { Textarea } from "./ui/textarea";
import { Control, FieldValues, Path, useWatch } from "react-hook-form";

export interface TextareaFieldProps<
  T extends FieldValues,
> extends React.ComponentProps<"textarea"> {
  name: Path<T>;
  label: string;
  error?: string;
  control: Control<T>;
}

const InputClass = cn(
  "flex h-9 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
);

export const TextareaField = <T extends FieldValues>({
  label,
  id,
  className,
  error,
  required,
  name,
  maxLength,
  control,
  ...restProps
}: TextareaFieldProps<T>): JSX.Element => {
  const currentValue = useWatch({
    control,
    name,
    disabled: !maxLength,
  });

  const currentLength = currentValue?.length || 0;

  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor={id || name} className="gap-0.5">
        {label}
        {required && <span className="text-destructive">*</span>}
      </FieldLabel>
      <div className="relative">
        <Textarea
          id={id || name}
          className={cn(InputClass, className)}
          {...restProps}
          name={name}
          aria-invalid={!!error}
          maxLength={maxLength}
        />
        {maxLength && (
          <span
            className={cn(
              "absolute bottom-0 right-0 text-muted-foreground py-0.5 px-1 w-fit! inline text-xs",
              currentLength >= maxLength ? "text-destructive" : "",
            )}
          >
            {currentLength}/{maxLength}
          </span>
        )}
      </div>

      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
};
