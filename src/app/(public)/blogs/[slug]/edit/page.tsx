import { ROUTES } from "@/lib/constants";
import { getSingleBlog } from "@/services/blogs.service";
import Link from "next/link";

const inputClass =
  "flex h-9 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50";

export default async function EditBlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blogData = await getSingleBlog(slug);

  return (
    <div className="flex flex-col flex-1">
      <div className="max-w-2xl mx-auto w-full px-4 py-10 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <Link
            href={ROUTES.BLOGS_DETAIL.replace(":slug", slug)}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
          >
            ← Back to post
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">Edit Post</h1>
        </div>

        <form className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Title</label>
            <input
              type="text"
              defaultValue={blogData?.title}
              placeholder="Post title"
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Content</label>
            <textarea
              rows={12}
              defaultValue={blogData?.content}
              placeholder="Write your post content here..."
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 resize-y disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
            <Link
              href={ROUTES.BLOGS_DETAIL.replace(":slug", slug)}
              className="inline-flex items-center justify-center rounded-md border border-border text-sm font-medium px-4 py-2 hover:bg-muted transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground text-sm font-medium px-4 py-2 hover:opacity-90 transition-opacity"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
