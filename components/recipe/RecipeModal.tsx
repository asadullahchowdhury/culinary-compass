"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { Recipe } from "@/types/recipe";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useFavorites } from "@/hooks/useFavorites";

interface RecipeModalProps {
  recipe: Recipe | null;
  onClose: () => void;
}

export function RecipeModal({ recipe, onClose }: RecipeModalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { isFavorite, toggleFavorite } = useFavorites();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("keydown", handleEscape);
    document.addEventListener("mousedown", handleClickOutside);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  useEffect(() => {
    if (!recipe) return;
    const focusable = ref.current?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable?.[0] as HTMLElement | undefined;
    first?.focus();
  }, [recipe]);

  const favored = recipe ? isFavorite(recipe.id) : false;

  const handleClose = () => {
    onClose();
  };

  if (!recipe) return null;

  return (
    <AnimatePresence onExitComplete={() => {}}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="recipe-modal-title"
      >
        <motion.div
          ref={ref}
          initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl dark:bg-slate-800"
        >
          <div className="relative aspect-video">
            <Image
              src={recipe.image}
              alt={recipe.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 672px"
            />
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full bg-white/90 p-2 shadow hover:bg-white dark:bg-slate-800/90 dark:hover:bg-slate-700"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => toggleFavorite(recipe.id)}
              aria-label={favored ? "Remove from favorites" : "Add to favorites"}
              className="absolute left-4 top-4 rounded-full bg-white/90 p-2 shadow hover:bg-white dark:bg-slate-800/90 dark:hover:bg-slate-700"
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

          <div className="p-6">
            <div className="flex flex-wrap gap-2">
              <Badge variant={recipe.difficulty}>{recipe.difficulty}</Badge>
              <Badge variant="tag">{recipe.cookTime} min</Badge>
              <Badge variant="tag">{recipe.calories} cal</Badge>
              {recipe.category && (
                <Badge variant="tag">{recipe.category}</Badge>
              )}
            </div>
            <h2 id="recipe-modal-title" className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
              {recipe.title}
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              {recipe.description}
            </p>

            <section className="mt-6" aria-labelledby="ingredients-heading">
              <h3 id="ingredients-heading" className="font-semibold text-slate-900 dark:text-slate-100">
                Ingredients
              </h3>
              <ul className="mt-2 list-inside list-disc space-y-1 text-slate-600 dark:text-slate-400">
                {recipe.ingredients.map((ing, i) => (
                  <li key={i}>{ing}</li>
                ))}
              </ul>
            </section>

            <section className="mt-6" aria-labelledby="steps-heading">
              <h3 id="steps-heading" className="font-semibold text-slate-900 dark:text-slate-100">
                Steps
              </h3>
              <ol className="mt-2 list-inside list-decimal space-y-2 text-slate-600 dark:text-slate-400">
                {recipe.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </section>

            <div className="mt-6 flex gap-4">
              <Link href={`/recipes/${recipe.id}`}>
                <Button>View full page</Button>
              </Link>
              <Button variant="secondary" onClick={handleClose}>
                Close
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
