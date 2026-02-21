"use client";

import { memo } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Recipe } from "@/types/recipe";
import { Badge } from "@/components/ui/Badge";
import { useFavorites } from "@/hooks/useFavorites";

interface RecipeCardProps {
  recipe: Recipe;
  onClick?: () => void;
}

function RecipeCardComponent({ recipe, onClick }: RecipeCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favored = isFavorite(recipe.id);
  const prefersReducedMotion = useReducedMotion();

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(recipe.id);
  };

  return (
    <motion.article
      layout
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
      className="group cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md transition-shadow hover:shadow-lg dark:border-slate-700 dark:bg-slate-800"
      whileHover={prefersReducedMotion ? undefined : { y: -4, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      aria-label={`View recipe: ${recipe.title}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={recipe.image}
          alt={recipe.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          loading="lazy"
        />
        <button
          type="button"
          onClick={handleFavoriteClick}
          aria-label={favored ? "Remove from favorites" : "Add to favorites"}
          className="absolute right-3 top-3 rounded-full bg-white/90 p-2 shadow transition-colors hover:bg-white dark:bg-slate-800/90 dark:hover:bg-slate-700"
        >
          <svg
            className={`h-5 w-5 ${favored ? "fill-rose-500 text-rose-500" : "fill-none text-slate-600 dark:text-slate-400"}`}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-slate-900 line-clamp-2 dark:text-slate-100">
          {recipe.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
          {recipe.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge variant={recipe.difficulty}>{recipe.difficulty}</Badge>
          <Badge variant="tag">{recipe.cookTime} min</Badge>
          {recipe.category && (
            <Badge variant="tag">{recipe.category}</Badge>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export const RecipeCard = memo(RecipeCardComponent);
