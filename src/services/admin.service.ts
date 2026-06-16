import { axiosClient } from "@/lib/axios";

export interface AdminStats {
  users: {
    total: number;
    reported: number;
  };
  blogs: {
    total: number;
    published: number;
    reported: number;
  };
  categories: {
    total: number;
    active: number;
    inactive: number;
  };
}

export const getAdminStats = async (): Promise<AdminStats> => {
  const response = await axiosClient.get("admin/stats");
  return response?.data?.data;
};
