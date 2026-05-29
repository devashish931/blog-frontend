import { axiosClient } from "@/lib/axios";
import { PasswordChangeInputs } from "@/types/auth.types";

export const getMyInfo = async () => {
  const response = await axiosClient.get("me");
  return response?.data;
};

export const passwordChangeService = async (data: PasswordChangeInputs) => {
  const response = await axiosClient.patch("me/password", data);
  return response?.data;
};
