"use client";

import { useEffect } from "react";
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
      setAuthState({
        isLoggedIn: true,
        isAuthInitializing: false,
        user: userData,
      });
    } else {
      setIsAuthInitializing(false);
    }
  }, [userData, setAuthState, setIsAuthInitializing]);

  return null;
};
