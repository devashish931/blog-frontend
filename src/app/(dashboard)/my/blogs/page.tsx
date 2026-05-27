import BlogList from "@/components/blogList";
import { ROUTES } from "@/lib/constants";
import { getMyBlogs } from "@/services/user.service";
import { IBlog } from "@/types/blog.types";
import Link from "next/link";

export default async function MyBlogsPage() {
  let blogs: IBlog[] = [];

  try {
    const blogsData = await getMyBlogs();
    blogs = blogsData?.blogs || [];
  } catch (error) {
    console.error("error while fetching blogs:", error);
  }

  return (
    <div className="flex flex-col flex-1">
      <div className="max-w-2xl mx-auto w-full px-4 py-10 flex flex-col gap-6">
        {!blogs?.length ? (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <p className="text-sm text-muted-foreground">No posts yet.</p>
            <Link
              href={ROUTES.my.blogs.create}
              className="text-sm text-primary hover:underline underline-offset-4"
            >
              Write your first post →
            </Link>
          </div>
        ) : (
          <BlogList blogs={blogs} />
        )}
      </div>
    </div>
  );
}
