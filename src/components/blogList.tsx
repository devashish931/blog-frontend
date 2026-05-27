import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemHeader,
  ItemTitle,
} from "@/components/ui/item";
import { ROUTES } from "@/lib/constants";

import { IBlog } from "@/types/blog.types";
import Link from "next/link";
import { EmptyBlogList, EmptyMyBlogList } from "@/components/empty";

interface BlogListProps {
  blogs: IBlog[];
  emptyVariant?: "public" | "my";
}
export default async function BlogList({
  blogs,
  emptyVariant = "public",
}: BlogListProps) {
  const isPublicVariant = emptyVariant === "public";

  if (!blogs?.length) {
    return isPublicVariant ? <EmptyBlogList /> : <EmptyMyBlogList />;
  }

  return (
    <ItemGroup>
      {blogs.map(
        (blog: { slug: string; title: string; description?: string }) => (
          <Item key={blog.slug} variant="outline">
            <ItemContent>
              <ItemHeader>
                <ItemTitle className="text-sm">
                  <Link
                    href={
                      isPublicVariant
                        ? ROUTES.blogs.detail(blog.slug)
                        : ROUTES.my.blogs.detail(blog.slug)
                    }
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
  );
}
