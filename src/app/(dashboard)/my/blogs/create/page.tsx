import BlogForm from "@/components/blogForm";

export default function CreateBlogPage() {
  return (
    <div className="flex flex-col flex-1">
      <div className="max-w-2xl mx-auto w-full px-4 py-10 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">New Post</h1>
          <p className="text-sm text-muted-foreground">
            Write and publish a new blog post.
          </p>
        </div>

        <BlogForm action="create" />
      </div>
    </div>
  );
}
