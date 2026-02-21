"use client";

import { useCallback, useEffect, useState } from "react";
import { getRecipeById } from "@/data/recipes";
import { useFavorites } from "@/hooks/useFavorites";
import { recipes } from "@/data/recipes";
import { Button } from "@/components/ui/Button";

const STORAGE_KEY = "culinary-compass-shopping-list";

interface ShoppingItem {
  id: string;
  text: string;
  checked: boolean;
}

function loadItems(): ShoppingItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function aggregateIngredients(recipeIds: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  recipeIds.forEach((id) => {
    const recipe = getRecipeById(id);
    recipe?.ingredients.forEach((ing) => {
      const normalized = ing.trim().toLowerCase();
      if (!seen.has(normalized)) {
        seen.add(normalized);
        result.push(ing);
      }
    });
  });
  return result;
}

export default function ShoppingListPage() {
  const { favorites } = useFavorites();
  const [items, setItems] = useState<ShoppingItem[]>([]);

  useEffect(() => {
    setItems(loadItems());
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const toggleItem = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i))
    );
  }, []);

  const addFromFavorites = useCallback(() => {
    const newIngredients = aggregateIngredients(favorites);
    const existing = new Set(items.map((i) => i.text.toLowerCase()));
    const toAdd = newIngredients.filter((ing) => !existing.has(ing.toLowerCase()));
    const newItems: ShoppingItem[] = toAdd.map((ing) => ({
      id: crypto.randomUUID(),
      text: ing,
      checked: false,
    }));
    setItems((prev) => [...prev, ...newItems]);
  }, [favorites, items]);

  const addFromAllRecipes = useCallback(() => {
    const newIngredients = aggregateIngredients(recipes.map((r) => r.id));
    const existing = new Set(items.map((i) => i.text.toLowerCase()));
    const toAdd = newIngredients.filter((ing) => !existing.has(ing.toLowerCase()));
    const newItems: ShoppingItem[] = toAdd.map((ing) => ({
      id: crypto.randomUUID(),
      text: ing,
      checked: false,
    }));
    setItems((prev) => [...prev, ...newItems]);
  }, [items]);

  const addManual = useCallback(() => {
    const text = prompt("Enter ingredient:");
    if (text?.trim()) {
      setItems((prev) => [
        ...prev,
        { id: crypto.randomUUID(), text: text.trim(), checked: false },
      ]);
    }
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearChecked = useCallback(() => {
    setItems((prev) => prev.filter((i) => !i.checked));
  }, []);

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold text-slate-900 dark:text-slate-100">
        Shopping List
      </h1>

      <div className="mb-6 flex flex-wrap gap-3">
        <Button onClick={addManual}>Add item</Button>
        <Button variant="secondary" onClick={addFromFavorites}>
          From favorites
        </Button>
        <Button variant="secondary" onClick={addFromAllRecipes}>
          From all recipes
        </Button>
        {items.some((i) => i.checked) && (
          <Button variant="ghost" onClick={clearChecked}>
            Clear checked
          </Button>
        )}
      </div>

      <ul className="space-y-2">
        {items.length === 0 ? (
          <li className="rounded-lg border-2 border-dashed border-slate-200 py-12 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">
            Your shopping list is empty. Add items or generate from recipes.
          </li>
        ) : (
          items.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800"
            >
              <input
                type="checkbox"
                id={item.id}
                checked={item.checked}
                onChange={() => toggleItem(item.id)}
                className="h-4 w-4 rounded border-slate-300 text-amber-500 focus:ring-amber-500"
              />
              <label
                htmlFor={item.id}
                className={`flex-1 cursor-pointer ${item.checked ? "text-slate-500 line-through dark:text-slate-400" : ""}`}
              >
                {item.text}
              </label>
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                aria-label="Remove item"
                className="text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
              >
                ×
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
