import { useMemo } from "react";
import { useApp } from "../../context/AppContext";
import { allDrugs, CATEGORIES } from "../../data/index";
import { DrugCard } from "../DrugCard";

export function DrugListTab() {
  const { search, category, sortBy, setSearch, setCategory, favorites, isFavorite } = useApp();

  const filtered = useMemo(() => {
    let result = allDrugs;

    if (category === "__favorites__") {
      result = result.filter((d) => isFavorite(d.id));
    } else if (category !== "All") {
      result = result.filter((d) => d.category === category);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (d) =>
          d.brand.toLowerCase().includes(q) ||
          d.generic.toLowerCase().includes(q) ||
          d.ailment.toLowerCase().includes(q) ||
          d.drugClass.toLowerCase().includes(q) ||
          d.supplements.some(
            (s) =>
              s.name.toLowerCase().includes(q) ||
              s.why.toLowerCase().includes(q)
          )
      );
    }

    if (sortBy === "brand") {
      result = [...result].sort((a, b) => a.brand.localeCompare(b.brand));
    } else if (sortBy === "category") {
      result = [...result].sort((a, b) => a.category.localeCompare(b.category));
    } else if (sortBy === "supplements") {
      result = [...result].sort((a, b) => b.supplements.length - a.supplements.length);
    }

    return result;
  }, [search, category, sortBy, favorites]);

  const hasFilters = search || (category !== "All" && category !== "__favorites__");

  return (
    <div className="tab-content">
      <div className="results-bar">
        <span className="results-count">
          {category === "__favorites__"
            ? `${filtered.length} saved drug${filtered.length !== 1 ? "s" : ""}`
            : filtered.length === allDrugs.length
            ? `All ${allDrugs.length} drugs`
            : `${filtered.length} result${filtered.length !== 1 ? "s" : ""}`}
        </span>
        {hasFilters && (
          <button className="reset-btn" onClick={() => { setSearch(""); setCategory("All"); }}>
            ✕ Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            {category === "__favorites__" ? "♡" : "🔍"}
          </div>
          <p>
            {category === "__favorites__"
              ? "No saved drugs yet. Click ♡ on any drug card to save it."
              : `No results for "${search}"`}
          </p>
          {hasFilters && (
            <button onClick={() => { setSearch(""); setCategory("All"); }} className="reset-btn">
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className="cards-container">
          {filtered.map((drug) => (
            <DrugCard key={drug.id} drug={drug} />
          ))}
        </div>
      )}
    </div>
  );
}
