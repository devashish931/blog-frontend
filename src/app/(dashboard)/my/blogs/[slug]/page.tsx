import { BlogDetail } from "@/components/blogDetail";
import { getDecodedParams } from "@/lib/utils";
import { EmptyBlogDetail } from "@/components/empty";
import { ROUTES } from "@/lib/constants";
import { Variants } from "@/lib/enums";
import { getMySingleBlog } from "@/services/blogs.service";
import { IBlog } from "@/types/blog.types";
import { Nullable } from "@/types/common.types";

export default async function MyBlogDetailPage({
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
          <EmptyBlogDetail backHref={ROUTES.my.blogs.list} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1">
      <BlogDetail
        blog={blogData}
        backHref={ROUTES.my.blogs.list}
        backLabel="Back to my posts"
        variant={Variants.PRIVATE}
      />
    </div>
  );
}
