"use client";

import { SearchInput } from "@/components/searchInput";
import { SearchDialog } from "@/components/searchDialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ROUTES } from "@/lib/constants";
import { useAuth } from "@/store/auth.store";
import Link from "next/link";
import { Suspense, useRef, useState } from "react";
import { useInitializeAuth } from "@/hooks/useInitializeAuth";

export const Navbar = () => {
  const { isLoggedIn, isAuthInitializing, user } = useAuth();

  const [isSearchDialogOpen, setIsSearchDialogOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useInitializeAuth();

  const openSearchDialog = () => {
    setIsSearchDialogOpen(true);
  };

  const handleDialogOpenChange = (open: boolean) => {
    setIsSearchDialogOpen(open);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
        <Link
          href={ROUTES.home}
          className="font-semibold text-lg tracking-tight shrink-0"
        >
          Blogs
        </Link>

        <div className="flex items-center justify-between gap-2">
          <Suspense fallback={<div>Loading...</div>}>
            <SearchInput
              readOnly
              ref={inputRef}
              value={""}
              onClick={openSearchDialog}
              onChange={() => {}}
              placeholder="Search posts…"
              containerClassName="w-48"
              searchIconClassName="w-3 h-3"
              clearButtonClassName="right-0.5"
              className="h-7 text-xs pl-7 pr-7 cursor-pointer"
            />
          </Suspense>

          {isAuthInitializing ? null : (
            <nav className="flex items-center gap-1">
              {isLoggedIn ? (
                <Link href={ROUTES.my.dashboard} className="rounded-full">
                  <Avatar size="sm" className="w-9! h-9!">
                    <AvatarImage src={user?.avatar?.url || undefined} />
                    <AvatarFallback>
                      {(user?.name ?? user?.username ?? "U")
                        .split(" ")
                        .map((w: string) => w[0])
                        .join("")
                        .toUpperCase()
                        .slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                </Link>
              ) : (
                <>
                  <Link
                    href={ROUTES.auth.login}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-md hover:bg-muted"
                  >
                    Login
                  </Link>
                  <Link
                    href={ROUTES.auth.registration}
                    className="ml-1 inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground text-xs font-medium px-3 py-1.5 hover:opacity-90 transition-opacity"
                  >
                    Register
                  </Link>
                </>
              )}
            </nav>
          )}
        </div>
      </div>

      <SearchDialog
        open={isSearchDialogOpen}
        onOpenChange={handleDialogOpenChange}
      />
    </header>
  );
};
