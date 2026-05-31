import { IUser } from "@/types/auth.types";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import Link from "next/link";
import { ROUTES } from "@/lib/constants";

interface AuthorProps extends Partial<IUser> {
  image?: string;
}

export const Author = ({ name, username, image }: AuthorProps) => {
  return (
    <div className="flex items-center gap-1.5">
      <Avatar size="sm">
        <AvatarImage alt={name} src={image} />
        <AvatarFallback>{name?.[0]?.toUpperCase()}</AvatarFallback>
      </Avatar>
      {username ? (
        <Link
          href={ROUTES.authors.profile(username)}
          className="text-xs text-muted-foreground hover:underline underline-offset-2 transition-colors"
        >
          {name}
        </Link>
      ) : (
        <span className="text-xs text-muted-foreground">{name}</span>
      )}
    </div>
  );
};
