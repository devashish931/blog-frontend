import { Search } from "@/components/search";
import { PaginationCustom } from "@/components/paginationCustom";
import { ListLayout, ListRow } from "@/components/listLayout";
import { Suspense } from "react";
import { IUser } from "@/types/auth.types";
import { DeactivateUserButton } from "@/components/deactivateUserButton";
import { getReportedUsers } from "@/services/user.service";

const LIMIT = 10;

interface ReportedUsersPageProps {
  searchParams: Promise<{
    page?: string;
    sort?: string;
    category?: string;
    search?: string;
  }>;
}

export default async function ReportedUsersPage({
  searchParams,
}: ReportedUsersPageProps) {
  const { page, sort, category, search } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);

  let users: IUser[] = [];
  let total = 0;
  let totalPages = 1;

  try {
    const usersData = await getReportedUsers({
      page: currentPage,
      limit: LIMIT,
      sort,
      category,
      search,
    });

    users = usersData?.users || [];
    console.log("users", users);

    total = usersData?.pagination?.total ?? users.length;
    totalPages = usersData?.pagination?.totalPages ?? Math.ceil(total / LIMIT);
  } catch (error) {
    console.error("Error fetching reported users:", error);
  }

  return (
    <ListLayout
      title="Reported Users"
      total={total}
      singularLabel="report"
      empty="No reported users."
      filters={
        <>
          <Suspense>
            <Search
              currentSearch={search}
              placeholder="Search reported posts…"
            />
          </Suspense>
        </>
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
        <ListRow key={user.username} className="py-3">
          <div className="flex flex-col gap-0.5 min-w-0">
            <div className="flex items-baseline">
              <span className="text-sm font-medium leading-snug hover:underline underline-offset-2 truncate">
                {user.name}
              </span>
              {user.reportCount && (
                <>
                  <span className="text-xs text-destructive/80 ml-2">
                    {user.reportCount}{" "}
                    {user?.reportCount > 1 ? "Reports" : "Report"}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="shrink-0">
            <DeactivateUserButton username={user.username} />
          </div>
        </ListRow>
      ))}
    </ListLayout>
  );
}
