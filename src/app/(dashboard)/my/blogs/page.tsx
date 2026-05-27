import BlogList from "@/components/blogList";
import { getMyBlogs } from "@/services/userBlogs.service";
import { IBlog } from "@/types/blog.types";

export default async function MyBlogsPage() {
  let blogs: IBlog[] = [];

  try {
    const blogsData = await getMyBlogs();
    blogs = blogsData?.blogs || [];
  } catch (error) {
    console.error("error while fetching blogs:", error);
  }

  return (
    <div className="flex flex-col flex-1">
      <div className="max-w-2xl mx-auto w-full px-4 py-10 flex flex-col gap-6">
        <BlogList blogs={blogs} emptyVariant="my" />
      </div>
    </div>
  );
}
