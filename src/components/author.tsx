import { IUser } from "@/types/auth.types";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import Link from "next/link";
import { ROUTES } from "@/lib/constants";
import { Nullable, TImage } from "@/types/common.types";

interface AuthorProps extends Partial<IUser> {
  avatar?: Nullable<TImage>;
  linkable?: boolean;
}

export const Author = ({
  name,
  username,
  avatar,
  linkable = true,
}: AuthorProps) => {
  return (
    <div className="flex items-center gap-2">
      <Avatar size="sm">
        <AvatarImage alt={name} src={avatar?.url || undefined} />
        <AvatarFallback>{name?.[0]?.toUpperCase()}</AvatarFallback>
      </Avatar>
      {username && linkable ? (
        <Link
          href={ROUTES.authors.profile(username)}
          className="text-xs font-medium hover:underline underline-offset-2 transition-colors"
        >
          {name}
        </Link>
      ) : (
        <span className="text-sm font-medium">{name}</span>
      )}
    </div>
  );
};
