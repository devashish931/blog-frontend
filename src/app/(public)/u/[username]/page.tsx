import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { getBlogs } from "@/services/blogs.service";
import { IBlog } from "@/types/blog.types";
import { BlogsLoadMore } from "@/components/blogsLoadMore";

export default async function AuthorProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  let blogs: IBlog[] = [];
  let hasMore = true;
  let total = 0;

  try {
    const data = await getBlogs({ author: username, limit: 10 });
    blogs = data?.blogs || [];
    total = data?.pagination?.total ?? blogs.length;
    hasMore = data?.pagination?.hasNextPage;
  } catch (error) {
    console.error("Error fetching author blogs:", error);
  }

  const initials = username.slice(0, 2).toUpperCase();

  return (
    <div className="flex flex-col flex-1">
      <div className="max-w-2xl mx-auto w-full px-4 py-10 flex flex-col gap-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <Avatar size="lg" className="w-16! h-16!">
            <AvatarFallback className="text-lg">{initials}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-0.5">
            <h1 className="text-xl font-semibold tracking-tight">
              @{username}
            </h1>
            <p className="text-xs text-muted-foreground">
              {total} {total === 1 ? "post" : "posts"}
            </p>
          </div>
        </div>

        {blogs.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center">
            No posts found.
          </p>
        ) : (
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-semibold">Posts</h2>
            <BlogsLoadMore
              initialBlogs={blogs}
              hasMore={hasMore}
              author={username}
            />
          </div>
        )}
      </div>
    </div>
  );
}
