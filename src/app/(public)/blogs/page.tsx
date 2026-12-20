import { BlogsLoadMore } from "@/components/blogsLoadMore";
import { Search } from "@/components/search";

import { ROUTES } from "@/lib/constants";

import { getBlogs } from "@/services/blogs.service";
import { getCategories } from "@/services/category.service";
import { IBlog } from "@/types/blog.types";
import { ICategory } from "@/types/category.types";
import Link from "next/link";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { PenLine } from "lucide-react";
import { Filter } from "@/components/filter";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

const LIMIT = 10;

interface BlogsPageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
    sort?: string;
    dateRange?: string;
  }>;
}

export async function generateMetadata({
  searchParams,
}: BlogsPageProps): Promise<Metadata> {
  const { search, sort, dateRange } = await searchParams;
  return buildMetadata({
    title: "All posts",
    description: "Browse the latest posts from every author and category.",
    path: ROUTES.blogs.list,
    noIndex: Boolean(search || sort || dateRange), // search results aren't worth indexing
  });
}

export default async function BlogsPage({ searchParams }: BlogsPageProps) {
  const { search, category, sort, dateRange } = await searchParams;

  let blogs: IBlog[] = [];
  let total = 0;
  let hasMore = true;
  let categories: ICategory[] = [];

  try {
    const [blogsData, categoriesData] = await Promise.all([
      getBlogs({ search, category, sort, page: 1, limit: LIMIT, dateRange }),
      getCategories({}),
    ]);

    blogs = blogsData?.blogs || [];
    total = blogsData?.pagination?.total ?? blogs.length;
    hasMore = blogsData?.pagination?.hasNextPage;
    categories = Array.isArray(categoriesData)
      ? categoriesData
      : categoriesData?.categories || [];
  } catch (error) {
    console.error("Error fetching blogs:", error);
  }

  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-10 flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <h1 className="text-2xl font-bold tracking-tight">All Posts</h1>
          <p className="text-xs text-muted-foreground">
            {total} {total === 1 ? "post" : "posts"}
            {search && (
              <span className="ml-1">
                for &ldquo;<span className="text-foreground">{search}</span>
                &rdquo;
              </span>
            )}
          </p>
        </div>
        <Button asChild size="sm">
          <Link href={ROUTES.my.blogs.create}>
            <PenLine className="size-3" />
            New Post
          </Link>
        </Button>
      </div>

      <div className="flex flex-col gap-3">
        <Suspense>
          <Search currentSearch={search} placeholder="Search posts…" />
        </Suspense>
        <Suspense>
          <Filter
            hide={{ status: true }}
            currentSort={sort}
            currentCategory={category}
            currentDateRange={dateRange}
            categories={categories}
          />
        </Suspense>
      </div>

      <BlogsLoadMore
        key={
          [search, category, sort, dateRange].filter(Boolean).join("-") || "all"
        }
        initialBlogs={blogs}
        hasMore={hasMore}
        search={search}
        category={category}
        dateRange={dateRange}
        sort={sort}
      />
    </div>
  );
}
