import CategoryForm from "@/components/categoryForm";
import { BackButton } from "@/components/backButton";
import { ROUTES } from "@/lib/constants";

export default function CreateCategoryPage() {
  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-10 flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <BackButton
          label="Back to Categories"
          href={ROUTES.admin.categories.list}
        />
        <h1 className="text-2xl font-bold tracking-tight mt-3">New Category</h1>
        <p className="text-sm text-muted-foreground">
          Add a new blog category.
        </p>
      </div>
      <CategoryForm action="create" />
    </div>
  );
}
