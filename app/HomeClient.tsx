"use client";

import { useState } from "react";
import type { Recipe } from "@/types/recipe";
import { RecipeGrid } from "@/components/recipe/RecipeGrid";
import { RecipeModal } from "@/components/recipe/RecipeModal";

interface HomeClientProps {
  recipes: Recipe[];
}

export function HomeClient({ recipes }: HomeClientProps) {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  return (
    <>
      <RecipeGrid
        recipes={recipes}
        onRecipeClick={(r) => setSelectedRecipe(r)}
      />
      <RecipeModal
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />
    </>
  );
}
