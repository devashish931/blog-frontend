import { axiosClient } from "@/lib/axios";
import { getSanitizedQuery } from "@/lib/utils";

const BASE_ROUTE = "categories";

export const getCategories = async (
  queryObject: { search?: string; limit?: number; active?: string } = {},
) => {
  const queryString = getSanitizedQuery(queryObject);
  const response = await axiosClient.get(
    `${BASE_ROUTE}${queryString ? `?${queryString}` : ""}`,
  );
  return response.data.data;
};

export const getCategory = async (slug: string) => {
  const queryString = getSanitizedQuery({ active: "all" });
  const response = await axiosClient.get(
    `${BASE_ROUTE}/${slug}${queryString ? `?${queryString}` : ""}`,
  );
  console.log("response category", response.data);

  return response.data.data;
};

export const createCategory = async (data: { name: string }) => {
  const response = await axiosClient.post(`admin/${BASE_ROUTE}`, data);
  return response.data.data;
};

export const updateCategory = async (slug: string, data: { name: string }) => {
  const response = await axiosClient.patch(`admin/${BASE_ROUTE}/${slug}`, data);
  return response.data.data;
};

export const deleteCategory = async (slug: string) => {
  const response = await axiosClient.delete(`admin/${BASE_ROUTE}/${slug}`);
  return response.data;
};

export const activateCategory = async (slug: string) => {
  const response = await axiosClient.patch(
    `admin/${BASE_ROUTE}/${slug}/activate`,
  );
  return response.data;
};

export const deactivateCategory = async (slug: string) => {
  const response = await axiosClient.patch(
    `admin/${BASE_ROUTE}/${slug}/deactivate`,
  );
  return response.data;
};
