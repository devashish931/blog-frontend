import type { MetadataRoute } from "next";

import { ROUTES } from "@/lib/constants";
import { absoluteUrl, blogUpdatedAt } from "@/lib/seo";
import {
  getAllPublishedBlogs,
  getAuthorUsernames,
} from "@/services/blogs.service";

// Render on request: the API may not be reachable at build time.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogs = await getAllPublishedBlogs().catch((error) => {
    console.error("Error while building sitemap:", error);
    return [];
  });

  return [
    { url: absoluteUrl(ROUTES.home) },
    { url: absoluteUrl(ROUTES.blogs.list) },
    ...blogs.map((blog) => ({
      url: absoluteUrl(ROUTES.blogs.detail(blog.slug)),
      lastModified: blogUpdatedAt(blog),
    })),
    ...getAuthorUsernames(blogs).map((username) => ({
      url: absoluteUrl(ROUTES.authors.profile(username)),
    })),
  ];
}
