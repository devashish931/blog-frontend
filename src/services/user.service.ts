import { axiosClient } from "@/lib/axios";
import { PasswordChangeInputs } from "@/types/auth.types";

const BASE_ROUTE = "my";

export const getMyInfo = async () => {
  const response = await axiosClient.get(`${BASE_ROUTE}/info`);
  return response?.data;
};

export const passwordChangeService = async (data: PasswordChangeInputs) => {
  const response = await axiosClient.post(
    `${BASE_ROUTE}/password-change`,
    data,
  );

  return response?.data;
};

export const getMyBlogs = async () => {
  const response = await axiosClient.get(`${BASE_ROUTE}/blogs`);

  return response.data.data;
};
