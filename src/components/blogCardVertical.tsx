import { Item, ItemContent } from "./ui/item";
import { IBlog } from "@/types/blog.types";
import Link from "next/link";
import { FALLBACK_BLOG_THUMBNAIL, ROUTES } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { ImageWithFallback } from "./imageWithFallback";
import { Author } from "./author";
import { Category } from "./category";

export const BlogCardVertical = ({
  title,
  category,
  slug,
  author,
  createdAt,
  description,
  coverImage,
}: IBlog) => {
  return (
    <Link href={ROUTES.blogs.detail(slug)} className="flex flex-col">
      <Item variant="outline" className="items-start h-full">
        <ItemContent className="flex flex-col gap-2 h-full">
          <div className="relative w-full aspect-video">
            <ImageWithFallback
              fill
              src={coverImage?.url || ""}
              fallback={FALLBACK_BLOG_THUMBNAIL}
              alt={title}
              className="w-full h-full rounded-xs"
            />
            {category && (
              <Category {...category} className="absolute bottom-2 left-2" />
            )}
          </div>

          <div className="flex flex-col grow gap-1.5">
            <div className="flex gap-1 item-center">
              <span className="grow text-sm font-bold capitalize leading-snug">
                {title}
              </span>
            </div>

            <p className="text-primary text-sm max-w-full line-clamp-2 grow">
              {description}
            </p>

            <div className="flex items-center gap-2 shrink-0">
              <Author {...author} linkable={false} />
              {createdAt && <span className="w-px h-px bg-muted-foreground" />}
              {createdAt && (
                <span className="text-xs text-muted-foreground whitespace-nowrap hidden sm:inline">
                  {formatDate(createdAt)}
                </span>
              )}
            </div>
          </div>
        </ItemContent>
      </Item>
    </Link>
  );
};
