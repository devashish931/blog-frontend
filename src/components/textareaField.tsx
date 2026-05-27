import React, { JSX } from "react";
import { Field, FieldError, FieldLabel } from "./ui/field";
import { cn } from "@/lib/utils";
import { Textarea } from "./ui/textarea";

export interface TextareaFieldProps extends React.ComponentProps<"textarea"> {
  label: string;
  error?: string;
}

const InputClass = cn(
  "flex h-9 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
);

export const TextareaField = ({
  label,
  id,
  className,
  error,
  required,
  name,
  ...restProps
}: TextareaFieldProps): JSX.Element => {
  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor={id || name} className="gap-0.5">
        {label}
        {required && <span className="text-destructive">*</span>}
      </FieldLabel>

      <Textarea
        id={id || name}
        className={cn(InputClass, className)}
        {...restProps}
        name={name}
        aria-invalid={!!error}
      />

      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
};
