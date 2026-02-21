"use client";

import { useMemo, useState } from "react";
import { recipes } from "@/data/recipes";
import type { Recipe } from "@/types/recipe";
import { useFavorites } from "@/hooks/useFavorites";
import { RecipeGrid } from "@/components/recipe/RecipeGrid";
import { RecipeModal } from "@/components/recipe/RecipeModal";
import { EmptyState } from "@/components/ui/EmptyState";

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const favoriteRecipes = useMemo(
    () => recipes.filter((r) => favorites.includes(r.id)),
    [favorites]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold text-slate-900 dark:text-slate-100">
        Favorites
      </h1>

      {favoriteRecipes.length > 0 ? (
        <RecipeGrid
          recipes={favoriteRecipes}
          onRecipeClick={(r) => setSelectedRecipe(r)}
        />
      ) : (
        <EmptyState
          title="No favorites yet"
          description="Explore our recipe collection and save your favorites for quick access later."
          actionLabel="Explore recipes"
          actionHref="/recipes"
        />
      )}

      <RecipeModal
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />
    </div>
  );
}
