import { IUser } from "./auth.types";
import { ICategory } from "./category.types";
import { Nullable, TImage } from "./common.types";

export enum BLOG_STATUS {
  DRAFT = "DRAFT",
  PUBLISHED = "PUBLISHED",
  ARCHIVED = "ARCHIVED",
}

export interface IBlog {
  title: string;
  content: string;
  description: string;
  slug: string;
  category: ICategory;
  status: BLOG_STATUS;
  publishedAt: string | null;
  createdAt: string;
  updatedAt?: string;
  author: Partial<IUser>;
  updatedBy: string;
  coverImage?: Nullable<TImage>;
  reportCount?: number;
  tags: string[];
}

export type BlogInputs = {
  title: string;
  description: string;
  content: string;
  category: string;
  coverImage?: TImage;
  tags: string[];
};
