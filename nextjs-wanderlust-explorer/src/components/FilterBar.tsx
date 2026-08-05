type FilterBarProps = {
  selectedCategory: string;
  selectedDestination: string;
  categories: string[];
  destinations: string[];
  categoryLabels: Record<string, string>;
  onSelectCategory: (value: string) => void;
  onSelectDestination: (value: string) => void;
};

export default function FilterBar({
  selectedCategory,
  selectedDestination,
  categories,
  destinations,
  categoryLabels,
  onSelectCategory,
  onSelectDestination,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <span className="mb-2 block text-sm font-medium text-slate-700">Category</span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onSelectCategory("")}
            className={[
              "rounded-full px-3 py-2 text-sm font-medium transition-colors",
              selectedCategory === ""
                ? "bg-accent text-white"
                : "bg-surface text-text-muted hover:bg-border",
            ].join(" ")}
            aria-pressed={selectedCategory === ""}
          >
            All categories
          </button>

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
                    ? "bg-accent text-white"
                    : "bg-surface text-text-muted hover:bg-border",
                ].join(" ")}
                aria-pressed={active}
              >
                {categoryLabels[category] ?? category}
              </button>
            );
          })}
        </div>
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium text-slate-700">Location</span>
        <select
          value={selectedDestination}
          onChange={(event) => onSelectDestination(event.target.value)}
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm outline-none ring-0 transition focus:border-primary"
        >
          <option value="">All locations</option>
          {destinations.map((destination) => (
            <option key={destination} value={destination}>
              {destination}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}