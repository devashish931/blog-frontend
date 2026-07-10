import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getBlogs } from "@/services/blogs.service";
import { IBlog } from "@/types/blog.types";
import { BlogsLoadMore } from "@/components/blogsLoadMore";
import { Nullable } from "@/types/common.types";
import { IUser } from "@/types/auth.types";
import { getUserInfo } from "@/services/user.service";
import { AuthorActions } from "@/components/authorActions";

export default async function AuthorProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  let user: Nullable<IUser> = null;
  let blogs: IBlog[] = [];
  let hasMore = true;
  let total = 0;

  try {
    const [data, userData] = await Promise.all([
      getBlogs({ author: username, limit: 10 }),
      getUserInfo(username),
    ]);

    user = userData?.data;
    blogs = data?.blogs || [];
    total = data?.pagination?.total ?? blogs.length;
    hasMore = data?.pagination?.hasNextPage;
  } catch (error) {
    console.error("Error fetching author blogs:", error);
  }

  const initials = username.slice(0, 2).toUpperCase();

  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-10 flex flex-col gap-8">
      <div className="flex items-start gap-3 text-center">
        <Avatar size="lg" className="w-28! h-28!">
          <AvatarImage src={user?.avatar?.url ?? undefined} />
          <AvatarFallback className="text-lg">{initials}</AvatarFallback>
        </Avatar>

        <div className="flex flex-col gap-1 grow items-start justify-center h-[stretch]">
          <div>
            {user?.name && (
              <h1 className="text-2xl leading-6.5 font-semibold tracking-tight">
                {user.name}
              </h1>
            )}
            <h1 className="text-sm leading-5 font-semibold tracking-tight">
              @{username}
            </h1>
          </div>
          <p className="text-xs text-muted-foreground">
            {total} {total === 1 ? "post" : "posts"}
          </p>
        </div>
        <AuthorActions username={username} onProfile />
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
  );
}
