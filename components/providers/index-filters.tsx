"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { ProjectCategory, ProjectSortOption } from "@/types/project";

export type BlogSortOption = "newest" | "oldest" | "shortest";

function createIndexFilters<Category extends string, Sort extends string>(
  initialCategory: Category,
  initialSort: Sort,
) {
  function useFilterState() {
    const [category, setCategory] = useState(initialCategory);
    const [searchQuery, setSearchQuery] = useState("");
    const [sortBy, setSortBy] = useState(initialSort);
    const [showOld, setShowOld] = useState(false);
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

    function resetFilters() {
      setCategory(initialCategory);
      setSearchQuery("");
      setSortBy(initialSort);
    }

    return {
      category,
      setCategory,
      searchQuery,
      setSearchQuery,
      sortBy,
      setSortBy,
      showOld,
      setShowOld,
      viewMode,
      setViewMode,
      resetFilters,
    };
  }

  const Context = createContext<ReturnType<typeof useFilterState> | null>(null);

  function Provider({ children }: { children: ReactNode }) {
    const filters = useFilterState();
    return <Context.Provider value={filters}>{children}</Context.Provider>;
  }

  function useFilters() {
    const filters = useContext(Context);
    if (!filters) throw new Error("Missing index filter provider");
    return filters;
  }

  return [Provider, useFilters] as const;
}

export const [ProjectFilters, useProjectFilters] =
  createIndexFilters<ProjectCategory, ProjectSortOption>("All", "default");
export const [BlogFilters, useBlogFilters] =
  createIndexFilters<string, BlogSortOption>("All", "newest");
