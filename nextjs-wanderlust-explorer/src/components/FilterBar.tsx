type FilterBarProps = {
  searchTerm: string;
  selectedCategory: string;
  selectedDestination: string;
  categories: string[];
  destinations: string[];
  categoryLabels: Record<string, string>;
  onChangeSearch: (value: string) => void;
  onSelectCategory: (value: string) => void;
  onSelectDestination: (value: string) => void;
};

export default function FilterBar({
  searchTerm,
  selectedCategory,
  selectedDestination,
  categories,
  destinations,
  categoryLabels,
  onChangeSearch,
  onSelectCategory,
  onSelectDestination,
}: FilterBarProps) {
  return (
    <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onChangeSearch(e.target.value)}
        placeholder="Buscar experiencias..."
        className="mb-4 w-full rounded-xl border border-slate-300 p-3 text-sm outline-none ring-0 transition focus:border-blue-500"
      />

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const active = selectedCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className={[
                "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-slate-700 hover:bg-gray-200",
              ].join(" ")}
              aria-pressed={active}
            >
              {categoryLabels[category] ?? category}
            </button>
          );
        })}
      </div>

      <select
        value={selectedDestination}
        onChange={(e) => onSelectDestination(e.target.value)}
        className="mt-4 w-full rounded-xl border border-slate-300 p-3 text-sm outline-none ring-0 transition focus:border-blue-500"
      >
        {destinations.map((destination) => (
          <option key={destination} value={destination}>
            {destination}
          </option>
        ))}
      </select>
    </section>
  );
}
