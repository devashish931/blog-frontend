import { axiosClient } from "@/lib/axios";
import {
  LoginInputs,
  RegisterInputs,
  ResetPasswordInputs,
} from "@/types/auth.types";

const BASE_ROUTE = "auth";

export const loginService = async (data: LoginInputs) => {
  const response = await axiosClient.post(`${BASE_ROUTE}/login`, data);

  return response?.data;
};

export const getRegistrationOTPService = async (email: string) => {
  const response = await axiosClient.post(`${BASE_ROUTE}/register/otp`, {
    email,
    purpose: "email_verification",
  });

  return response?.data;
};

export const registrationService = async (data: RegisterInputs) => {
  const response = await axiosClient.post(`${BASE_ROUTE}/register`, data);

  return response?.data;
};

export const logoutService = async () => {
  const response = await axiosClient.post(`${BASE_ROUTE}/logout`);

  return response?.data;
};

export const sendPasswordResetLinkService = async (email: string) => {
  const response = await axiosClient.post(`${BASE_ROUTE}/forgot-password`, {
    email,
  });

  return response?.data;
};

export const resetPasswordService = async (
  data: ResetPasswordInputs & { token: string },
) => {
  const response = await axiosClient.post(`${BASE_ROUTE}/reset-password`, data);

  return response?.data;
};
