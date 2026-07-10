import { ItemGroup } from "@/components/ui/item";

import { IBlog } from "@/types/blog.types";

import { EmptyBlogList, EmptyMyBlogList } from "@/components/empty";
import { BlogCard } from "./blogCard";
import { Variants } from "@/lib/enums";
import { BlogCardVertical } from "./blogCardVertical";
import { cn } from "@/lib/utils";

interface BlogListProps {
  blogs: IBlog[];
  variant?: Variants;
}
export default async function BlogList({
  blogs,
  variant = Variants.PUBLIC,
}: BlogListProps) {
  const isPublicVariant = variant === Variants.PUBLIC;

  if (!blogs?.length) {
    return isPublicVariant ? <EmptyBlogList /> : <EmptyMyBlogList />;
  }

  const BlogCardComponent = isPublicVariant ? BlogCardVertical : BlogCard;

  return (
    <ItemGroup
      className={cn(
        isPublicVariant
          ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2"
          : "flex flex-col gap-2",
      )}
    >
      {blogs.map((blog) => (
        <BlogCardComponent key={blog.slug} variant={variant} {...blog} />
      ))}
    </ItemGroup>
  );
}
