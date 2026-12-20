import CategoryForm from "@/components/categoryForm";
import { getDecodedParams } from "@/lib/utils";
import { BackButton } from "@/components/backButton";
import { getCategory } from "@/services/category.service";
import { ROUTES } from "@/lib/constants";
import { ICategory } from "@/types/category.types";
import { Nullable } from "@/types/common.types";

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await getDecodedParams(params);
  let category: Nullable<ICategory> = null;

  try {
    category = await getCategory(slug);
  } catch (error) {
    console.error("Error fetching category:", error);
  }

  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-10 flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <BackButton
          label="Back to Categories"
          href={ROUTES.admin.categories.list}
        />
        <h1 className="text-2xl font-bold tracking-tight mt-3">
          Edit Category
        </h1>
        <p className="text-sm text-muted-foreground">
          Update the category name.
        </p>
      </div>
      <CategoryForm
        action="update"
        slug={slug}
        defaultValues={category ? category : undefined}
      />
    </div>
  );
}
