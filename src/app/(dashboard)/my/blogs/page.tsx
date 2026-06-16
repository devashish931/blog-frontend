import BlogList from "@/components/blogList";
import { Filter } from "@/components/filter";
import { Search } from "@/components/search";
import { PaginationCustom } from "@/components/paginationCustom";
import { ListLayout } from "@/components/listLayout";
import { ROUTES } from "@/lib/constants";
import { getMyBlogs } from "@/services/blogs.service";
import { getCategories } from "@/services/category.service";
import { IBlog } from "@/types/blog.types";
import { ICategory } from "@/types/category.types";
import Link from "next/link";
import { Suspense } from "react";
import { PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Variants } from "@/lib/enums";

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
      getCategories({}),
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
    <ListLayout
      title="My Posts"
      total={total}
      singularLabel="post"
      maxWidth="sm"
      bordered={false}
      empty="No posts yet."
      action={
        <Button asChild size="sm">
          <Link href={ROUTES.my.blogs.create}>
            <PenLine className="size-3" />
            New Post
          </Link>
        </Button>
      }
      filters={
        <>
          <Suspense>
            <Search currentSearch={search} placeholder="Search your posts…" />
          </Suspense>
          <Suspense>
            <Filter
              currentStatus={status}
              currentSort={sort}
              currentCategory={category}
              currentDateRange={dateRange}
              categories={categories}
            />
          </Suspense>
        </>
      }
      pagination={
        totalPages > 1 ? (
          <>
            <Suspense>
              <PaginationCustom
                currentPage={currentPage}
                totalPages={totalPages}
              />
            </Suspense>
            <p className="text-xs text-muted-foreground text-center">
              Page {currentPage} of {totalPages}
            </p>
          </>
        ) : undefined
      }
    >
      <BlogList blogs={blogs} variant={Variants.PRIVATE} />
    </ListLayout>
  );
}
