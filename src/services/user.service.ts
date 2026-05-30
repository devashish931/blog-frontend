import { axiosClient } from "@/lib/axios";
import { PasswordChangeInputs, ProfileUpdateInputs } from "@/types/auth.types";

export const getMyInfo = async () => {
  const response = await axiosClient.get("me");
  return response?.data;
};

export const passwordChangeService = async (data: PasswordChangeInputs) => {
  const response = await axiosClient.patch("me/password", data);
  return response?.data;
};

export const updateMyProfile = async (data: ProfileUpdateInputs) => {
  const response = await axiosClient.patch("me", data);
  return response?.data;
};
