"use client";

import { useCallback, useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { recipes } from "@/data/recipes";
import type { Recipe, RecipeFilters } from "@/types/recipe";
import { RecipeGrid } from "@/components/recipe/RecipeGrid";
import { RecipeModal } from "@/components/recipe/RecipeModal";
import { SearchBar } from "@/components/features/SearchBar";
import { FilterPanel } from "@/components/features/FilterPanel";
import { EmptyState } from "@/components/ui/EmptyState";
import { RecipeGridSkeleton } from "@/components/ui/SkeletonLoader";

const defaultFilters: RecipeFilters = {
  search: "",
  category: "All",
  cookTimeMax: null,
  difficulty: null,
};

function filterRecipes(recipes: Recipe[], filters: RecipeFilters): Recipe[] {
  return recipes.filter((r) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const matchesSearch =
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.tags.some((t) => t.toLowerCase().includes(q)) ||
        (r.category?.toLowerCase().includes(q) ?? false);
      if (!matchesSearch) return false;
    }
    if (filters.category && filters.category !== "All") {
      if (r.category !== filters.category) return false;
    }
    if (filters.cookTimeMax != null) {
      if (r.cookTime > filters.cookTimeMax) return false;
    }
    if (filters.difficulty) {
      if (r.difficulty !== filters.difficulty) return false;
    }
    return true;
  });
}

function RecipesContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "All";
  const initialSearch = searchParams.get("q") ?? "";

  const [filters, setFilters] = useState<RecipeFilters>({
    ...defaultFilters,
    category: initialCategory,
    search: initialSearch,
  });
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const filteredRecipes = useMemo(
    () => filterRecipes(recipes, filters),
    [filters]
  );

  const handleSearch = useCallback((query: string) => {
    setFilters((f) => ({ ...f, search: query }));
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold text-slate-900 dark:text-slate-100">
        Recipes
      </h1>

      <div className="mb-6">
        <SearchBar
          onSearch={handleSearch}
          placeholder="Search recipes by name, tags, or ingredients..."
        />
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        <aside className="w-full lg:w-64 lg:shrink-0">
          <FilterPanel filters={filters} onFilterChange={setFilters} />
        </aside>

        <div className="min-w-0 flex-1">
          {filteredRecipes.length > 0 ? (
            <RecipeGrid
              recipes={filteredRecipes}
              onRecipeClick={(r) => setSelectedRecipe(r)}
            />
          ) : (
            <EmptyState
              title="No recipes found"
              description="Try adjusting your search or filters to find what you're looking for."
              actionLabel="Clear filters"
              onAction={() => setFilters(defaultFilters)}
            />
          )}
        </div>
      </div>

      <RecipeModal
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />
    </div>
  );
}

export default function RecipesPage() {
  return (
    <Suspense fallback={<RecipeGridSkeleton count={8} />}>
      <RecipesContent />
    </Suspense>
  );
}
