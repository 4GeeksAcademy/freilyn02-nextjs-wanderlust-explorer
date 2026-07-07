import ExperienceCard from "@/components/ExperienceCard";
import type { Experience } from "@/data/experiences";

type ExperienceGridProps = {
  experiences: Experience[];
};

export default function ExperienceGrid({ experiences }: ExperienceGridProps) {
  if (experiences.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-600">
        No encontramos experiencias que coincidan con tu busqueda.
      </div>
    );
  }

  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {experiences.map((experience, index) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
            imagePriority={index < 3}
          />
        ))}
      </div>
    </section>
  );
}
