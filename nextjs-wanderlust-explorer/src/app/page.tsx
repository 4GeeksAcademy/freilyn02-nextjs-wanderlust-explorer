"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import ExperienceGrid from "@/components/ExperienceGrid";
import FilterBar from "@/components/FilterBar";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { experiences } from "@/data/experiences";

export default function Home() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [selectedDestination, setSelectedDestination] = useState("Todos");
  const [isLoading, setIsLoading] = useState(true);

  const categories = useMemo(
    () => ["Todas", ...Array.from(new Set(experiences.map((experience) => experience.category)))],
    [],
  );

  const destinations = useMemo(
    () => ["Todos", ...Array.from(new Set(experiences.map((experience) => experience.location)))],
    [],
  );

  const categoryLabels: Record<string, string> = {
    Todas: "Todas",
    Adventure: "Aventura",
    Food: "Gastronomia",
    Culture: "Cultura",
    Wellness: "Relajacion",
    Nature: "Naturaleza",
  };

  type FilterUpdates = {
    search?: string;
    category?: string;
    destination?: string;
  };

  const updateFilters = (updates: FilterUpdates) => {
    setIsLoading(true);

    const nextSearch = updates.search ?? searchTerm;
    const nextCategory = updates.category ?? selectedCategory;
    const nextDestination = updates.destination ?? selectedDestination;

    setSearchTerm(nextSearch);
    setSelectedCategory(nextCategory);
    setSelectedDestination(nextDestination);

    const params = new URLSearchParams(searchParams.toString());

    if (nextSearch.trim()) {
      params.set("search", nextSearch.trim());
    } else {
      params.delete("search");
    }

    if (nextCategory !== "Todas") {
      params.set("category", nextCategory);
    } else {
      params.delete("category");
    }

    if (nextDestination !== "Todos") {
      params.set("destination", nextDestination);
    } else {
      params.delete("destination");
    }

    const nextQuery = params.toString();
    const nextUrl = nextQuery ? `${pathname}?${nextQuery}` : pathname;
    router.push(nextUrl, { scroll: false });
  };

  useEffect(() => {
    const searchFromUrl = searchParams.get("search") ?? "";
    const categoryFromUrl = searchParams.get("category") ?? "Todas";
    const destinationFromUrl = searchParams.get("destination") ?? "Todos";

    const isValidCategory = categories.includes(categoryFromUrl);
    const isValidDestination = destinations.includes(destinationFromUrl);

    const nextCategory = isValidCategory ? categoryFromUrl : "Todas";
    const nextDestination = isValidDestination ? destinationFromUrl : "Todos";

    queueMicrotask(() => {
      setSearchTerm((prev) => (prev === searchFromUrl ? prev : searchFromUrl));
      setSelectedCategory((prev) => (prev === nextCategory ? prev : nextCategory));
      setSelectedDestination((prev) => (prev === nextDestination ? prev : nextDestination));
    });
  }, [searchParams, categories, destinations]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setIsLoading(false);
    }, 180);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [searchTerm, selectedCategory, selectedDestination]);

  const normalizedSearchTerm = searchTerm.trim().toLowerCase();

  const filteredExperiences = experiences.filter((experience) => {
    const matchesCategory = selectedCategory === "Todas"
      ? true
      : experience.category === selectedCategory;

    const matchesDestination = selectedDestination === "Todos"
      ? true
      : experience.location === selectedDestination;

    const matchesSearch = normalizedSearchTerm
      ? experience.title.toLowerCase().includes(normalizedSearchTerm)
      : true;

    return matchesCategory && matchesDestination && matchesSearch;
  });

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Wanderlust Explorer
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Descubre experiencias por texto y categoria, sin recargar la pagina.
        </p>
      </header>

      <FilterBar
        searchTerm={searchTerm}
        selectedCategory={selectedCategory}
        selectedDestination={selectedDestination}
        categories={categories}
        destinations={destinations}
        categoryLabels={categoryLabels}
        onChangeSearch={(value) => updateFilters({ search: value })}
        onSelectCategory={(value) => updateFilters({ category: value })}
        onSelectDestination={(value) => updateFilters({ destination: value })}
      />

      {isLoading ? <LoadingSkeleton /> : <ExperienceGrid experiences={filteredExperiences} />}
    </main>
  );
}
