import BlogList from "@/components/blogList";
import { Filter } from "@/components/filter";
import { Search } from "@/components/search";
import { PaginationCustom } from "@/components/paginationCustom";
import { ListLayout } from "@/components/listLayout";
import { getAdminBlogs } from "@/services/blogs.service";
import { getCategories } from "@/services/category.service";
import { IBlog } from "@/types/blog.types";
import { ICategory } from "@/types/category.types";
import { Suspense } from "react";
import { Variants } from "@/lib/enums";

const LIMIT = 10;

interface AdminBlogsPageProps {
  searchParams: Promise<{
    search?: string;
    status?: string;
    sort?: string;
    category?: string;
    dateRange?: string;
    page?: string;
  }>;
}

export default async function AdminBlogsPage({
  searchParams,
}: AdminBlogsPageProps) {
  const { search, status, sort, category, dateRange, page } =
    await searchParams;

  const currentPage = Math.max(1, Number(page) || 1);

  let blogs: IBlog[] = [];
  let total = 0;
  let totalPages = 1;
  let categories: ICategory[] = [];

  try {
    const [blogsData, categoriesData] = await Promise.all([
      getAdminBlogs({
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
      title="All Posts"
      total={total}
      singularLabel="post"
      maxWidth="sm"
      bordered={false}
      empty="No posts yet."
      filters={
        <>
          <Suspense>
            <Search currentSearch={search} placeholder="Search all posts…" />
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
      <BlogList blogs={blogs} variant={Variants.ADMIN} />
    </ListLayout>
  );
}
