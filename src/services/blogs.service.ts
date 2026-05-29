import { axiosClient } from "@/lib/axios";
import { BlogInputs } from "@/types/blog.types";

const BASE_ROUTE = "blogs";

export const getBlogs = async () => {
  const response = await axiosClient.get(`${BASE_ROUTE}`);
  return response.data.data;
};

export const getSingleBlog = async (slug: string) => {
  const response = await axiosClient.get(`${BASE_ROUTE}/${slug}`);
  return response.data.data;
};

export const createMyBlog = async (data: BlogInputs) => {
  const response = await axiosClient.post(BASE_ROUTE, data);
  return response?.data;
};

export const getMyBlogs = async () => {
  const response = await axiosClient.get(`${BASE_ROUTE}/mine`);
  return response.data.data;
};

export const getMySingleBlog = async (slug: string) => {
  const response = await axiosClient.get(`${BASE_ROUTE}/mine/${slug}`);
  return response.data.data;
};

export const updateMyBlog = async (slug: string, data: BlogInputs) => {
  const response = await axiosClient.patch(`${BASE_ROUTE}/${slug}`, data);
  return response?.data;
};

export const deleteMyBlog = async (slug: string) => {
  const response = await axiosClient.delete(`${BASE_ROUTE}/${slug}`);
  return response?.data;
};

export const publishMyBlog = async (slug: string) => {
  const response = await axiosClient.patch(`${BASE_ROUTE}/${slug}/publish`);
  return response?.data;
};

export const unpublishMyBlog = async (slug: string) => {
  const response = await axiosClient.patch(`${BASE_ROUTE}/${slug}/unpublish`);
  return response?.data;
};
