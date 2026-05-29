"use client";

import { cn } from "@/lib/utils";

import { Button } from "./ui/button";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { MoveLeftIcon } from "lucide-react";

interface BackButtonProps {
  label: string;
  href?: string;
  className?: string;
  hideIcon?: boolean;
}

const linkStyles =
  "inline-flex items-center gap-1 w-fit text-sm text-muted-foreground hover:text-foreground transition-colors w-fit cursor-pointer";

export const BackButton = ({
  label,
  href,
  className,
  hideIcon = false,
}: BackButtonProps) => {
  const { back } = useRouter();

  if (href) {
    return (
      <Link
        className={cn(linkStyles, "hover:underline", className)}
        href={href}
      >
        {!hideIcon && <MoveLeftIcon className="w-5 h-5" />} {label}
      </Link>
    );
  }

  return (
    <Button variant="link" className={cn(linkStyles, className)} onClick={back}>
      {!hideIcon && <MoveLeftIcon className="w-5! h-5!" />} {label}
    </Button>
  );
};
