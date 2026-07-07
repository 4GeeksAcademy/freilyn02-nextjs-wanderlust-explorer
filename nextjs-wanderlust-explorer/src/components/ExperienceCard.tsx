"use client";

import Image from "next/image";

import { useFavorites } from "../context/FavoritesContext";
import type { Experience } from "../data/experiences";

type ExperienceCardProps = {
  experience: Experience;
  imagePriority?: boolean;
};

export default function ExperienceCard({ experience, imagePriority = false }: ExperienceCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(experience.id);
  const fullStars = Math.round(experience.rating);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg">
      <div className="relative aspect-video w-full overflow-hidden">
        <button
          type="button"
          onClick={() => toggleFavorite(experience.id)}
          aria-label={favorite ? "Quitar de favoritos" : "Agregar a favoritos"}
          className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 ring-1 ring-slate-200 backdrop-blur transition hover:scale-105"
        >
          <svg
            viewBox="0 0 24 24"
            className={[
              "h-5 w-5 transition-colors",
              favorite ? "fill-rose-500 text-rose-500" : "fill-none text-slate-500",
            ].join(" ")}
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 21s-6.716-4.36-9.193-8.027C.854 10.08 1.49 6.37 4.59 4.724c2.28-1.21 4.707-.611 6.41 1.07 1.703-1.681 4.13-2.28 6.41-1.07 3.1 1.646 3.736 5.356 1.783 8.249C18.716 16.64 12 21 12 21Z" />
          </svg>
        </button>

        <Image
          src={experience.imageUrl}
          alt={experience.title}
          fill
          priority={imagePriority}
          loading={imagePriority ? "eager" : undefined}
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col space-y-3 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-700">
            {experience.category}
          </span>
          <span className="shrink-0 text-sm font-semibold text-slate-900">
            {new Intl.NumberFormat("en-US", {
              style: "currency",
              currency: "USD",
              maximumFractionDigits: 0,
            }).format(experience.price)}
          </span>
        </div>

        <div className="space-y-1">
          <h3 className="line-clamp-2 text-lg font-semibold leading-tight text-slate-900">
            {experience.title}
          </h3>
          <span className="inline-flex rounded-full bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-700 ring-1 ring-sky-100">
            {experience.location}
          </span>
        </div>

        <p className="line-clamp-3 text-sm leading-relaxed text-slate-700">
          {experience.description}
        </p>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1" aria-label={`Rating ${experience.rating} de 5`}>
            {Array.from({ length: 5 }).map((_, index) => {
              const starNumber = index + 1;
              const isFull = starNumber <= fullStars;

              return (
                <span
                  key={starNumber}
                  className={[
                    "text-base",
                    isFull ? "text-amber-500" : "text-slate-300",
                  ].join(" ")}
                  aria-hidden="true"
                >
                  ★
                </span>
              );
            })}
          </div>
          <span className="text-sm font-medium text-slate-700">
            {experience.rating.toFixed(1)}
          </span>
        </div>

      </div>
    </article>
  );
}
