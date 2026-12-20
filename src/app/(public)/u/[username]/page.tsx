import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getDecodedParams } from "@/lib/utils";
import {
  getAllPublishedBlogs,
  getAuthorUsernames,
  getBlogs,
} from "@/services/blogs.service";
import { IBlog } from "@/types/blog.types";
import { BlogsLoadMore } from "@/components/blogsLoadMore";
import { Nullable } from "@/types/common.types";
import { IUser } from "@/types/auth.types";
import { getUserInfo } from "@/services/user.service";
import { AuthorActions } from "@/components/authorActions";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ROUTES } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

// Static: built at deploy, regenerated in the background at most every 5 minutes.
// force-static makes cookies() empty, so axiosClient sends no visitor cookies.
export const dynamic = "force-static";
export const revalidate = 300;

// Prerender every author with a published post; others are generated on first visit.
export async function generateStaticParams() {
  const blogs = await getAllPublishedBlogs().catch(() => []); // API down at build: render on demand
  return getAuthorUsernames(blogs).map((username) => ({ username }));
}

// Shared by generateMetadata and the page so the user is fetched once per render.
// Errors are thrown so a failed regeneration keeps the last good page.
const getUser = cache(
  async (username: string): Promise<Nullable<IUser>> =>
    (await getUserInfo(username))?.data ?? null,
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ username: string }>;
}): Promise<Metadata> {
  const { username } = await getDecodedParams(params);
  const user = await getUser(username);

  if (!user?.username) notFound();

  const name = user.name || `@${username}`;
  return buildMetadata({
    title: name,
    description: `Read posts by ${name}.`,
    path: ROUTES.authors.profile(username),
    image: user.avatar,
    openGraph: { type: "profile", username },
  });
}

export default async function AuthorProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await getDecodedParams(params);
  const [data, user] = await Promise.all([
    getBlogs({ author: username, limit: 10 }),
    getUser(username),
  ]);
  // The API answers an unknown username with empty data instead of a 404.
  if (!user?.username) notFound();

  const blogs: IBlog[] = data?.blogs || [];
  const total = data?.pagination?.total ?? blogs.length;
  const hasMore = data?.pagination?.hasNextPage;

  const initials = username.slice(0, 2).toUpperCase();

  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-10 flex flex-col gap-8">
      <div className="flex items-start gap-3 text-center">
        <Avatar size="lg" className="w-28! h-28!">
          <AvatarImage src={user?.avatar?.url ?? undefined} loading="eager" />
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
