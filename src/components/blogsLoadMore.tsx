"use client";

import { useState } from "react";
import { IBlog } from "@/types/blog.types";
import { getBlogs } from "@/services/blogs.service";
import { BlogCard } from "@/components/blogCard";
import { ItemGroup } from "@/components/ui/item";
import { Button } from "@/components/ui/button";
import EmptyBlogList from "@/components/empty/EmptyBlogList";

const LIMIT = 10;

interface BlogsLoadMoreProps {
  initialBlogs: IBlog[];
  search?: string;
  hasMore?: boolean;
}

export function BlogsLoadMore({
  initialBlogs,
  search,
  hasMore,
}: BlogsLoadMoreProps) {
  const [blogs, setBlogs] = useState<IBlog[]>(initialBlogs);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMoreBlogs, setHasMoreBlogs] = useState(hasMore);

  const loadMore = async () => {
    setLoading(true);
    try {
      const nextPage = page + 1;
      const data = await getBlogs({ search, page: nextPage, limit: LIMIT });
      setHasMoreBlogs(data?.pagination?.hasNextPage);
      setBlogs((prev) => [...prev, ...(data?.blogs ?? [])]);
      setPage(nextPage);
    } catch (error) {
      console.error("Error loading more blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!blogs.length) {
    return <EmptyBlogList />;
  }

  return (
    <div className="flex flex-col gap-6">
      <ItemGroup>
        {blogs.map((blog) => (
          <BlogCard key={blog.slug} {...blog} />
        ))}
      </ItemGroup>
      {hasMoreBlogs ? (
        <Button
          variant="outline"
          size="sm"
          onClick={loadMore}
          disabled={loading}
          className="self-center"
        >
          {loading ? "Loading…" : "Load more"}
        </Button>
      ) : (
        <p className="text-sm text-muted-foreground text-center">
          You have reached to the end.
        </p>
      )}
    </div>
  );
}
