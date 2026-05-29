import React, { JSX } from "react";
import { Field, FieldError, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import { cn } from "@/lib/utils";

export interface InputFieldProps extends React.ComponentProps<"input"> {
  label?: string;
  error?: string;
  InputCustom?: (props: React.ComponentProps<"input">) => JSX.Element;
}

const InputClass = cn(
  "flex h-9 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
);

export const InputField = ({
  label,
  id,
  className,
  error,
  required,
  name,
  InputCustom,
  ...restProps
}: InputFieldProps): JSX.Element => {
  const InputComponent = InputCustom || Input;

  return (
    <Field data-invalid={!!error}>
      {label && (
        <FieldLabel htmlFor={id || name} className="gap-0.5">
          {label}
          {required && <span className="text-destructive">*</span>}
        </FieldLabel>
      )}

      <InputComponent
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
