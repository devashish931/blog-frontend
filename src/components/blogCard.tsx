import { Item, ItemContent } from "./ui/item";
import { Author } from "./author";
import { IBlog } from "@/types/blog.types";
import Link from "next/link";
import { ROUTES } from "@/lib/constants";

interface BlogCardProps extends IBlog {
  variant?: "public" | "private";
}

export const BlogCard = ({
  title,
  category,
  author,
  slug,
  variant = "public",
}: BlogCardProps) => {
  const isPublicVariant = variant === "public";
  const link = isPublicVariant
    ? ROUTES.blogs.detail(slug)
    : ROUTES.my.blogs.detail(slug);

  return (
    <Item variant="outline">
      <ItemContent className="flex flex-row gap-1">
        <span className="grow text-sm font-bold capitalize leading-snug">
          <Link href={link}>{title}</Link>{" "}
        </span>
        {category && (
          <span className="px-2 py-0.5 border border-border text-xs rounded-sm text-muted-foreground">
            {category?.name}
          </span>
        )}
      </ItemContent>
    </Item>
  );
};
