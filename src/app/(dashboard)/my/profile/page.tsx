import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  ItemGroup,
  Item,
  ItemHeader,
  ItemTitle,
  ItemDescription,
  ItemContent,
} from "@/components/ui/item";
import { ROUTES } from "@/lib/constants";
import { getMyInfo } from "@/services/user.service";
import { IUser } from "@/types/auth.types";
import { Nullable } from "@/types/common.types";

import Link from "next/link";

const inputClass =
  "flex h-9 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50";

export default async function ProfilePage() {
  let user: Nullable<IUser> = null;

  try {
    const { data } = await getMyInfo();
    user = data || null;
  } catch (error) {
    console.error("Auth fetch failed in PublicLayout:", error);
  }

  return (
    <div className="w-full flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Avatar size="lg" className="w-16! h-16!">
          <AvatarImage />
          <AvatarFallback className="text-lg">
            {user?.name?.[0]?.toUpperCase()}
          </AvatarFallback>
        </Avatar>

        <div className="flex flex-col gap-0.5">
          <h1 className="text-xl font-bold tracking-tight">{user?.name}</h1>
          <p className="text-sm text-muted-foreground">{user?.email}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="text-base font-semibold">Profile Information</h2>
        <form className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Name</label>
            <input
              type="text"
              defaultValue={user?.name}
              className={inputClass}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Email</label>
            <input
              type="email"
              defaultValue={user?.email}
              disabled
              className={inputClass}
            />
            <p className="text-xs text-muted-foreground">
              Email cannot be changed.
            </p>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground text-sm font-medium px-4 py-2 hover:opacity-90 transition-opacity"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>

      <div className="border-t border-border pt-6 flex flex-col gap-4">
        <h2 className="text-base font-semibold">Security</h2>
        <ItemGroup>
          <Item variant="outline">
            <ItemContent>
              <ItemHeader>
                <ItemTitle className="text-sm">
                  <Link
                    href={ROUTES.auth.changePassword}
                    className="hover:underline"
                  >
                    Change Password
                  </Link>
                </ItemTitle>
                <ItemDescription>Update your account password.</ItemDescription>
              </ItemHeader>
            </ItemContent>
          </Item>
        </ItemGroup>
      </div>

      <div className="border-t border-border pt-6">
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md border border-destructive text-destructive text-sm font-medium px-4 py-2 hover:bg-destructive/10 transition-colors"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
