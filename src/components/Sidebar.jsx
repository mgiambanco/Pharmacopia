import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import { allDrugs, CATEGORIES } from "../data/index";

export function Sidebar({ mobileOpen, onClose }) {
  const { category, setCategory, setActiveTab, favorites } = useApp();

  const categoryCount = useMemo(() => {
    const counts = {};
    allDrugs.forEach((d) => {
      counts[d.category] = (counts[d.category] || 0) + 1;
    });
    return counts;
  }, []);

  const handleCat = (cat) => {
    setCategory(cat);
    setActiveTab("drugs");
    onClose?.();
  };

  return (
    <>
      {mobileOpen && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`sidebar ${mobileOpen ? "mobile-open" : ""}`}>
        <div className="sidebar-title">Categories</div>

        {favorites.length > 0 && (
          <button
            className={`cat-btn ${category === "__favorites__" ? "active" : ""}`}
            onClick={() => handleCat("__favorites__")}
          >
            <span className="cat-name">♥ Saved</span>
            <span className="cat-count">{favorites.length}</span>
          </button>
        )}

        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`cat-btn ${category === cat ? "active" : ""}`}
            onClick={() => handleCat(cat)}
          >
            <span className="cat-name">{cat}</span>
            <span className="cat-count">
              {cat === "All" ? allDrugs.length : (categoryCount[cat] || 0)}
            </span>
          </button>
        ))}
      </aside>
    </>
  );
}
