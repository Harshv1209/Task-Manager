import { memo } from "react";

export const FilterButtons = memo(function FilterButtons({
  filter,
  setFilter,
}) {
  const filters = [
    { key: "all", label: "All" },
    { key: "pending", label: "Pending" },
    { key: "completed", label: "Completed" },
  ];

  return (
    <div className="filter-buttons">
      {filters.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => setFilter(key)}
          className={`filter-button ${filter === key ? "active" : ""}`}
          aria-label={`Filter tasks by ${label.toLowerCase()}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
});
