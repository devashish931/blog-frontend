import { IUser } from "./auth.types";
import { ICategory } from "./category.types";

export enum BLOG_STATUS {
  DRAFT = "DRAFT",
  PUBLISHED = "PUBLISHED",
  ARCHIVED = "ARCHIVED",
}

export interface IBlog {
  title: string;
  content: string;
  slug: string;
  category: ICategory;
  status: BLOG_STATUS;
  publishedAt: string | null;
  createdAt: string;
  author: Partial<IUser>;
  updatedBy: string;
}

export type BlogInputs = {
  title: string;
  content: string;
  category: string;
};
