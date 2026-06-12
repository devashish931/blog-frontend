"use client";

import { useEffect } from "react";
import { cookieStore } from "@/lib/cookieStore";
import { COOKIE_KEYS } from "@/lib/enums";
import { useAuth } from "@/store/auth.store";
import { IUser } from "@/types/auth.types";
import { Nullable } from "@/types/common.types";

interface AuthInitiatorProps {
  userData: Nullable<IUser>;
}

export const AuthInitiator = ({ userData }: AuthInitiatorProps) => {
  const { setAuthState, setIsAuthInitializing } = useAuth();

  useEffect(() => {
    if (userData) {
      const token = cookieStore.getItem(COOKIE_KEYS.AUTH_TOKEN);
      const refreshToken = cookieStore.getItem(COOKIE_KEYS.REFRESH_TOKEN);

      setAuthState({
        isLoggedIn: true,
        isAuthInitializing: false,
        token,
        refreshToken,
        user: userData,
      });
    } else {
      setIsAuthInitializing(false);
    }
  }, [userData, setAuthState, setIsAuthInitializing]);

  return null;
};
