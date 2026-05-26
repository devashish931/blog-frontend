import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getValidationErrors(errors: Record<string, any>) {
  if (!errors || typeof errors !== "object") return null;

  return (
    Object.values(errors)
      ?.map((error: any) => error?.message?.split(" - ")[1])
      ?.join("\n") || null
  );
}

export function isOnClient() {
  return typeof window !== "undefined";
}
