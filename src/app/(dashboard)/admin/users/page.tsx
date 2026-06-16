import { getUsers } from "@/services/user.service";
import { IUser } from "@/types/auth.types";
import { USER_ROLES } from "@/lib/enums";
import { ROUTES } from "@/lib/constants";
import Link from "next/link";
import { DeactivateUserButton } from "@/components/deactivateUserButton";
import { ListLayout, ListRow } from "@/components/listLayout";
import { Search } from "@/components/search";
import { PaginationCustom } from "@/components/paginationCustom";
import { Suspense } from "react";

interface UsersPageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    reported?: string;
  }>;
}

export default async function UsersPage({ searchParams }: UsersPageProps) {
  const { search, page, reported } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);

  let users: IUser[] = [];
  let total = 0;
  let totalPages = 1;

  try {
    const data = await getUsers({
      search,
      page: currentPage,
      limit: 5,
      reported,
    });
    users = data?.users || data || [];
    total = data?.pagination?.total ?? users.length;
    totalPages = data?.pagination?.totalPages ?? 1;
  } catch (error) {
    console.error("Error fetching users:", error);
  }

  return (
    <ListLayout
      title="Users"
      total={total}
      singularLabel="user"
      empty="No users found."
      filters={
        <Suspense>
          <>
            <Search currentSearch={search} placeholder="Search users…" />
          </>
        </Suspense>
      }
      pagination={
        totalPages > 1 ? (
          <>
            <Suspense>
              <PaginationCustom
                currentPage={currentPage}
                totalPages={totalPages}
              />
            </Suspense>
            <p className="text-xs text-muted-foreground text-center">
              Page {currentPage} of {totalPages}
            </p>
          </>
        ) : undefined
      }
    >
      {users.map((user) => (
        <ListRow key={user.email}>
          <div className="flex flex-col gap-0.5 min-w-0">
            <Link
              href={ROUTES.authors.profile(user.username)}
              className="text-sm font-medium truncate hover:underline underline-offset-2"
            >
              {user.name}
            </Link>
            <span className="text-xs text-muted-foreground truncate">
              {user.email}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`text-xs px-2 py-0.5 rounded-sm font-medium ${
                user.role === USER_ROLES.ADMIN
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {user.role ?? USER_ROLES.USER}
            </span>
            <span className="text-xs text-muted-foreground hidden sm:block">
              {user.createdAt
                ? new Date(user.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })
                : "—"}
            </span>
            <DeactivateUserButton username={user.username} />
          </div>
        </ListRow>
      ))}
    </ListLayout>
  );
}
