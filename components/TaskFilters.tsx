
"use client";

type FilterType = "all" | "pending" | "completed";

type TaskFiltersProps = {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
};

export default function TaskFilters({
  activeFilter,
  onFilterChange,
}: TaskFiltersProps) {

  const filters: { label: string; value: FilterType }[] = [
    { label: "All Tasks", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Completed", value: "completed" },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">

      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
            activeFilter === filter.value
              ? "bg-blue-600 text-white shadow-sm"
              : "bg-white text-gray-600 hover:bg-gray-100"
          }`}
        >
          {filter.label}
        </button>
      ))}

    </div>
  );
}
