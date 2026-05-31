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

  if (!queryObject) return "";

  Object.entries(queryObject)?.forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.set(key, String(value));
    }
  });

  return searchParams?.toString();
};

export function getReadingTime(content: string) {
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / 200);
  return `${minutes} min read`;
}

export function formatDate(dateStr: string) {
  const date = new Date(dateStr);

  if (isNaN(date.getTime())) return "";

  const currentYear = new Date().getFullYear();
  const isPastYear = date.getFullYear() < currentYear;

  const options: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
    ...(isPastYear && { year: "numeric" }),
  };

  return new Intl.DateTimeFormat("en-US", options).format(date);
}
