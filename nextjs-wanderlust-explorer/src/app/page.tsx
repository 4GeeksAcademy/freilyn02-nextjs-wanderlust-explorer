import Link from "next/link";

import ExperienceCard from "@/components/ExperienceCard";
import { EXPERIENCE_CATEGORIES, experiences } from "@/data/experiences";

const categoryLabels: Record<string, string> = {
  Adventure: "Adventure",
  Food: "Food",
  Culture: "Culture",
  Wellness: "Wellness",
  Nature: "Nature",
};

export default function Home() {
  const featuredExperiences = experiences.slice(0, 3);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <section className="flex flex-col items-center rounded-3xl bg-hero px-4 py-16 text-center">
        <h1 className="font-heading text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Wanderlust Explorer
        </h1>
        <p className="mt-4 max-w-2xl text-base text-slate-700 sm:text-lg">
          Discover travel experiences around the world. Search by text,
          filter by category and destination, and save your favorites.
        </p>
        <Link
          href="/experiences"
          className="mt-8 inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Explore experiences
        </Link>
      </section>

      <section className="py-12">
        <h2 className="font-heading text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Browse by category
        </h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {EXPERIENCE_CATEGORIES.map((category) => (
            <Link
              key={category}
              href={`/experiences?category=${category}`}
              className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-gray-200"
            >
              {categoryLabels[category] ?? category}
            </Link>
          ))}
        </div>
      </section>

      <section className="pb-16">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Featured experiences
          </h2>
          <Link
            href="/experiences"
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            View all
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredExperiences.map((experience, index) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              imagePriority={index < 3}
            />
          ))}
        </div>
      </section>
    </main>
  );
}