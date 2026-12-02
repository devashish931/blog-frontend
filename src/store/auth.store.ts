import { IUser } from "@/types/auth.types";
import { Nullable } from "@/types/common.types";
import { create } from "zustand";

interface AuthState {
  isAuthInitializing: boolean;
  isLoggedIn: boolean;
  user: Nullable<IUser>;
}

interface AuthActions {
  setAuthState: (state: Partial<AuthState>) => void;
  setIsAuthInitializing: (value: boolean) => void;
  resetAuthState: () => void;
}

export const useAuth = create<AuthState & AuthActions>((set) => ({
  isAuthInitializing: true,
  isLoggedIn: false,
  user: null,
  setAuthState: (state) => set(state),
  setIsAuthInitializing: (value) =>
    set((state) => ({ ...state, isAuthInitializing: value })),
  resetAuthState: () => set({ isLoggedIn: false, user: null }),
}));
