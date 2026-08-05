"use client";

import { useMemo } from "react";

import ExperienceCard from "../../components/ExperienceCard";
import FilterBar from "../../components/FilterBar";
import SearchBar from "../../components/SearchBar";
import { experiences as allExperiences } from "../../data/experiences";
import useExperiences from "../../hooks/useExperiences";

const categoryLabels: Record<string, string> = {
  Adventure: "Adventure",
  Food: "Food",
  Culture: "Culture",
  Wellness: "Wellness",
  Nature: "Nature",
};

export default function ExperiencesPage() {
  const { experiences, filters, categories, updateFilters } = useExperiences();

  const locationOptions = useMemo(() => {
    return [...new Set(allExperiences.map((experience) => experience.location))]
      .sort((a, b) => a.localeCompare(b));
  }, []);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="font-heading text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Explore the World
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Find experiences by name, category, and location.
        </p>
      </header>

      <section className="mb-8 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-4">
          <SearchBar
            value={filters.search}
            onChange={(value) => updateFilters({ search: value })}
            placeholder="E.g. Trek, sushi, spa..."
          />
        </div>

        <FilterBar
          selectedCategory={filters.category}
          selectedDestination={filters.location}
          categories={[...categories]}
          destinations={locationOptions}
          categoryLabels={categoryLabels}
          onSelectCategory={(value) =>
            updateFilters({ category: value as (typeof categories)[number] | "" })
          }
          onSelectDestination={(value) => updateFilters({ location: value })}
        />
      </section>

      {experiences.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-600">
          No results found
        </div>
      ) : (
        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {experiences.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </section>
      )}
    </main>
  );
}