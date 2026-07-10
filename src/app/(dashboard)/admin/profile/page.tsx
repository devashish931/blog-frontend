import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";
import { ROUTES } from "@/lib/constants";
import { getMyInfo } from "@/services/user.service";
import { IUser } from "@/types/auth.types";
import { Nullable } from "@/types/common.types";
import { Pencil, KeyRound } from "lucide-react";
import Link from "next/link";

export default async function ProfilePage() {
  let user: Nullable<IUser> = null;

  try {
    const { data } = await getMyInfo();
    user = data || null;
  } catch (error) {
    console.error("Error fetching profile:", error);
  }

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-10 flex flex-col gap-8">
      <div className="w-full flex flex-col items-center text-center">
        <Avatar size="lg" className="w-28! h-28! mb-2">
          <AvatarImage src={user?.avatar?.url ?? undefined} />
          <AvatarFallback className="text-2xl">
            {user?.name?.[0]?.toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col gap-0.5">
          <h1 className="text-lg font-semibold tracking-tight">{user?.name}</h1>
          <p className="text-xs text-muted-foreground">{user?.email}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 justify-between">
          <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Details
          </h2>
          <Link
            href={ROUTES.admin.profile.edit}
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors border border-border rounded-md px-3 py-1.5 hover:bg-muted"
          >
            <Pencil className="size-3" />
            Edit Profile
          </Link>
        </div>
        <div className="flex flex-col gap-px">
          {[
            { label: "Name", value: user?.name },
            {
              label: "Username",
              value: user?.username ? `@${user.username}` : null,
            },
            { label: "Email", value: user?.email },
            { label: "Member since", value: memberSince },
          ].map(({ label, value }) => (
            <Item key={label} variant="muted">
              <ItemContent>
                <ItemTitle className="text-muted-foreground font-normal">
                  {label}
                </ItemTitle>
                <ItemDescription className="text-foreground">
                  {value ?? "—"}
                </ItemDescription>
              </ItemContent>
            </Item>
          ))}
        </div>
      </div>

      <div className="border-t border-border pt-6 flex flex-col gap-3">
        <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Security
        </h2>
        <Item variant="outline" asChild>
          <Link href={ROUTES.auth.changePassword}>
            <ItemContent>
              <div className="flex items-center gap-2">
                <KeyRound className="size-3.5 text-muted-foreground shrink-0" />
                <ItemTitle>Change Password</ItemTitle>
              </div>
              <ItemDescription>Update your account password</ItemDescription>
            </ItemContent>
          </Link>
        </Item>
      </div>
    </div>
  );
}
