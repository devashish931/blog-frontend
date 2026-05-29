import { IUser } from "@/types/auth.types";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

interface AuthorProps extends Partial<IUser> {
  image?: string;
}

export const Author = ({ name, image }: AuthorProps) => {
  return (
    <div className="flex items-center gap-1.5">
      <Avatar size="sm">
        <AvatarImage alt={name} src={image} />
        <AvatarFallback>{name?.[0]?.toUpperCase()}</AvatarFallback>
      </Avatar>
      <span className="text-xs text-muted-foreground">{name}</span>
    </div>
  );
};
