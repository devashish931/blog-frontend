import { axiosClient } from "@/lib/axios";
import { getSanitizedQuery } from "@/lib/utils";
import {
  PasswordChangeInputs,
  ProfileUpdateInputs,
  UsersResponse,
} from "@/types/auth.types";
import { AxiosRequestConfig } from "axios";

export const getUserInfo = async (username: string) => {
  const response = await axiosClient.get(`users/${username}`);
  return response?.data;
};

export const getMyInfo = async (config?: AxiosRequestConfig) => {
  const response = await axiosClient.get("me", config);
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

export const getMyStats = async () => {
  const response = await axiosClient.get("me/stats");
  return response?.data?.data;
};

export const getUsers = async (params?: {
  search?: string;
  page?: number;
  limit?: number;
  reported?: string;
}) => {
  const query = params ? getSanitizedQuery(params) : "";
  const response = await axiosClient.get(
    `admin/users${query ? `?${query}` : ""}`,
  );
  return response?.data?.data;
};

export const deactivateUser = async (username: string) => {
  const response = await axiosClient.patch(`users/${username}/deactivate`);
  return response?.data;
};

export const reportUser = async (username: string, reason: string) => {
  const response = await axiosClient.patch(`users/${username}/report`, {
    reason,
  });
  return response?.data;
};

export const getReportedUsers = async (params?: {
  page?: number;
  limit?: number;
  sort?: string;
  category?: string;
  search?: string;
  dateRange?: string;
}): Promise<UsersResponse> => {
  const query = getSanitizedQuery({
    ...params,
  });
  const response = await axiosClient.get(
    `admin/users/reported${query ? `?${query}` : ""}`,
  );
  return response.data.data;
};
