import { axiosClient } from "@/lib/axios";
import { getSanitizedQuery } from "@/lib/utils";

const BASE_ROUTE = "categories";

export const getCategories = async (
  queryObject: { search?: string; limit?: number } = {},
) => {
  const queryString = getSanitizedQuery(queryObject);
  const response = await axiosClient.get(
    `${BASE_ROUTE}${queryString ? `?${queryString}` : ""}`,
  );
  return response.data.data;
};
