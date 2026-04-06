import { useApp } from "../context/AppContext";
import { allDrugs } from "../data/index";

const totalSupplements = allDrugs.reduce((a, d) => a + d.supplements.length, 0);

export function Header() {
  const { theme, toggleTheme, favorites, setActiveTab, setCategory, compareList, setCompareOpen, compareOpen } = useApp();

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="logo-mark">🌿</div>
          <div>
            <h1 className="site-title">Pharmacopia</h1>
            <p className="site-sub">Evidence-Based Natural Alternatives to Common Drugs</p>
          </div>
        </div>

        <div className="header-right">
          <div className="header-stats">
            <div className="stat">
              <span className="stat-num">{allDrugs.length}</span>
              <span className="stat-label">Drugs</span>
            </div>
            <div className="stat-sep">·</div>
            <div className="stat">
              <span className="stat-num">{totalSupplements}</span>
              <span className="stat-label">Alternatives</span>
            </div>
          </div>

          <div className="header-actions">
            {compareList.length > 0 && (
              <button
                className={`compare-float-btn ${compareOpen ? "active" : ""}`}
                onClick={() => compareList.length === 2 ? setCompareOpen(!compareOpen) : null}
                title={compareList.length === 2 ? "Open comparison" : `Select ${2 - compareList.length} more drug to compare`}
              >
                ⇄ Compare {compareList.length}/2
              </button>
            )}

            {favorites.length > 0 && (
              <button
                className="favorites-btn"
                onClick={() => { setCategory("__favorites__"); setActiveTab("drugs"); }}
                title="View saved drugs"
              >
                ♥ {favorites.length}
              </button>
            )}

            <button
              className="theme-toggle"
              onClick={toggleTheme}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? "☀" : "☾"}
            </button>
          </div>
        </div>
      </div>

      {/* Doctor CTA banner */}
      <div className="doctor-banner">
        <span className="doctor-banner-icon">⚕</span>
        <span className="doctor-banner-text">
          <strong>Educational purposes only.</strong> Always consult a licensed healthcare provider before changing or stopping any medication.
        </span>
      </div>
    </header>
  );
}
