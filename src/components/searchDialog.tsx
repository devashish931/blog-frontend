"use client";

import { useEffect, useState, useTransition } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { SearchInput } from "@/components/searchInput";
import { getBlogs } from "@/services/blogs.service";
import { IBlog } from "@/types/blog.types";
import { FALLBACK_BLOG_THUMBNAIL, ROUTES } from "@/lib/constants";
import Link from "next/link";
import { useDebounce } from "@/hooks/useDebounce";
import { Skeleton } from "@/components/ui/skeleton";
import { SearchIcon } from "lucide-react";
import { ImageWithFallback } from "./imageWithFallback";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const SearchDialog = ({ open, onOpenChange }: SearchDialogProps) => {
  const [query, setQuery] = useState("");
  const [blogs, setBlogs] = useState<IBlog[]>([]);
  const [isPending, startTransition] = useTransition();
  const [hasSearched, setHasSearched] = useState(false);

  const debouncedQuery = useDebounce(query, 400);

  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setQuery("");
      setHasSearched(false);
      setBlogs([]);
    }
  }, [open]);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setBlogs([]);
      setHasSearched(false);
      return;
    }

    let cancelled = false;
    startTransition(async () => {
      try {
        const result = await getBlogs({ search: debouncedQuery, limit: 8 });
        if (!cancelled) {
          setBlogs(result.blogs);
          setHasSearched(true);
        }
      } catch {
        if (!cancelled) {
          setBlogs([]);
          setHasSearched(true);
        }
      }
    });

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="w-full max-w-4xl! min-h-100 p-0 gap-0 overflow-hidden flex flex-col py-4 px-3"
      >
        <DialogTitle className="sr-only">Search posts</DialogTitle>

        <SearchInput
          autoFocus
          value={query}
          onChange={setQuery}
          placeholder="Search posts…"
          className="h-9 text-sm"
          containerClassName="w-full"
        />

        <div className="max-h-83 overflow-y-auto">
          {isPending && (
            <div className="flex flex-col gap-3 p-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <Skeleton className="w-16 h-10 rounded shrink-0" />
                  <div className="flex flex-col gap-1.5 grow">
                    <Skeleton className="h-3.5 w-3/4" />
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!isPending && hasSearched && blogs.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-12 text-muted-foreground">
              <SearchIcon className="size-8 opacity-30" />
              <p className="text-sm">
                No posts found for &ldquo;{query}&rdquo;
              </p>
            </div>
          )}

          {!isPending && !hasSearched && !query.trim() && (
            <p className="text-sm text-muted-foreground text-center py-10">
              Type to search posts
            </p>
          )}

          {!isPending && blogs.length > 0 && (
            <div className="flex flex-col gap-2 mt-2">
              {blogs.map((blog) => (
                <Link
                  key={blog.slug}
                  href={ROUTES.blogs.detail(blog.slug)}
                  onClick={() => onOpenChange(false)}
                  className="flex gap-3 items-start px-2 py-1.5 rounded-md hover:bg-muted transition-colors"
                >
                  <ImageWithFallback
                    fill
                    src={blog.coverImage?.url || ""}
                    fallback={FALLBACK_BLOG_THUMBNAIL}
                    alt={blog.title}
                    className="w-20 aspect-video rounded shrink-0"
                  />
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-sm font-medium leading-snug line-clamp-1">
                      {blog.title}
                    </span>
                    {blog.category && (
                      <span className="text-xs text-muted-foreground">
                        {blog.category.name}
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
