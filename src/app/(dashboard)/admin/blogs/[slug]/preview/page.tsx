import { BlogDetail } from "@/components/blogDetail";
import { getDecodedParams } from "@/lib/utils";
import { EmptyBlogDetail } from "@/components/empty";
import { ROUTES } from "@/lib/constants";
import { Variants } from "@/lib/enums";
import { getMySingleBlog } from "@/services/blogs.service";
import { IBlog } from "@/types/blog.types";
import { Nullable } from "@/types/common.types";
import { Eye } from "lucide-react";

export default async function BlogPreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  let blogData: Nullable<IBlog> = null;

  try {
    const { slug } = await getDecodedParams(params);
    blogData = await getMySingleBlog(slug);
  } catch (error) {
    console.error("Error while fetching blog data:", error);
  }

  if (!blogData) {
    return (
      <div className="flex flex-col flex-1">
        <div className="max-w-4xl mx-auto w-full px-4 py-10">
          <EmptyBlogDetail backHref={ROUTES.admin.blogs.list} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1">
      <div className="sticky top-0 z-10 bg-background border-b border-border">
        <div className="max-w-4xl mx-auto w-full px-4 py-2 flex items-center gap-2 text-sm text-muted-foreground">
          <Eye className="size-4 shrink-0" />
          <span>Preview — this is how your post will look when published</span>
        </div>
      </div>
      <BlogDetail
        blog={blogData}
        backHref={ROUTES.admin.blogs.detail(blogData.slug)}
        backLabel="Back to post"
        variant={Variants.PUBLIC}
      />
    </div>
  );
}
