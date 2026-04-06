import { useState } from "react";
import { useApp } from "../context/AppContext";
import { Badge } from "./ui/Badge";
import { SupplementCard } from "./SupplementCard";
import { FDA_PREGNANCY } from "../data/index";

export function DrugCard({ drug }) {
  const { toggleFavorite, isFavorite, toggleCompare, isInCompare, compareList } = useApp();
  const [open, setOpen] = useState(false);
  const [showDrugSE, setShowDrugSE] = useState(false);

  const fav = isFavorite(drug.id);
  const inCompare = isInCompare(drug.id);
  const compareMaxed = compareList.length >= 2 && !inCompare;
  const fdaInfo = FDA_PREGNANCY[drug.pregnancyFDA] || FDA_PREGNANCY.N;

  return (
    <article className={`drug-card ${open ? "open" : ""} ${inCompare ? "in-compare" : ""}`}>
      <div className="card-top" onClick={() => setOpen(!open)}>
        <div className="card-left">
          <span className="category-badge">{drug.category}</span>
          <h3 className="drug-brand">{drug.brand}</h3>
          <p className="drug-generic">{drug.generic}</p>
        </div>

        <div className="card-right">
          <span className="ailment-chip">{drug.ailment}</span>
          <div className="card-meta-badges">
            <span className="drug-class">{drug.drugClass}</span>
            <Badge
              label={fdaInfo.label}
              colorClass={fdaInfo.color}
              title={`Pregnancy: ${fdaInfo.title}`}
              small
            />
          </div>
        </div>

        <div className="card-actions" onClick={(e) => e.stopPropagation()}>
          <button
            className={`fav-btn ${fav ? "active" : ""}`}
            onClick={() => toggleFavorite(drug.id)}
            title={fav ? "Remove from favorites" : "Save to favorites"}
            aria-label="Favorite"
          >
            {fav ? "♥" : "♡"}
          </button>
          <button
            className={`compare-btn-sm ${inCompare ? "active" : ""} ${compareMaxed ? "disabled" : ""}`}
            onClick={() => !compareMaxed && toggleCompare(drug.id)}
            title={compareMaxed ? "Remove a drug to compare this one" : inCompare ? "Remove from compare" : "Add to compare (max 2)"}
            aria-label="Compare"
          >
            {inCompare ? "✓ Compare" : "⇄ Compare"}
          </button>
        </div>

        <div className="card-arrow">{open ? "↑" : "↓"}</div>
      </div>

      {open && (
        <div className="card-body">
          <div className="mechanism">
            <span className="mech-label">How it works</span>
            <p className="mech-text">{drug.howItWorks}</p>
          </div>

          {(drug.sideEffects?.length > 0 || drug.interactions?.length > 0) && (
            <div className="drug-safety-row">
              {drug.sideEffects?.length > 0 && (
                <div className="drug-se-block">
                  <button
                    className="side-effects-toggle"
                    onClick={() => setShowDrugSE(!showDrugSE)}
                  >
                    {showDrugSE ? "▲" : "▼"} Drug side effects ({drug.sideEffects.length})
                  </button>
                  {showDrugSE && (
                    <ul className="side-effects-list">
                      {drug.sideEffects.map((se, i) => <li key={i}>{se}</li>)}
                    </ul>
                  )}
                </div>
              )}
              {drug.interactions?.length > 0 && (
                <div className="drug-int-block">
                  <span className="mech-label">Notable Drug/Food Interactions</span>
                  <div className="drug-interactions-list">
                    {drug.interactions.map((int, i) => (
                      <span key={i} className="int-chip">⚡ {int}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="supplements-section">
            <div className="supps-header">
              <span className="leaf-icon">🌿</span>
              <h4>Natural Alternatives</h4>
              <span className="supp-count">{drug.supplements.length} options</span>
            </div>
            <div className="legend-row">
              <span className="legend-item"><span className="badge evidence-rct badge-sm">RCT</span> Randomized Trial</span>
              <span className="legend-item"><span className="badge evidence-meta badge-sm">Meta</span> Meta-Analysis</span>
              <span className="legend-item"><span className="badge evidence-obs badge-sm">Obs</span> Observational</span>
              <span className="legend-item"><span className="badge evidence-trad badge-sm">Trad</span> Traditional</span>
              <span className="legend-item">🌱 Food source</span>
            </div>
            <div className="supplements-grid">
              {drug.supplements.map((supp, i) => (
                <SupplementCard key={i} supp={supp} />
              ))}
            </div>
          </div>

          <div className="card-footer-actions">
            <button
              className={`fav-btn-lg ${fav ? "active" : ""}`}
              onClick={() => toggleFavorite(drug.id)}
            >
              {fav ? "♥ Saved" : "♡ Save Drug"}
            </button>
            <button
              className={`compare-btn-lg ${inCompare ? "active" : ""} ${compareMaxed ? "disabled" : ""}`}
              onClick={() => !compareMaxed && toggleCompare(drug.id)}
            >
              {inCompare ? "✓ In Compare" : "⇄ Add to Compare"}
            </button>
          </div>

          <div className="doctor-inline-cta">
            <span className="doctor-icon">⚕</span>
            <p>
              <strong>Talk to your doctor before stopping or replacing any medication.</strong>{" "}
              Natural supplements can interact with drugs and may not be appropriate for everyone.
            </p>
          </div>
        </div>
      )}
    </article>
  );
}
