import ProfileEditForm from "@/components/profileEditForm";
import { BackButton } from "@/components/backButton";
import { ROUTES } from "@/lib/constants";
import { getMyInfo } from "@/services/user.service";
import { IUser } from "@/types/auth.types";
import { Nullable } from "@/types/common.types";

export default async function ProfileEditPage() {
  let user: Nullable<IUser> = null;

  try {
    const { data } = await getMyInfo();
    user = data || null;
  } catch (error) {
    console.error("Error fetching profile:", error);
  }

  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-10 flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <BackButton label="Back to Profile" href={ROUTES.admin.profile.root} />
        <h1 className="text-2xl font-bold tracking-tight mt-3">Edit Profile</h1>
        <p className="text-sm text-muted-foreground">
          Update your name and username.
        </p>
      </div>

      <ProfileEditForm
        defaultValues={{
          name: user?.name ?? "",
          username: user?.username ?? "",
        }}
        email={user?.email ?? ""}
        avatar={user?.avatar?.url ?? undefined}
      />
    </div>
  );
}
