import BlogList from "@/components/blogList";
import { BlogSearch } from "@/components/blogSearch";
import { BlogPagination } from "@/components/blogPagination";
import { ROUTES } from "@/lib/constants";
import { getBlogs } from "@/services/blogs.service";
import { IBlog } from "@/types/blog.types";
import Link from "next/link";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { PenLine } from "lucide-react";

const LIMIT = 10;

interface BlogsPageProps {
  searchParams: Promise<{ search?: string; page?: string }>;
}

export default async function BlogsPage({ searchParams }: BlogsPageProps) {
  const { search, page } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);

  let blogs: IBlog[] = [];
  let total = 0;
  let totalPages = 1;

  try {
    const data = await getBlogs({ search, page: currentPage, limit: LIMIT });

    blogs = data?.blogs || [];
    total = data?.pagination?.total ?? blogs.length;
    totalPages = data?.pagination?.totalPages ?? Math.ceil(total / LIMIT);
  } catch (error) {
    console.error("Error fetching blogs:", error);
  }

  return (
    <div className="flex flex-col flex-1">
      <div className="max-w-2xl mx-auto w-full px-4 py-10 flex flex-col gap-6">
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

        <Suspense>
          <BlogSearch currentSearch={search} placeholder="Search posts…" />
        </Suspense>

        <BlogList blogs={blogs} />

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
