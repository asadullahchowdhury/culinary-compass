import Link from "next/link";
import { recipes } from "@/data/recipes";
import { Carousel } from "@/components/features/Carousel";
import { RecipeGrid } from "@/components/recipe/RecipeGrid";
import { Button } from "@/components/ui/Button";
import { HomeClient } from "./HomeClient";

const CATEGORIES = [
  "Breakfast",
  "Lunch",
  "Dinner",
  "Dessert",
  "Snack",
];

const featuredRecipes = recipes.slice(0, 5);
const recentRecipes = recipes.slice(0, 8);

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-amber-50 to-white dark:from-slate-900 dark:to-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl lg:text-6xl">
              Your Culinary Journey Starts Here
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
              Discover delicious recipes, plan your meals, and explore new flavors with our curated collection.
            </p>
            <div className="mt-8">
              <Link href="/recipes">
                <Button size="lg">Explore Recipes</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-slate-100">
          Featured Recipes
        </h2>
        <Carousel recipes={featuredRecipes} />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-slate-100">
          Browse by Category
        </h2>
        <div className="flex flex-wrap gap-3">
          {CATEGORIES.map((cat) => (
            <Link key={cat} href={`/recipes?category=${encodeURIComponent(cat)}`}>
              <span className="inline-flex rounded-xl border border-slate-200 bg-white px-6 py-3 font-medium text-slate-700 transition-colors hover:border-amber-500 hover:bg-amber-50 hover:text-amber-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-amber-500 dark:hover:bg-amber-900/20 dark:hover:text-amber-400">
                {cat}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-slate-100">
          Recent Recipes
        </h2>
        <HomeClient recipes={recentRecipes} />
      </section>
    </>
  );
}
