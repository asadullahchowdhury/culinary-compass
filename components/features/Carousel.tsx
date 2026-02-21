"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { Recipe } from "@/types/recipe";
import { Badge } from "@/components/ui/Badge";

interface CarouselProps {
  recipes: Recipe[];
  className?: string;
}

export function Carousel({ recipes, className = "" }: CarouselProps) {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % recipes.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [recipes.length, prefersReducedMotion]);

  const goTo = (i: number) => setIndex(i);
  const prev = () => setIndex((i) => (i - 1 + recipes.length) % recipes.length);
  const next = () => setIndex((i) => (i + 1) % recipes.length);

  if (recipes.length === 0) return null;

  const recipe = recipes[index];

  return (
    <section
      className={`relative overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 ${className}`}
      aria-label="Featured recipes carousel"
      aria-live="polite"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={recipe.id}
          initial={prefersReducedMotion ? undefined : { opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col md:flex-row"
        >
          <div className="relative h-64 w-full shrink-0 md:h-80 md:w-1/2">
            <Image
              src={recipe.image}
              alt={recipe.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
          <div className="flex flex-1 flex-col justify-center p-6 md:p-8">
            <Badge variant={recipe.difficulty}>{recipe.difficulty}</Badge>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100 md:text-3xl">
              {recipe.title}
            </h2>
            <p className="mt-2 line-clamp-2 text-slate-600 dark:text-slate-400">
              {recipe.description}
            </p>
            <div className="mt-4 flex items-center gap-4">
              <span className="text-sm text-slate-500 dark:text-slate-400">
                {recipe.cookTime} min
              </span>
              <Link
                href={`/recipes?id=${recipe.id}`}
                className="font-medium text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
              >
                View recipe →
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between md:bottom-6 md:left-6 md:right-6">
        <div className="flex gap-2" role="tablist" aria-label="Carousel slides">
          {recipes.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all ${
                i === index
                  ? "w-8 bg-amber-500"
                  : "w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-600 dark:hover:bg-slate-500"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="rounded-lg bg-white/80 p-2 shadow hover:bg-white dark:bg-slate-800/80 dark:hover:bg-slate-700"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="rounded-lg bg-white/80 p-2 shadow hover:bg-white dark:bg-slate-800/80 dark:hover:bg-slate-700"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
