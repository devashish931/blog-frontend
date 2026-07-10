import { Item, ItemContent } from "./ui/item";
import { IBlog } from "@/types/blog.types";
import Link from "next/link";
import { FALLBACK_BLOG_THUMBNAIL, ROUTES } from "@/lib/constants";
import { BlogStatus } from "./blogStatus";
import { formatDate } from "@/lib/utils";
import { Separator } from "./ui/separator";
import { Variants } from "@/lib/enums";
import { ImageWithFallback } from "./imageWithFallback";
import { BlogCardActions } from "./blogCardActions";

interface BlogCardProps extends IBlog {
  variant?: Variants;
}

export const BlogCard = ({
  title,
  category,
  slug,
  status,
  createdAt,
  description,
  coverImage,
  variant = Variants.PUBLIC,
}: BlogCardProps) => {
  const isPublicVariant = variant === Variants?.PUBLIC;
  const isAdminVariant = variant === Variants.ADMIN;
  const link = isPublicVariant
    ? ROUTES.blogs.detail(slug)
    : isAdminVariant
      ? ROUTES.admin.blogs.detail(slug)
      : ROUTES.my.blogs.detail(slug);

  return (
    <Item variant="outline">
      <ItemContent className="flex flex-row gap-2 items-start">
        <Link href={link}>
          <ImageWithFallback
            fill
            src={coverImage?.url || ""}
            fallback={FALLBACK_BLOG_THUMBNAIL}
            alt={title}
            className="w-50 h-28.25 rounded-xs"
          />
        </Link>

        <div className="flex flex-col grow gap-1.5">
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
              <BlogCardActions slug={slug} status={status} variant={variant} />
            </div>
          </div>
          <Separator />
          {category && (
            <Link
              href={
                isPublicVariant
                  ? `${ROUTES.blogs.list}?category=${category?.slug}`
                  : isAdminVariant
                    ? `${ROUTES.admin.blogs.list}?category=${category?.slug}`
                    : `${ROUTES.my.blogs.list}?category=${category?.slug}`
              }
              className="px-2 py-0.5 border border-border text-xs rounded-sm text-muted-foreground inline w-fit"
            >
              {category?.name}
            </Link>
          )}
          <p className="text-primary text-sm max-w-full line-clamp-2">
            {description}
          </p>
        </div>
      </ItemContent>
    </Item>
  );
};
