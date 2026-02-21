import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getRecipeById } from "@/data/recipes";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { RecipeDetailClient } from "./RecipeDetailClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function RecipeDetailPage({ params }: PageProps) {
  const { id } = await params;
  const recipe = getRecipeById(id);

  if (!recipe) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/recipes"
        className="mb-6 inline-flex items-center text-sm text-slate-600 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400"
      >
        <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to recipes
      </Link>

      <article>
        <div className="relative aspect-video overflow-hidden rounded-2xl">
          <Image
            src={recipe.image}
            alt={recipe.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 896px"
            priority
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Badge variant={recipe.difficulty}>{recipe.difficulty}</Badge>
          <Badge variant="tag">{recipe.cookTime} min</Badge>
          <Badge variant="tag">{recipe.calories} cal</Badge>
          {recipe.category && (
            <Badge variant="tag">{recipe.category}</Badge>
          )}
        </div>

        <h1 className="mt-4 text-3xl font-bold text-slate-900 dark:text-slate-100">
          {recipe.title}
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          {recipe.description}
        </p>

        <RecipeDetailClient recipe={recipe} />

        <section className="mt-8" aria-labelledby="ingredients-heading">
          <h2 id="ingredients-heading" className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Ingredients
          </h2>
          <ul className="mt-3 list-inside list-disc space-y-1 text-slate-600 dark:text-slate-400">
            {recipe.ingredients.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>
        </section>

        <section className="mt-8" aria-labelledby="steps-heading">
          <h2 id="steps-heading" className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Steps
          </h2>
          <ol className="mt-3 list-inside list-decimal space-y-2 text-slate-600 dark:text-slate-400">
            {recipe.steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>
      </article>
    </div>
  );
}
