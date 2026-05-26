import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemHeader,
  ItemTitle,
} from "@/components/ui/item";
import { ROUTES } from "@/lib/constants";
import { getBlogs } from "@/services/blogs.service";
import Link from "next/link";

export default async function BlogsPage() {
  const blogsData = await getBlogs();
  const blogs = blogsData?.blogs;

  return (
    <div className="flex flex-col flex-1">
      <div className="max-w-2xl mx-auto w-full px-4 py-10 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold tracking-tight">All Posts</h1>
            <p className="text-sm text-muted-foreground">
              {blogs?.length ?? 0} {blogs?.length === 1 ? "post" : "posts"}
            </p>
          </div>
          <Link
            href={ROUTES.MY_BLOG_CREATE}
            className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground text-xs font-medium px-4 py-2 hover:opacity-90 transition-opacity"
          >
            New Post
          </Link>
        </div>

        {!blogs?.length ? (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <p className="text-sm text-muted-foreground">No posts yet.</p>
            <Link
              href={ROUTES.MY_BLOG_CREATE}
              className="text-sm text-primary hover:underline underline-offset-4"
            >
              Write your first post →
            </Link>
          </div>
        ) : (
          <ItemGroup>
            {blogs.map(
              (blog: { slug: string; title: string; description?: string }) => (
                <Item key={blog.slug} variant="outline">
                  <ItemContent>
                    <ItemHeader>
                      <ItemTitle className="text-sm">
                        <Link
                          href={ROUTES.BLOGS_DETAIL.replace(":slug", blog.slug)}
                          className="hover:underline"
                        >
                          {blog.title}
                        </Link>
                      </ItemTitle>
                    </ItemHeader>
                    {blog.description && (
                      <ItemDescription>{blog.description}</ItemDescription>
                    )}
                  </ItemContent>
                </Item>
              ),
            )}
          </ItemGroup>
        )}
      </div>
    </div>
  );
}
