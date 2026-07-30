"use client";

import ExperienceCard from "../../components/ExperienceCard";
import { useFavorites } from "../../context/FavoritesContext";
import { experiences } from "../../data/experiences";

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  const favoriteExperiences = experiences.filter((experience) => favorites.includes(experience.id));

  return (
    <section className="mx-auto w-full max-w-7xl py-6">
      <h1 className="font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">My Favorites</h1>
      <p className="mt-2 text-slate-600">Your saved experiences in one place.</p>

      {favoriteExperiences.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-600">
          You don&apos;t have any favorite experiences yet
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {favoriteExperiences.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      )}
    </section>
  );
}