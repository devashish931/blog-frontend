import { axiosClient } from "@/lib/axios";

const BASE_ROUTE = "blogs";

export const getBlogs = async () => {
  const response = await axiosClient.get(`${BASE_ROUTE}`);

  return response.data.data;
};

export const getSingleBlog = async (slug: string) => {
  const response = await axiosClient.get(`${BASE_ROUTE}/${slug}`);

  return response.data.data;
};
