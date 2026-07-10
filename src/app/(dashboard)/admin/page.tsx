import { getAdminStats } from "@/services/admin.service";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BookOpen,
  CircleAlertIcon,
  CircleDotIcon,
  FileText,
  Flag,
  LayoutGrid,
  Users,
  UserX,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default async function AdminPage() {
  let stats = {
    users: { total: 0, reported: 0 },
    blogs: { total: 0, published: 0, reported: 0 },
    categories: { total: 0, active: 0, inactive: 0 },
  };

  try {
    stats = await getAdminStats();
  } catch (error) {
    console.error("Admin dashboard stats fetch error:", error);
  }

  const statCards = [
    {
      label: "Total Users",
      value: stats.users.total,
      icon: Users,
    },
    {
      label: "Reported Users",
      value: stats.users.reported,
      icon: UserX,
      colorClass: "text-red-500",
    },
    {
      label: "Total Blogs",
      value: stats.blogs.total,
      icon: FileText,
    },
    {
      label: "Published Blogs",
      value: stats.blogs.published,
      icon: BookOpen,
    },
    {
      label: "Reported Blogs",
      value: stats.blogs.reported,
      icon: Flag,
      colorClass: "text-red-500",
    },
    {
      label: "Categories",
      value: stats.categories.total,
      icon: LayoutGrid,
    },
    {
      label: "Active Categories",
      value: stats.categories.active,
      icon: CircleDotIcon,
      colorClass: "text-green-500",
    },
    {
      label: "Inactive Categories",
      value: stats.categories.inactive,
      icon: CircleAlertIcon,
      colorClass: "text-red-500",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-10 flex flex-col gap-8">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Admin Overview</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Platform-wide activity at a glance
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {statCards.map(({ label, value, icon: Icon, colorClass }) => (
          <Card key={label} size="sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {label}
                </CardTitle>
                <Icon
                  className={cn("size-4", colorClass ?? " text-blue-400")}
                />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold tracking-tight">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
