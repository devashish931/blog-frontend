import { IUser } from "@/types/auth.type";
import { Nullable } from "@/types/common.types";
import { create } from "zustand";

interface AuthState {
  isLoggedIn: boolean;
  user: Nullable<IUser>;
  token: Nullable<string>;
}

interface AuthActions {
  setAuthState: (state: Partial<AuthState>) => void;
  setToken: (token: string) => void;
  resetAuthState: () => void;
}

export const useAuth = create<AuthState & AuthActions>((set) => ({
  isLoggedIn: false,
  user: null,
  token: null,
  setAuthState: (state) => set(state),
  setToken: (token) => set((state) => ({ ...state, token })),
  resetAuthState: () => set({ isLoggedIn: false, user: null, token: null }),
}));
