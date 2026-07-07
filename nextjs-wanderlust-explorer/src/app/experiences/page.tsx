"use client";

import { useMemo } from "react";

import ExperienceCard from "../../components/ExperienceCard";
import { experiences as allExperiences } from "../../data/experiences";
import useExperiences from "../../hooks/useExperiences";

export default function ExperiencesPage() {
  const { experiences, filters, categories, updateFilters } = useExperiences();

  const locationOptions = useMemo(() => {
    return [...new Set(allExperiences.map((experience) => experience.location))]
      .sort((a, b) => a.localeCompare(b));
  }, []);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Explora el Mundo
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Encuentra experiencias por nombre, categoria y ubicacion.
        </p>
      </header>

      <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-slate-700">Buscar</span>
            <input
              type="text"
              value={filters.search}
              onChange={(event) => updateFilters({ search: event.target.value })}
              placeholder="Ej. Trek, sushi, spa..."
              className="h-11 rounded-lg border border-slate-300 px-3 text-sm outline-none ring-0 transition focus:border-slate-500"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-slate-700">Categoria</span>
            <select
              value={filters.category}
              onChange={(event) =>
                updateFilters({ category: event.target.value as (typeof categories)[number] | "" })
              }
              className="h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none ring-0 transition focus:border-slate-500"
            >
              <option value="">Todas las categorias</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-slate-700">Ubicacion</span>
            <select
              value={filters.location}
              onChange={(event) => updateFilters({ location: event.target.value })}
              className="h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none ring-0 transition focus:border-slate-500"
            >
              <option value="">Todas las ubicaciones</option>
              {locationOptions.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {experiences.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-600">
          No se encontraron resultados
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
