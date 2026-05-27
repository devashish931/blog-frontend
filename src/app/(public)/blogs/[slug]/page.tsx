import { ROUTES } from "@/lib/constants";
import { getSingleBlog } from "@/services/blogs.service";
import { IBlog } from "@/types/blog.types";
import { Nullable } from "@/types/common.types";
import Link from "next/link";
import { EmptyBlogDetail } from "@/components/empty";

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  let blogData: Nullable<IBlog> = null;
  try {
    const { slug } = await params;
    blogData = await getSingleBlog(slug);
  } catch (error) {
    console.error("Error While fetching Blogs Data", error);
  }

  if (!blogData) {
    return (
      <div className="flex flex-col flex-1">
        <div className="max-w-2xl mx-auto w-full px-4 py-10">
          <EmptyBlogDetail />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1">
      <article className="max-w-2xl mx-auto w-full px-4 py-10 flex flex-col gap-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-3">
            <Link
              href={ROUTES.blogs.list}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
            >
              ← Back to posts
            </Link>
            <h1 className="text-3xl font-bold tracking-tight">
              {blogData?.title}
            </h1>
          </div>
          <div className="flex items-center gap-2 shrink-0 pt-8">
            <Link
              href={ROUTES.my.blogs.edit(blogData.slug)}
              className="inline-flex items-center justify-center rounded-md border border-border text-xs font-medium px-3 py-1.5 hover:bg-muted transition-colors"
            >
              Edit
            </Link>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md border border-destructive text-destructive text-xs font-medium px-3 py-1.5 hover:bg-destructive/10 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <p className="text-sm leading-7 text-foreground/80 whitespace-pre-wrap">
            {blogData?.content}
          </p>
        </div>
      </article>
    </div>
  );
}
