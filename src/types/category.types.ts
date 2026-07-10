export interface ICategory {
  name: string;
  description: string;
  color: string;
  slug: string;
  isActive: boolean;
}

export interface ICategoryInputs {
  name: string;
  color: string;
  description: string;
}
