import BlogList from "@/components/blogList";
import { BlogFilter } from "@/components/blogFilter";
import { BlogSearch } from "@/components/blogSearch";
import { BlogPagination } from "@/components/blogPagination";
import { ROUTES } from "@/lib/constants";
import { getMyBlogs } from "@/services/blogs.service";
import { getCategories } from "@/services/category.service";
import { IBlog } from "@/types/blog.types";
import { ICategory } from "@/types/category.types";
import Link from "next/link";
import { Suspense } from "react";
import { PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";

const LIMIT = 10;

interface MyBlogsPageProps {
  searchParams: Promise<{
    search?: string;
    status?: string;
    sort?: string;
    category?: string;
    dateRange?: string;
    page?: string;
  }>;
}

export default async function MyBlogsPage({ searchParams }: MyBlogsPageProps) {
  const { search, status, sort, category, dateRange, page } =
    await searchParams;

  const currentPage = Math.max(1, Number(page) || 1);

  let blogs: IBlog[] = [];
  let total = 0;
  let totalPages = 1;
  let categories: ICategory[] = [];

  try {
    const [blogsData, categoriesData] = await Promise.all([
      getMyBlogs({
        search,
        status,
        sort,
        category,
        dateRange,
        page: currentPage,
        limit: LIMIT,
      }),
      getCategories(),
    ]);

    blogs = blogsData?.blogs || [];
    total = blogsData?.pagination?.total ?? blogs.length;
    totalPages = blogsData?.pagination?.totalPages ?? Math.ceil(total / LIMIT);
    categories = Array.isArray(categoriesData)
      ? categoriesData
      : categoriesData?.categories || [];
  } catch (error) {
    console.error("Error while fetching blogs:", error);
  }

  return (
    <div className="flex flex-col flex-1">
      <div className="max-w-2xl mx-auto w-full px-4 py-10 flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <h1 className="text-xl font-semibold tracking-tight">My Posts</h1>
            <p className="text-xs text-muted-foreground">
              {total} {total === 1 ? "post" : "posts"}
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
            <BlogSearch
              currentSearch={search}
              placeholder="Search your posts…"
            />
          </Suspense>
          <Suspense>
            <BlogFilter
              currentStatus={status}
              currentSort={sort}
              currentCategory={category}
              currentDateRange={dateRange}
              categories={categories}
            />
          </Suspense>
        </div>

        <BlogList blogs={blogs} variant="private" />

        {totalPages > 1 && (
          <Suspense>
            <BlogPagination currentPage={currentPage} totalPages={totalPages} />
          </Suspense>
        )}

        {totalPages > 1 && (
          <p className="text-xs text-muted-foreground text-center">
            Page {currentPage} of {totalPages}
          </p>
        )}
      </div>
    </div>
  );
}
