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

export const getSanitizedQuery = (queryObject: Record<string, any>) => {
  const searchParams = new URLSearchParams();

  Object.entries(queryObject)?.forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.set(key, String(value));
    }
  });

  return searchParams?.toString();
};

export function formatDate(dateStr: string) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return formatter.format(new Date(dateStr));
}
