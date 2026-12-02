"use client";

import { useEffect } from "react";
import { getMyInfo } from "@/services/user.service";
import { useAuth } from "@/store/auth.store";

export const useInitializeAuth = () => {
  const { setAuthState, isAuthInitializing } = useAuth();

  useEffect(() => {
    if (!isAuthInitializing) return;
    const controller = new AbortController();

    const initializeAuth = async () => {
      try {
        const { data } = await getMyInfo({
          signal: controller.signal,
        });

        setAuthState({
          user: data,
          isLoggedIn: !!data,
          isAuthInitializing: false,
        });
      } catch (error) {
        if (controller.signal.aborted) return;

        setAuthState({
          user: null,
          isLoggedIn: false,
          isAuthInitializing: false,
        });

        console.error("Auth initialization failed:", error);
      }
    };

    initializeAuth();

    return () => controller.abort();
  }, [setAuthState, isAuthInitializing]);
};
