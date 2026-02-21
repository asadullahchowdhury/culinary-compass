"use client";

import type { Recipe } from "@/types/recipe";
import { useFavorites } from "@/hooks/useFavorites";
import { Button } from "@/components/ui/Button";

interface RecipeDetailClientProps {
  recipe: Recipe;
}

export function RecipeDetailClient({ recipe }: RecipeDetailClientProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favored = isFavorite(recipe.id);

  return (
    <div className="mt-6">
      <Button
        variant="secondary"
        onClick={() => toggleFavorite(recipe.id)}
        aria-label={favored ? "Remove from favorites" : "Add to favorites"}
      >
        <span className="mr-2">
          {favored ? (
            <svg className="inline h-5 w-5 fill-rose-500" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          ) : (
            <svg className="inline h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          )}
        </span>
        {favored ? "Saved" : "Save recipe"}
      </Button>
    </div>
  );
}
