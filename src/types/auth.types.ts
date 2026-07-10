import { USER_ROLES } from "@/lib/enums";
import { Nullable, TImage } from "./common.types";

export interface IUser {
  email: string;
  password: string;
  name: string;
  username: string;
  avatar?: Nullable<TImage>;
  createdAt: Date;
  role?: USER_ROLES;
  bookmarks: string[]; // Array of blog slugs
  reportCount?: number;
}

export type LoginInputs = {
  email: string;
  password: string;
};

export type RegisterInputs = {
  name: string;
  username: string;
  email: string;
  otp: string;
  password: string;
  confirmPassword: string;
};

export type ForgotPasswordInputs = {
  email: string;
};

export type PasswordChangeInputs = {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
};

export type ResetPasswordInputs = {
  newPassword: string;
  confirmNewPassword: string;
};

export type ProfileUpdateInputs = {
  name: string;
  username: string;
  avatar?: Nullable<TImage>;
};

export interface UsersResponse {
  users: IUser[];
  pagination: {
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
    currentPage: number;
    limit: number;
  };
}
