import { Item, ItemContent } from "./ui/item";
import { IBlog } from "@/types/blog.types";
import Link from "next/link";
import { ROUTES } from "@/lib/constants";
import { BlogStatus } from "./blogStatus";
import { formatDate } from "@/lib/utils";
import { Separator } from "./ui/separator";

interface BlogCardProps extends IBlog {
  variant?: "public" | "private";
}

export const BlogCard = ({
  title,
  category,
  slug,
  status,
  createdAt,
  content,
  variant = "public",
}: BlogCardProps) => {
  const isPublicVariant = variant === "public";
  const link = isPublicVariant
    ? ROUTES.blogs.detail(slug)
    : ROUTES.my.blogs.detail(slug);

  const getDisplayContent = (_content: string) => {
    const displayContent = _content?.slice(0, 100);
    if (displayContent?.length < _content?.length)
      return displayContent + "...";
    return displayContent;
  };

  return (
    <Item variant="outline">
      <ItemContent className="flex flex-col gap-2">
        <div className="flex gap-1 item-center">
          <span className="grow text-sm font-bold capitalize leading-snug">
            <Link href={link}>{title}</Link>
          </span>

          <div className="flex items-center gap-2 shrink-0">
            {!isPublicVariant && <BlogStatus status={status} />}
            {createdAt && (
              <span className="text-xs text-muted-foreground whitespace-nowrap hidden sm:inline">
                {formatDate(createdAt)}
              </span>
            )}
          </div>
        </div>
        <Separator />
        {category && (
          <Link
            href={
              isPublicVariant
                ? `${ROUTES.blogs.list}?category=${category?.slug}`
                : `${ROUTES.my.blogs.list}?category=${category?.slug}`
            }
            className="px-2 py-0.5 border border-border text-xs rounded-sm text-muted-foreground inline w-fit"
          >
            {category?.name}
          </Link>
        )}
        <p>{getDisplayContent(content)}</p>
      </ItemContent>
    </Item>
  );
};
