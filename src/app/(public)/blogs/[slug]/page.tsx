import type { Metadata } from "next";
import { getDecodedParams } from "@/lib/utils";
import { cache } from "react";

import { BlogDetail } from "@/components/blogDetail";
import { EmptyBlogDetail } from "@/components/empty";
import { ROUTES } from "@/lib/constants";
import { blogJsonLd, blogUpdatedAt, buildMetadata } from "@/lib/seo";
import { getAllPublishedBlogs, getSingleBlog } from "@/services/blogs.service";
import { ApiError } from "@/lib/error";
import { BLOG_STATUS, IBlog } from "@/types/blog.types";
import { Nullable } from "@/types/common.types";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

// Static: built at deploy, regenerated in the background at most every 5 minutes.
// force-static makes cookies() empty, so axiosClient sends no visitor cookies.
export const dynamic = "force-static";
export const revalidate = 300;

// Prerender published posts; any other slug is generated on its first visit.
export async function generateStaticParams() {
  const blogs = await getAllPublishedBlogs().catch(() => []); // API down at build: render on demand
  return blogs.map(({ slug }) => ({ slug }));
}

// Shared by generateMetadata and the page so the blog is fetched once per render.
// Other errors are thrown so a failed regeneration keeps the last good page.
const getBlog = cache(async (slug: string): Promise<Nullable<IBlog>> => {
  try {
    return await getSingleBlog(slug);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
});

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await getDecodedParams(params);
  const blog = await getBlog(slug);

  if (!blog) return { title: "Post not found", robots: { index: false } };

  return buildMetadata({
    title: blog.title,
    description: blog.description,
    path: ROUTES.blogs.detail(blog.slug),
    image: blog.coverImage,
    noIndex: blog.status !== BLOG_STATUS.PUBLISHED,
    openGraph: {
      type: "article",
      publishedTime: blog.publishedAt ?? undefined,
      modifiedTime: blogUpdatedAt(blog),
      tags: blog.tags,
    },
  });
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await getDecodedParams(params);
  const blogData = await getBlog(slug);

  if (!blogData) {
    return (
      <div className="max-w-4xl mx-auto w-full px-4 py-10">
        <EmptyBlogDetail />
      </div>
    );
  }

  return (
    <>
      <script
        type="application/ld+json"
        // "<" escaped so post content can't close the script tag
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogJsonLd(blogData)).replace(/</g, "\\u003c"),
        }}
      />
      <BlogDetail blog={blogData} backHref={ROUTES.blogs.list} />
    </>
  );
}
