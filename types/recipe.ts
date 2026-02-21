export interface Recipe {
  id: string;
  title: string;
  image: string;
  description: string;
  ingredients: string[];
  steps: string[];
  tags: string[];
  difficulty: "easy" | "medium" | "hard";
  cookTime: number;
  calories: number;
  category?: string;
}

export type RecipeFilters = {
  search: string;
  category: string;
  cookTimeMax: number | null;
  difficulty: string | null;
};
