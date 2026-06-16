export interface ICategory {
  name: string;
  description: string;
  slug: string;
  isActive: boolean;
}

export interface ICategoryInputs {
  name: string;
  description: string;
}
