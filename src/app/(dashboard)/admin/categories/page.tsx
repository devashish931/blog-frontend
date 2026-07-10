import { getCategories } from "@/services/category.service";
import { ICategory } from "@/types/category.types";
import { CATEGORY_COLOR_MAP, ROUTES } from "@/lib/constants";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus, Pencil } from "lucide-react";
import { DeleteCategoryButton } from "@/components/deleteCategoryButton";
import { ToggleCategoryButton } from "@/components/toggleCategoryButton";
import { ListLayout, ListRow } from "@/components/listLayout";
import { Search } from "@/components/search";
import { Suspense } from "react";
import { cn } from "@/lib/utils";

interface CategoriesPageProps {
  searchParams: Promise<{
    search?: string;
  }>;
}

export default async function CategoriesPage({
  searchParams,
}: CategoriesPageProps) {
  const { search } = await searchParams;

  let categories: ICategory[] = [];

  try {
    const data = await getCategories({ active: "all", search });
    categories = data?.categories || [];
  } catch (error) {
    console.error("Error fetching categories:", error);
  }

  return (
    <ListLayout
      title="Categories"
      total={categories.length}
      singularLabel="category"
      pluralLabel="categories"
      maxWidth="sm"
      empty="No categories yet."
      action={
        <Button asChild size="sm">
          <Link href={ROUTES.admin.categories.create}>
            <Plus className="size-3" />
            New Category
          </Link>
        </Button>
      }
      filters={
        <Suspense>
          <Search currentSearch={search} placeholder="Search categories…" />
        </Suspense>
      }
    >
      {categories.map((category) => (
        <ListRow key={category.slug}>
          <div className="flex items-center gap-2 min-w-0">
            <div
              className={cn(
                "w-3 h-3 rounded-full shrink-0",
                CATEGORY_COLOR_MAP[category.color]?.inputBackground ||
                  "bg-gray-500",
              )}
            />
            <span className="text-sm font-medium truncate">
              {category.name}
            </span>
            <span
              className={`text-xs px-1.5 py-0.5 rounded-sm font-medium shrink-0 ${
                category.isActive
                  ? "bg-green-100 text-green-700"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {category.isActive ? "Active" : "Inactive"}
            </span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <ToggleCategoryButton
              slug={category.slug}
              isActive={category.isActive}
            />
            <Button asChild size="sm" variant="ghost">
              <Link href={ROUTES.admin.categories.edit(category.slug)}>
                <Pencil className="size-3.5" />
              </Link>
            </Button>
            <DeleteCategoryButton slug={category.slug} />
          </div>
        </ListRow>
      ))}
    </ListLayout>
  );
}
