import { BLOG_STATUS, BlogInputs, IBlog } from "@/types/blog.types";
import { getSanitizedQuery } from "@/lib/utils";
import { axiosClient } from "@/lib/axios";
import { AppConfigs } from "@/configs/env";

const BASE_ROUTE = "blogs";

export interface BlogQueryParams {
  search?: string;
  status?: string;
  sort?: string;
  category?: string;
  dateRange?: string;
  author?: string;
  page?: number;
  limit?: number;
}

export interface BlogsResponse {
  blogs: IBlog[];
  pagination: {
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
    currentPage: number;
    limit: number;
  };
}

export const getBlogs = async (
  params?: BlogQueryParams,
): Promise<BlogsResponse> => {
  const query = params ? getSanitizedQuery(params) : "";
  const response = await axiosClient.get(
    `${BASE_ROUTE}${query ? `?${query}` : ""}`,
  );
  return response.data.data;
};

/**
 * All published blogs, for the sitemap and static generation. Uses fetch instead of
 * axiosClient: it runs at build time (no request cookies) and Next caches it for an hour.
 */
export const getAllPublishedBlogs = async () => {
  const blogs: IBlog[] = [];
  for (let page = 1; ; page++) {
    const url = new URL(
      `${BASE_ROUTE}?page=${page}&limit=100`,
      AppConfigs.API_URL,
    );
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error(`Blogs request failed (${res.status})`);

    const { data }: { data: BlogsResponse } = await res.json();
    blogs.push(...data.blogs);
    if (!data.pagination.hasNextPage) return blogs;
  }
};

/** Unique author usernames of the given blogs. */
export const getAuthorUsernames = (blogs: IBlog[]) => [
  ...new Set(blogs.flatMap((blog) => blog.author?.username ?? [])),
];

export const getSingleBlog = async (slug: string) => {
  const response = await axiosClient.get(`${BASE_ROUTE}/${slug}`);
  return response.data.data;
};

export const getMyBlogs = async (
  params?: BlogQueryParams,
): Promise<BlogsResponse> => {
  const query = params ? getSanitizedQuery(params) : "";
  const response = await axiosClient.get(
    `${BASE_ROUTE}/mine${query ? `?${query}` : ""}`,
  );
  return response.data.data;
};

export const getMySingleBlog = async (slug: string) => {
  const response = await axiosClient.get(`${BASE_ROUTE}/mine/${slug}`);
  return response.data.data;
};

export const createMyBlog = async (data: BlogInputs) => {
  const response = await axiosClient.post(BASE_ROUTE, data);
  return response?.data;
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
  const response = await axiosClient.patch(`${BASE_ROUTE}/${slug}/un-publish`);
  return response?.data;
};

export const archiveMyBlog = async (slug: string) => {
  const response = await axiosClient.patch(`${BASE_ROUTE}/${slug}/archive`);
  return response?.data;
};

export const unarchiveMyBlog = async (slug: string) => {
  const response = await axiosClient.patch(`${BASE_ROUTE}/${slug}/un-archive`);
  return response?.data;
};

export const bookmarkMyBlog = async (slug: string) => {
  const response = await axiosClient.patch(`${BASE_ROUTE}/${slug}/bookmark`);
  return response?.data;
};

export const unBookmarkMyBlog = async (slug: string) => {
  const response = await axiosClient.patch(`${BASE_ROUTE}/${slug}/un-bookmark`);
  return response?.data;
};

export const reportBlog = async (slug: string, reason: string) => {
  const response = await axiosClient.patch(`${BASE_ROUTE}/${slug}/report`, {
    reason,
  });
  return response?.data;
};

export const getReportedBlogs = async (params?: {
  page?: number;
  limit?: number;
  sort?: string;
  category?: string;
  search?: string;
  dateRange?: string;
}): Promise<BlogsResponse> => {
  const query = getSanitizedQuery({
    status: BLOG_STATUS.PUBLISHED,
    ...params,
  });
  const response = await axiosClient.get(
    `admin/${BASE_ROUTE}/reported${query ? `?${query}` : ""}`,
  );
  return response.data.data;
};

export const deactivateBlog = async (slug: string) => {
  const response = await axiosClient.patch(`${BASE_ROUTE}/${slug}/deactivate`);
  return response?.data;
};

export const getAdminBlogs = async (
  params?: BlogQueryParams,
): Promise<BlogsResponse> => {
  const query = params ? getSanitizedQuery(params) : "";
  const response = await axiosClient.get(
    `admin/${BASE_ROUTE}${query ? `?${query}` : ""}`,
  );
  return response.data.data;
};

export const getAdminSingleBlog = async (slug: string) => {
  const response = await axiosClient.get(`admin/${BASE_ROUTE}/${slug}`);
  return response.data.data;
};
