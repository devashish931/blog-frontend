export enum BLOG_STATUS {
  DRAFT = "DRAFT",
  PUBLISHED = "PUBLISHED",
  ARCHIVED = "ARCHIVED",
}

export interface IBlog {
  title: string;
  content: string;
  slug: string;
  category: string;
  status: BLOG_STATUS;
  publishedAt: string | null;
  createdAt: string;
  createdBy: string;
  updatedBy: string;
}

export type BlogInputs = {
  title: string;
  content: string;
  category: string;
};
