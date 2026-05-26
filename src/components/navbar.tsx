"use client";

import { ROUTES } from "@/lib/constants";
import { useAuth } from "@/store/auth.store";
import Link from "next/link";

export const Navbar = () => {
  const { isLoggedIn } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link
          href={ROUTES.HOME}
          className="font-semibold text-lg tracking-tight"
        >
          Blogs
        </Link>
        <nav className="flex items-center gap-1">
          {isLoggedIn ? (
            <>
              <Link
                href={ROUTES.MY_PROFILE}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-md hover:bg-muted"
              >
                Profile
              </Link>
              <Link
                href={ROUTES.MY_DASHBOARD}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-md hover:bg-muted"
              >
                My Space
              </Link>
            </>
          ) : (
            <>
              <Link
                href={ROUTES.LOGIN}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-md hover:bg-muted"
              >
                Login
              </Link>
              <Link
                href={ROUTES.REGISTRATION}
                className="ml-1 inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground text-xs font-medium px-3 py-1.5 hover:opacity-90 transition-opacity"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};
