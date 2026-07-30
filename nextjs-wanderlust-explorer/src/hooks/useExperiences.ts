"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import {
  EXPERIENCE_CATEGORIES,
  experiences,
  type ExperienceCategory,
} from "../data/experiences";

type ExperienceFilters = {
  search?: string;
  category?: ExperienceCategory | "";
  location?: string;
};

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export default function useExperiences() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const search = searchParams.get("search") ?? "";
  const categoryParam = searchParams.get("category") ?? "";
  const location = searchParams.get("location") ?? searchParams.get("destination") ?? "";

  const category = EXPERIENCE_CATEGORIES.includes(categoryParam as ExperienceCategory)
    ? (categoryParam as ExperienceCategory)
    : "";

  const filteredExperiences = useMemo(() => {
    const trimmedSearch = search.trim();
    const searchRegex = trimmedSearch
      ? new RegExp(escapeRegExp(trimmedSearch), "i")
      : null;
    const locationRegex = location
      ? new RegExp(escapeRegExp(location), "i")
      : null;

    return experiences.filter((experience) => {
      const matchesSearch = searchRegex
        ? searchRegex.test(experience.title)
        : true;

      const matchesCategory = category ? experience.category === category : true;

      const matchesLocation = locationRegex
        ? locationRegex.test(experience.location)
        : true;

      return matchesSearch && matchesCategory && matchesLocation;
    });
  }, [search, category, location]);

  const updateFilters = (filters: ExperienceFilters) => {
    const params = new URLSearchParams(searchParams.toString());

    const nextSearch = filters.search ?? search;
    const nextCategory = filters.category ?? category;
    const nextLocation = filters.location ?? location;

    if (nextSearch.trim()) {
      params.set("search", nextSearch.trim());
    } else {
      params.delete("search");
    }

    if (nextCategory) {
      params.set("category", nextCategory);
    } else {
      params.delete("category");
    }

    if (nextLocation.trim()) {
      params.set("location", nextLocation.trim());
      params.delete("destination");
    } else {
      params.delete("location");
      params.delete("destination");
    }

    const query = params.toString();
    const nextUrl = query ? `${pathname}?${query}` : pathname;

    router.push(nextUrl, { scroll: false });
  };

  const clearFilters = () => {
    router.push(pathname, { scroll: false });
  };

  return {
    experiences: filteredExperiences,
    filters: {
      search,
      category,
      location,
    },
    updateFilters,
    clearFilters,
    categories: EXPERIENCE_CATEGORIES,
  };
}