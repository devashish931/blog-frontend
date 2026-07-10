"use client";

import { useState } from "react";
import { IBlog } from "@/types/blog.types";
import { getBlogs } from "@/services/blogs.service";
import { BlogCard } from "@/components/blogCard";
import { Item, ItemContent, ItemGroup } from "@/components/ui/item";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import EmptyBlogList from "@/components/empty/EmptyBlogList";
import { BlogCardVertical } from "./blogCardVertical";
import { cn } from "@/lib/utils";

const LIMIT = 10;

const BlogCardSkeleton = () => (
  <Item variant="outline">
    <ItemContent className="flex flex-row gap-2 items-center">
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-5 w-14 rounded-sm" />
    </ItemContent>
  </Item>
);

interface BlogsLoadMoreProps {
  initialBlogs: IBlog[];
  search?: string;
  category?: string;
  author?: string;
  dateRange?: string;
  sort?: string;
  hasMore?: boolean;
}

export function BlogsLoadMore({
  initialBlogs,
  search,
  category,
  author,
  sort,
  dateRange,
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
      const data = await getBlogs({
        search,
        category,
        author,
        sort,
        dateRange,
        page: nextPage,
        limit: LIMIT,
      });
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
      <ItemGroup
        className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2")}
      >
        {blogs.map((blog) => (
          <BlogCardVertical key={blog.slug} {...blog} />
        ))}
      </ItemGroup>

      {loading ? (
        <ItemGroup>
          {Array.from({ length: 3 }).map((_, i) => (
            <BlogCardSkeleton key={i} />
          ))}
        </ItemGroup>
      ) : hasMoreBlogs ? (
        <Button
          variant="outline"
          size="sm"
          onClick={loadMore}
          className="self-center"
        >
          Load more
        </Button>
      ) : (
        <p className="text-sm text-muted-foreground text-center">
          You have reached the end.
        </p>
      )}
    </div>
  );
}
