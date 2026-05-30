"use client";

import { SearchInput } from "@/components/searchInput";
import { ROUTES } from "@/lib/constants";
import { useAuth } from "@/store/auth.store";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

export const Navbar = () => {
  const { isLoggedIn, isAuthInitializing } = useAuth();
  const router = useRouter();

  const [searchValue, setSearchValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearchBlur = () => {};

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
        <Link
          href={ROUTES.home}
          className="font-semibold text-lg tracking-tight shrink-0"
        >
          Blogs
        </Link>

        <div className="flex items-center justify-between gap-1">
          <SearchInput
            ref={inputRef}
            value={searchValue}
            onChange={setSearchValue}
            onBlur={handleSearchBlur}
            placeholder="Search posts…"
            containerClassName="w-48"
            searchIconClassName="w-3 h-3"
            clearButtonClassName="right-0.5"
            className="h-7 text-xs pl-7 pr-7"
          />

          {isAuthInitializing ? null : (
            <nav className="flex items-center gap-1">
              {isLoggedIn ? (
                <>
                  <Link
                    href={ROUTES.my.profile.root}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-md hover:bg-muted"
                  >
                    Profile
                  </Link>
                  <Link
                    href={ROUTES.my.dashboard}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-md hover:bg-muted"
                  >
                    My Space
                  </Link>
                </>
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
    </header>
  );
};
