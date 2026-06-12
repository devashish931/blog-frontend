import { ItemGroup } from "@/components/ui/item";

import { IBlog } from "@/types/blog.types";

import { EmptyBlogList, EmptyMyBlogList } from "@/components/empty";
import { BlogCard } from "./blogCard";
import { Variants } from "@/lib/enums";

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

  return (
    <ItemGroup>
      {blogs.map((blog) => (
        <BlogCard key={blog.slug} variant={variant} {...blog} />
      ))}
    </ItemGroup>
  );
}
