import BlogList from "@/components/blogList";
import { getMyBlogs } from "@/services/blogs.service";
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
      <div className="mx-auto w-full flex flex-col gap-6">
        <BlogList blogs={blogs} variant="private" />
      </div>
    </div>
  );
}
