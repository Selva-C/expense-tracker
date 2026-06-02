import { CATEGORIES } from "../utils/constants";

export default function FilterBar({ filters, setFilters }) {
  const set = (key) => (ev) =>
    setFilters((f) => ({ ...f, [key]: ev.target.value }));

  const reset = () =>
    setFilters({
      category: "All",
      dateFrom: "",
      dateTo: "",
      amountMin: "",
      amountMax: "",
      search: "",
      sortBy: "date-desc",
    });

  const hasFilters =
    filters.category !== "All" ||
    filters.dateFrom ||
    filters.dateTo ||
    filters.amountMin ||
    filters.amountMax ||
    filters.search;

  return (
    <div className="filter-bar">
      <div className="filter-row">
        <input
          type="text"
          className="filter-search"
          placeholder="🔍  Search notes..."
          value={filters.search}
          onChange={set("search")}
        />

        <select className="filter-select" value={filters.category} onChange={set("category")}>
          <option value="All">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.name} value={c.name}>
              {c.icon} {c.name}
            </option>
          ))}
        </select>

        <select className="filter-select" value={filters.sortBy} onChange={set("sortBy")}>
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">Highest Amount</option>
          <option value="amount-asc">Lowest Amount</option>
        </select>
      </div>

      <div className="filter-row filter-row--secondary">
        <div className="filter-group">
          <label className="filter-label">From</label>
          <input type="date" className="filter-input" value={filters.dateFrom} onChange={set("dateFrom")} />
        </div>
        <div className="filter-group">
          <label className="filter-label">To</label>
          <input type="date" className="filter-input" value={filters.dateTo} onChange={set("dateTo")} />
        </div>
        <div className="filter-group">
          <label className="filter-label">Min ₹</label>
          <input
            type="number"
            className="filter-input"
            placeholder="0"
            value={filters.amountMin}
            onChange={set("amountMin")}
            min="0"
          />
        </div>
        <div className="filter-group">
          <label className="filter-label">Max ₹</label>
          <input
            type="number"
            className="filter-input"
            placeholder="∞"
            value={filters.amountMax}
            onChange={set("amountMax")}
            min="0"
          />
        </div>
        {hasFilters && (
          <button className="btn-reset" onClick={reset}>
            ✕ Clear
          </button>
        )}
      </div>
    </div>
  );
}
