import { getReportedBlogs } from "@/services/blogs.service";

import { IBlog } from "@/types/blog.types";

import { ROUTES } from "@/lib/constants";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { DeactivateBlogButton } from "@/components/deactivateBlogButton";

import { Search } from "@/components/search";
import { PaginationCustom } from "@/components/paginationCustom";
import { ListLayout, ListRow } from "@/components/listLayout";
import { Suspense } from "react";

const LIMIT = 10;

interface ReportedBlogsPageProps {
  searchParams: Promise<{
    page?: string;
    sort?: string;
    category?: string;
    search?: string;
  }>;
}

export default async function ReportedBlogsPage({
  searchParams,
}: ReportedBlogsPageProps) {
  const { page, sort, category, search } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);

  let blogs: IBlog[] = [];
  let total = 0;
  let totalPages = 1;

  try {
    const blogsData = await getReportedBlogs({
      page: currentPage,
      limit: LIMIT,
      sort,
      category,
      search,
    });

    blogs = blogsData?.blogs || [];
    total = blogsData?.pagination?.total ?? blogs.length;
    totalPages = blogsData?.pagination?.totalPages ?? Math.ceil(total / LIMIT);
  } catch (error) {
    console.error("Error fetching reported blogs:", error);
  }

  return (
    <ListLayout
      title="Reported Blogs"
      total={total}
      singularLabel="report"
      empty="No reported blogs."
      filters={
        <>
          <Suspense>
            <Search
              currentSearch={search}
              placeholder="Search reported posts…"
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
      {blogs.map((blog) => (
        <ListRow key={blog.slug} className="py-3">
          <div className="flex flex-col gap-0.5 min-w-0">
            <div className="flex items-baseline">
              <Link
                href={ROUTES.admin.blogs.detail(blog.slug)}
                className="text-sm font-medium leading-snug hover:underline underline-offset-2 truncate"
              >
                {blog.title}
              </Link>
              {blog.reportCount && (
                <>
                  <span className="text-xs text-destructive/80 ml-2">
                    {blog.reportCount}{" "}
                    {blog?.reportCount > 1 ? "Reports" : "Report"}
                  </span>
                </>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              by {blog.author?.name ?? blog.author?.username} ·{" "}
              {formatDate(blog.createdAt)}
            </p>
          </div>

          <div className="shrink-0">
            <DeactivateBlogButton slug={blog.slug} />
          </div>
        </ListRow>
      ))}
    </ListLayout>
  );
}
