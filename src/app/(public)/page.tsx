import BlogList from "@/components/blogList";
import { Category } from "@/components/category";

import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

import { getBlogs } from "@/services/blogs.service";
import { getCategories } from "@/services/category.service";
import { ICategory } from "@/types/category.types";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: { absolute: SITE.name },
  description: SITE.description,
  path: ROUTES.home,
});

export default async function Home({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const { category: categoryQuery } = await searchParams;
  const [categoriesData, blogsData] = await Promise.all([
    getCategories({}),
    getBlogs({ limit: 10, category: categoryQuery }),
  ]);
  const blogs = blogsData?.blogs;
  const categories = [
    { name: "All", slug: "" },
    ...(categoriesData?.categories || []),
  ];

  return (
    <>
      <section className="flex flex-col items-center justify-center gap-5 px-4 py-20 text-center border-b border-border">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold tracking-tight">Blogs</h1>
          <p className="text-muted-foreground max-w-md text-sm leading-relaxed">
            Read, write, and share your thoughts with the world.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href={ROUTES.blogs.list}
            className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground text-sm font-medium px-5 py-2 hover:opacity-90 transition-opacity"
          >
            Browse Posts
          </Link>
          <Link
            href={ROUTES.my.blogs.create}
            className="inline-flex items-center justify-center rounded-md border border-border text-sm font-medium px-5 py-2 hover:bg-muted transition-colors"
          >
            Write a Post
          </Link>
        </div>
      </section>

      <section className="max-w-4xl mx-auto w-full px-4 py-10 flex flex-col gap-6">
        {categories.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap">
            {categories.map((category: ICategory) => (
              <Link
                key={category.slug}
                href={{
                  pathname: ROUTES.home,
                  query: category.slug ? { category: category.slug } : {},
                }}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Category
                  size="md"
                  key={category.slug}
                  {...category}
                  className={cn(
                    "block sm:text-[13px] bg-white border-2 border-gray-200",
                    {
                      "bg-black text-white":
                        category.slug === (categoryQuery || ""),
                    },
                  )}
                />
              </Link>
            ))}
          </div>
        )}

        <BlogList blogs={blogs} />

        {blogs?.length > 5 && (
          <Link
            href={ROUTES.blogs.list}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors self-start"
          >
            View all posts →
          </Link>
        )}
      </section>
    </>
  );
}
