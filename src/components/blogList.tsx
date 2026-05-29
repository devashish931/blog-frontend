import { ItemGroup } from "@/components/ui/item";

import { IBlog } from "@/types/blog.types";

import { EmptyBlogList, EmptyMyBlogList } from "@/components/empty";
import { BlogCard } from "./blogCard";

interface BlogListProps {
  blogs: IBlog[];
  variant?: "public" | "private";
}
export default async function BlogList({
  blogs,
  variant = "public",
}: BlogListProps) {
  const isPublicVariant = variant === "public";

  if (!blogs?.length) {
    return isPublicVariant ? <EmptyBlogList /> : <EmptyMyBlogList />;
  }

  return (
    <ItemGroup>
      {blogs.map((blog) => (
        <BlogCard key={blog.slug} variant={variant} {...blog} />
      ))}
    </ItemGroup>
  );
}
