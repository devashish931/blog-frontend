import type { Metadata } from "next";

import { AppConfigs } from "@/configs/env";
import { IBlog } from "@/types/blog.types";
import { Nullable, TImage } from "@/types/common.types";
import { ROUTES } from "./constants";

export const SITE = {
  name: "Blogs",
  description: "A place to share thoughts, ideas, and learnings.",
  url: new URL(AppConfigs.APP_URL),
};

export const absoluteUrl = (path: string) => new URL(path, SITE.url).toString();

export const blogUpdatedAt = (blog: IBlog) =>
  blog.updatedAt ?? blog.publishedAt ?? blog.createdAt;

interface SeoInput {
  /** `{ absolute }` skips the "| Blogs" suffix. */
  title: string | { absolute: string };
  description: string;
  path: string;
  image?: Nullable<TImage>;
  openGraph?: Metadata["openGraph"];
  noIndex?: boolean;
}

/** Page metadata: title, description, canonical URL and Open Graph (Twitter falls back to it). */
export function buildMetadata({
  title,
  description,
  path,
  image,
  openGraph,
  noIndex,
}: SeoInput): Metadata {
  const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      // Share cards show the plain title, without the "| Blogs" template suffix.
      title: typeof title === "string" ? title : title.absolute,
      siteName: SITE.name,
      url: path,
      images: image?.url,
      ...openGraph,
    },
  };
  if (noIndex) metadata.robots = { index: false, follow: true };
  return metadata;
}

/** schema.org BlogPosting structured data. */
export function blogJsonLd(blog: IBlog) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.description,
    image: blog.coverImage?.url,
    datePublished: blog.publishedAt ?? blog.createdAt,
    dateModified: blogUpdatedAt(blog),
    url: absoluteUrl(ROUTES.blogs.detail(blog.slug)),
    author: blog.author?.username && {
      "@type": "Person",
      name: blog.author.name ?? blog.author.username,
      url: absoluteUrl(ROUTES.authors.profile(blog.author.username)),
    },
  };
}
