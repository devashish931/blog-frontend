import { getMyBlogs } from "@/services/blogs.service";
import { BLOG_STATUS, IBlog } from "@/types/blog.types";
import { ROUTES } from "@/lib/constants";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertAction, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { cn, formatDate } from "@/lib/utils";
import {
  Archive,
  ArrowRight,
  BookOpen,
  FileEdit,
  FileText,
} from "lucide-react";

const STATUS_CONFIG = {
  [BLOG_STATUS.PUBLISHED]: {
    label: "Published",
    className:
      "text-green-700 bg-green-50 border-green-200 dark:text-green-400 dark:bg-green-950/40 dark:border-green-800",
  },
  [BLOG_STATUS.DRAFT]: {
    label: "Draft",
    className:
      "text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-400 dark:bg-amber-950/40 dark:border-amber-800",
  },
  [BLOG_STATUS.ARCHIVED]: {
    label: "Archived",
    className: "text-muted-foreground bg-muted border-border",
  },
};

export default async function MyPage() {
  let total = 0;
  let published = 0;
  let drafts = 0;
  let archived = 0;
  let recentBlogs: IBlog[] = [];

  try {
    const [allData, publishedData, draftData, archivedData] = await Promise.all(
      [
        getMyBlogs({ limit: 5 }),
        getMyBlogs({ status: BLOG_STATUS.PUBLISHED, limit: 1 }),
        getMyBlogs({ status: BLOG_STATUS.DRAFT, limit: 1 }),
        getMyBlogs({ status: BLOG_STATUS.ARCHIVED, limit: 1 }),
      ],
    );

    total = allData?.pagination?.total ?? 0;
    recentBlogs = allData?.blogs ?? [];
    published = publishedData?.pagination?.total ?? 0;
    drafts = draftData?.pagination?.total ?? 0;
    archived = archivedData?.pagination?.total ?? 0;
  } catch (error) {
    console.error("Dashboard data fetch error:", error);
  }

  const stats = [
    { label: "Total Posts", value: total, icon: FileText },
    { label: "Published", value: published, icon: BookOpen },
    { label: "Drafts", value: drafts, icon: FileEdit },
    { label: "Archived", value: archived, icon: Archive },
  ];

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-8">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Overview</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Your writing activity at a glance
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <Card key={label} size="sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xs font-medium text-muted-foreground">
                  {label}
                </CardTitle>
                <Icon className="size-3.5 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold tracking-tight">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {drafts > 0 && (
        <Alert>
          <FileEdit className="size-3.5" />
          <AlertTitle>
            You have {drafts} unpublished {drafts === 1 ? "draft" : "drafts"}
          </AlertTitle>
          <AlertAction>
            <Button asChild size="sm" variant="outline" className="h-6 text-xs">
              <Link
                href={`${ROUTES.my.blogs.list}?status=${BLOG_STATUS.DRAFT}`}
              >
                View drafts
              </Link>
            </Button>
          </AlertAction>
        </Alert>
      )}

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Recent Posts</h2>
          <Link
            href={ROUTES.my.blogs.list}
            className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
          >
            View all <ArrowRight className="size-3" />
          </Link>
        </div>

        {recentBlogs.length === 0 ? (
          <p className="text-xs text-muted-foreground">No posts yet.</p>
        ) : (
          <div className="flex flex-col divide-y divide-border rounded-lg border border-border overflow-hidden">
            {recentBlogs.map((blog) => {
              const statusConf = STATUS_CONFIG[blog.status];
              return (
                <div
                  key={blog.slug}
                  className="flex items-center justify-between gap-3 px-3 py-2.5 bg-card"
                >
                  <Link
                    href={ROUTES.my.blogs.detail(blog.slug)}
                    className="text-sm font-medium leading-snug hover:underline underline-offset-2 truncate"
                  >
                    {blog.title}
                  </Link>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-sm border px-1.5 py-0.5 text-xs font-medium",
                        statusConf.className,
                      )}
                    >
                      {statusConf.label}
                    </span>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {formatDate(blog.createdAt)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
