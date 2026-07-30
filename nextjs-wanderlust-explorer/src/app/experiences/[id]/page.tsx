import Image from "next/image";
import Link from "next/link";

import { experiences } from "@/data/experiences";

type ExperienceDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ExperienceDetailPage({ params }: ExperienceDetailPageProps) {
  const { id } = await params;
  const experience = experiences.find((item) => item.id === id);
  const fullStars = Math.round(experience?.rating ?? 0);

  if (!experience) {
    return (
      <section className="mx-auto max-w-3xl rounded-2xl border border-dashed border-slate-300 p-8 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">Experiencia no encontrada</h1>
        <p className="mt-2 text-slate-600">No existe una experiencia con ese ID.</p>
        <Link
          href="/experiences"
          className="mt-5 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white"
        >
          Volver al explorador
        </Link>
      </section>
    );
  }

  return (
    <article className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <Image
        src={experience.imageUrl}
        alt={experience.title}
        width={1600}
        height={900}
        sizes="(max-width: 640px) 100vw, 896px"
        className="h-64 w-full object-cover sm:h-96"
      />

      <div className="space-y-5 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-700">
            {experience.category}
          </span>
          <span className="text-lg font-semibold text-slate-900">
            {new Intl.NumberFormat("en-US", {
              style: "currency",
              currency: "USD",
              maximumFractionDigits: 0,
            }).format(experience.price)}
          </span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {experience.title}
        </h1>

        <p className="text-sm font-medium text-slate-600">{experience.location}</p>

        <div className="flex items-center gap-2" aria-label={`Rating ${experience.rating} de 5`}>
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, index) => {
              const starNumber = index + 1;
              const isFull = starNumber <= fullStars;

              return (
                <span
                  key={starNumber}
                  className={["text-base", isFull ? "text-amber-500" : "text-slate-300"].join(" ")}
                  aria-hidden="true"
                >
                  ★
                </span>
              );
            })}
          </div>
          <span className="text-sm font-semibold text-slate-700">{experience.rating.toFixed(1)} / 5</span>
        </div>

        <p className="text-base leading-relaxed text-slate-700">{experience.description}</p>

        <div className="grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">Precio</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 0,
              }).format(experience.price)}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">Categoria</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{experience.category}</p>
          </div>
        </div>

        <Link
          href="/experiences"
          className="inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          Volver al explorador
        </Link>
      </div>
    </article>
  );
}