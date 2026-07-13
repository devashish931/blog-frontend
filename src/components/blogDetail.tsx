import { IBlog } from "@/types/blog.types";
import { JSX } from "react";
import { MarkdownViewer } from "./markdownViewer";
import { BlogPublicActions } from "./blogPublicActions";
import { Author } from "./author";
import { BackButton } from "./backButton";
import { BlogStatus } from "./blogStatus";
import { formatDate, getReadingTime } from "@/lib/utils";
import { Variants } from "@/lib/enums";
import { BlogPrivateActions } from "./blogPrivateActions";
import { DeactivateBlogButton } from "./deactivateBlogButton";
import { BlogLikeButton } from "./blogLikeButton";
import { BlogShareButton } from "./blogShareButton";
import Link from "next/link";
import { FALLBACK_BLOG_COVER, ROUTES } from "@/lib/constants";
import { ImageWithFallback } from "./imageWithFallback";
import { Category } from "./category";
import { Separator } from "./ui/separator";

interface BlogDetailProps {
  blog: IBlog;
  backHref?: string;
  backLabel?: string;
  variant?: Variants;
}

export const BlogDetail = ({
  blog,
  backHref,
  backLabel = "Back to posts",
  variant = Variants.PUBLIC,
}: BlogDetailProps): JSX.Element => {
  const isPublicVariant = variant === Variants.PUBLIC;
  const isAdminVariant = variant === Variants.ADMIN;
  const isPrivateVariant = variant === Variants.PRIVATE;

  const { author, category, status, description, tags } = blog || {};
  const displayDate = blog.publishedAt || blog.createdAt;

  return (
    <article className="max-w-4xl mx-auto w-full px-4 py-10 flex flex-col gap-6">
      {/* Back + category + status */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <BackButton label={backLabel} href={backHref} />
        <div className="flex items-center gap-2">
          {category && (
            <Link
              href={
                isPublicVariant
                  ? `${ROUTES.blogs.list}?category=${category?.slug}`
                  : isAdminVariant
                    ? `${ROUTES.admin.blogs.list}?category=${category?.slug}`
                    : `${ROUTES.my.blogs.list}?category=${category?.slug}`
              }
            >
              <Category size="md" {...category} />
            </Link>
          )}
          {!isPublicVariant && <BlogStatus status={status} />}
        </div>
      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold tracking-tight leading-tight">
        {blog.title}
      </h1>

      {/* Description / lead */}
      {description && (
        <p className="text-xl text-muted-foreground leading-relaxed -mt-2">
          {description}
        </p>
      )}

      {/* Author row: avatar · name · reading time · date */}
      <div className="flex items-center gap-2 flex-wrap">
        {author && <Author {...author} />}
        <span className="text-muted-foreground text-sm">·</span>
        <span className="text-sm text-muted-foreground">
          {getReadingTime(blog.content)}
        </span>
        {displayDate && (
          <>
            <span className="text-muted-foreground text-sm">·</span>
            <span className="text-sm text-muted-foreground">
              {formatDate(displayDate)}
            </span>
          </>
        )}
      </div>

      {/* Action bar */}
      <div className="border-y border-border py-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-4">
          <BlogLikeButton initialCount={142} />
          <BlogShareButton count={28} />
        </div>
        <div className="flex items-center gap-1">
          {isPrivateVariant && (
            <BlogPrivateActions
              slug={blog?.slug}
              status={status}
              variant={variant}
            />
          )}
          {isAdminVariant && <DeactivateBlogButton slug={blog?.slug} />}
          <BlogPublicActions slug={blog?.slug} variant={variant} />
        </div>
      </div>

      {/* Cover image */}
      <ImageWithFallback
        loading="eager"
        fill
        className="w-full aspect-video rounded-md"
        src={blog.coverImage?.url}
        alt={blog?.title}
        fallback={FALLBACK_BLOG_COVER}
      />

      {/* Content */}
      <div>
        <MarkdownViewer markdown={blog.content} />
      </div>

      {tags?.length && (
        <>
          <Separator />
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <div
                key={tag}
                className="py-1 px-2.5 capitalize rounded-full text-sm font-semibold border-2 border-gray-200/50 text-gray-500"
              >
                {tag}
              </div>
            ))}
          </div>
        </>
      )}
    </article>
  );
};
