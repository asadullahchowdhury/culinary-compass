"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { recipes } from "@/data/recipes";
import type { Recipe } from "@/types/recipe";
import { getRecipeById } from "@/data/recipes";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MEALS = ["Breakfast", "Lunch", "Dinner"] as const;

const STORAGE_KEY = "culinary-compass-meal-planner";

type MealPlan = Record<string, Record<string, string | null>>;

function getEmptyPlan(): MealPlan {
  const plan: MealPlan = {};
  DAYS.forEach((day) => {
    plan[day] = { Breakfast: null, Lunch: null, Dinner: null };
  });
  return plan;
}

function loadPlan(): MealPlan {
  if (typeof window === "undefined") return getEmptyPlan();
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      const plan = getEmptyPlan();
      DAYS.forEach((day) => {
        MEALS.forEach((meal) => {
          if (parsed[day]?.[meal]) {
            plan[day][meal] = parsed[day][meal];
          }
        });
      });
      return plan;
    }
  } catch {}
  return getEmptyPlan();
}

export default function MealPlannerPage() {
  const [plan, setPlan] = useState<MealPlan>(getEmptyPlan);
  const [showPicker, setShowPicker] = useState<{ day: string; meal: string } | null>(null);

  useEffect(() => {
    setPlan(loadPlan());
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
  }, [plan]);

  const setMeal = useCallback((day: string, meal: string, recipeId: string | null) => {
    setPlan((p) => ({
      ...p,
      [day]: { ...p[day], [meal]: recipeId },
    }));
    setShowPicker(null);
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
          Meal Planner
        </h1>
        <Link href="/recipes">
          <Button variant="secondary">Browse Recipes</Button>
        </Link>
      </div>

      <p className="mb-8 text-slate-600 dark:text-slate-400">
        Click a slot to add a recipe. Your plan is saved automatically.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse">
          <thead>
            <tr>
              <th className="border border-slate-200 bg-slate-50 p-2 text-left dark:border-slate-700 dark:bg-slate-800" />
              {DAYS.map((day) => (
                <th
                  key={day}
                  className="border border-slate-200 bg-slate-50 p-2 text-center dark:border-slate-700 dark:bg-slate-800"
                >
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MEALS.map((meal) => (
              <tr key={meal}>
                <td className="border border-slate-200 bg-slate-50 p-2 font-medium dark:border-slate-700 dark:bg-slate-800">
                  {meal}
                </td>
                {DAYS.map((day) => {
                  const recipeId = plan[day]?.[meal];
                  const recipe = recipeId ? getRecipeById(recipeId) : null;
                  const isPickerOpen =
                    showPicker?.day === day && showPicker?.meal === meal;

                  return (
                    <td
                      key={`${day}-${meal}`}
                      className="border border-slate-200 p-2 dark:border-slate-700"
                    >
                      <div className="relative min-h-[80px]">
                        {recipe ? (
                          <div className="flex flex-col gap-1">
                            <span className="text-sm font-medium line-clamp-2">
                              {recipe.title}
                            </span>
                            <Badge variant="tag">{recipe.cookTime} min</Badge>
                            <button
                              type="button"
                              onClick={() => setMeal(day, meal, null)}
                              className="mt-1 text-xs text-rose-600 hover:underline dark:text-rose-400"
                            >
                              Remove
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setShowPicker({ day, meal })}
                            className="flex h-full min-h-[80px] w-full items-center justify-center rounded border-2 border-dashed border-slate-300 text-slate-500 transition-colors hover:border-amber-500 hover:text-amber-600 dark:border-slate-600 dark:text-slate-400 dark:hover:border-amber-500 dark:hover:text-amber-400"
                          >
                            + Add recipe
                          </button>
                        )}
                        {isPickerOpen && (
                          <MealPicker
                            onSelect={(id) => setMeal(day, meal, id)}
                            onClose={() => setShowPicker(null)}
                            recipes={recipes}
                          />
                        )}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MealPicker({
  recipes,
  onSelect,
  onClose,
}: {
  recipes: Recipe[];
  onSelect: (id: string) => void;
  onClose: () => void;
}) {
  return (
    <div className="absolute left-0 top-full z-10 mt-1 max-h-60 w-64 overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-800">
      <div className="flex items-center justify-between border-b border-slate-200 p-2 dark:border-slate-700">
        <span className="text-sm font-medium">Choose recipe</span>
        <button
          type="button"
          onClick={onClose}
          className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-400"
        >
          ×
        </button>
      </div>
      {recipes.map((r) => (
        <button
          key={r.id}
          type="button"
          onClick={() => onSelect(r.id)}
          className="block w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-700"
        >
          {r.title}
        </button>
      ))}
    </div>
  );
}
