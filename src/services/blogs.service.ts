import { axiosClient } from "@/lib/axios";

export const getBlogs = async () => {
  const response = await axiosClient.get("/blogs");

  return response.data.data;
};

export const getSingleBlog = async (slug: string) => {
  const response = await axiosClient.get(`/blogs/${slug}`);

  return response.data.data;
};
