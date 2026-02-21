"use client";

import type { Recipe } from "@/types/recipe";
import { RecipeCard } from "./RecipeCard";
import { RecipeGridSkeleton } from "@/components/ui/SkeletonLoader";

interface RecipeGridProps {
  recipes: Recipe[];
  loading?: boolean;
  onRecipeClick?: (recipe: Recipe) => void;
}

export function RecipeGrid({
  recipes,
  loading = false,
  onRecipeClick,
}: RecipeGridProps) {
  if (loading) {
    return <RecipeGridSkeleton count={8} />;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          onClick={() => onRecipeClick?.(recipe)}
        />
      ))}
    </div>
  );
}
