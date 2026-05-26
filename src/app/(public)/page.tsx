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

export default async function Home() {
  const blogsData = await getBlogs();
  const blogs = blogsData?.blogs;

  return (
    <div className="flex flex-col flex-1">
      <section className="flex flex-col items-center justify-center gap-5 px-4 py-20 text-center border-b border-border">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold tracking-tight">Blogs</h1>
          <p className="text-muted-foreground max-w-md text-sm leading-relaxed">
            Read, write, and share your thoughts with the world.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href={ROUTES.BLOGS}
            className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground text-sm font-medium px-5 py-2 hover:opacity-90 transition-opacity"
          >
            Browse Posts
          </Link>
          <Link
            href={ROUTES.MY_BLOG_CREATE}
            className="inline-flex items-center justify-center rounded-md border border-border text-sm font-medium px-5 py-2 hover:bg-muted transition-colors"
          >
            Write a Post
          </Link>
        </div>
      </section>

      <section className="max-w-2xl mx-auto w-full px-4 py-10 flex flex-col gap-5">
        <h2 className="text-base font-semibold">Recent Posts</h2>
        {!blogs?.length ? (
          <p className="text-sm text-muted-foreground">No posts yet.</p>
        ) : (
          <ItemGroup>
            {blogs
              .slice(0, 5)
              .map(
                (blog: {
                  slug: string;
                  title: string;
                  description?: string;
                }) => (
                  <Item key={blog.slug} variant="outline">
                    <ItemContent>
                      <ItemHeader>
                        <ItemTitle className="text-sm">
                          <Link
                            href={ROUTES.BLOGS_DETAIL?.replace(
                              ":slug",
                              blog.slug,
                            )}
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
        {blogs?.length > 5 && (
          <Link
            href={ROUTES.BLOGS}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors self-start"
          >
            View all posts →
          </Link>
        )}
      </section>
    </div>
  );
}
