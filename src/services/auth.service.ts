import { axiosClient } from "@/lib/axios";
import { LoginInputs, RegisterInputs } from "@/types/auth.types";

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
