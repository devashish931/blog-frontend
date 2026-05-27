import { axiosClient } from "@/lib/axios";
import { BlogInputs } from "@/types/blog.types";

const BASE_ROUTE = "my/blogs";

export const createBlogService = async (data: BlogInputs) => {
  const response = await axiosClient.post(`${BASE_ROUTE}/create`, data);
  return response?.data;
};
