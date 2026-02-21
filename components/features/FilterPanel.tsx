"use client";

import { useCallback, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { RecipeFilters } from "@/types/recipe";

const CATEGORIES = [
  "All",
  "Breakfast",
  "Lunch",
  "Dinner",
  "Dessert",
  "Snack",
  "Vegetarian",
];

const DIFFICULTIES = [
  { value: "", label: "All" },
  { value: "easy", label: "Easy" },
  { value: "medium", label: "Medium" },
  { value: "hard", label: "Hard" },
];

const COOK_TIME_PRESETS = [
  { value: null, label: "Any" },
  { value: 15, label: "≤ 15 min" },
  { value: 30, label: "≤ 30 min" },
  { value: 60, label: "≤ 1 hr" },
  { value: 90, label: "≤ 1.5 hr" },
];

interface FilterPanelProps {
  filters: RecipeFilters;
  onFilterChange: (filters: RecipeFilters) => void;
  className?: string;
}

export function FilterPanel({
  filters,
  onFilterChange,
  className = "",
}: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  const updateFilter = useCallback(
    <K extends keyof RecipeFilters>(key: K, value: RecipeFilters[K]) => {
      onFilterChange({ ...filters, [key]: value });
    },
    [filters, onFilterChange]
  );

  const clearFilters = useCallback(() => {
    onFilterChange({
      search: "",
      category: "All",
      cookTimeMax: null,
      difficulty: null,
    });
  }, [onFilterChange]);

  const hasActiveFilters =
    filters.category !== "All" ||
    filters.cookTimeMax !== null ||
    filters.difficulty !== null;

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="mb-4 flex w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-800 lg:hidden"
        aria-expanded={isOpen}
        aria-controls="filter-panel"
      >
        <span className="font-medium">Filters</span>
        <svg
          className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div
        id="filter-panel"
        className={`space-y-6 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800 ${
          !isOpen ? "hidden lg:block" : ""
        }`}
      >
        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
            Category
          </h3>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => updateFilter("category", cat)}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                  filters.category === cat
                    ? "bg-amber-500 text-white dark:bg-amber-500 dark:text-slate-900"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
            Difficulty
          </h3>
          <select
            value={filters.difficulty ?? ""}
            onChange={(e) =>
              updateFilter("difficulty", e.target.value || null)
            }
            aria-label="Filter by difficulty"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
          >
            {DIFFICULTIES.map((d) => (
              <option key={d.value || "all"} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
            Max Cook Time
          </h3>
          <select
            value={filters.cookTimeMax ?? ""}
            onChange={(e) =>
              updateFilter(
                "cookTimeMax",
                e.target.value ? Number(e.target.value) : null
              )
            }
            aria-label="Filter by maximum cook time"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
          >
            {COOK_TIME_PRESETS.map((p) => (
              <option key={p.label} value={p.value ?? ""}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <Button variant="secondary" size="sm" onClick={clearFilters}>
            Clear filters
          </Button>
        )}
      </div>
    </div>
  );
}
