import { IUser } from "@/types/auth.types";
import { Nullable } from "@/types/common.types";
import { create } from "zustand";

interface AuthState {
  isAuthInitializing: boolean;
  isLoggedIn: boolean;
  user: Nullable<IUser>;
  token: Nullable<string>;
  refreshToken: Nullable<string>;
}

interface AuthActions {
  setAuthState: (state: Partial<AuthState>) => void;
  setToken: (token: string, refreshToken: string) => void;
  setIsAuthInitializing: (value: boolean) => void;
  resetAuthState: () => void;
}

export const useAuth = create<AuthState & AuthActions>((set) => ({
  isAuthInitializing: true,
  isLoggedIn: false,
  user: null,
  token: null,
  refreshToken: null,
  setAuthState: (state) => set(state),
  setToken: (token, refreshToken) =>
    set((state) => ({ ...state, token, refreshToken })),
  setIsAuthInitializing: (value) =>
    set((state) => ({ ...state, isAuthInitializing: value })),
  resetAuthState: () =>
    set({ isLoggedIn: false, user: null, token: null, refreshToken: null }),
}));
