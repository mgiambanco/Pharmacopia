import { useMemo, useState } from "react";
import { allDrugs } from "../../data/index";
import { Badge } from "../ui/Badge";
import { EVIDENCE_LABELS } from "../../data/supplementMeta";
import { useApp } from "../../context/AppContext";

export function SupplementIndexTab() {
  const { navigateToDrugTab } = useApp();
  const [selected, setSelected] = useState(null);
  const [suppSearch, setSuppSearch] = useState("");

  // Build reverse index: supplement name → { drugs[], meta }
  const index = useMemo(() => {
    const map = new Map();
    for (const drug of allDrugs) {
      for (const supp of drug.supplements) {
        const key = supp.name.toLowerCase().trim();
        const displayName = supp.name;
        if (!map.has(key)) {
          map.set(key, { displayName, meta: supp.meta, drugs: [] });
        }
        map.get(key).drugs.push(drug);
      }
    }
    // Sort alphabetically
    return [...map.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, val]) => ({ key, ...val }));
  }, []);

  const filtered = useMemo(() => {
    if (!suppSearch.trim()) return index;
    const q = suppSearch.toLowerCase();
    return index.filter((s) => s.key.includes(q) || s.displayName.toLowerCase().includes(q));
  }, [index, suppSearch]);

  const selectedData = selected ? index.find((s) => s.key === selected) : null;

  return (
    <div className="supp-index-layout">
      <div className="supp-index-list">
        <div className="supp-index-header">
          <h3>Supplement Index</h3>
          <p className="supp-index-sub">{index.length} unique supplements across {allDrugs.length} drugs</p>
          <input
            type="text"
            placeholder="Filter supplements…"
            value={suppSearch}
            onChange={(e) => setSuppSearch(e.target.value)}
            className="search-input supp-index-search"
          />
        </div>

        <div className="supp-list-items">
          {filtered.map((supp) => {
            const ev = supp.meta?.evidence;
            const evInfo = ev ? EVIDENCE_LABELS[ev] : null;
            return (
              <button
                key={supp.key}
                className={`supp-list-btn ${selected === supp.key ? "active" : ""}`}
                onClick={() => setSelected(supp.key)}
              >
                <span className="supp-list-name">
                  {supp.meta?.isFood && <span className="food-flag-sm">🌱</span>}
                  {supp.displayName}
                </span>
                <span className="supp-list-right">
                  {evInfo && <Badge label={evInfo.label} colorClass={evInfo.color} small />}
                  <span className="supp-drug-count">{supp.drugs.length}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="supp-index-detail">
        {!selectedData ? (
          <div className="supp-detail-empty">
            <div className="empty-icon">🌿</div>
            <p>Select a supplement from the list to see which drugs it can replace</p>
          </div>
        ) : (
          <div>
            <div className="supp-detail-header">
              <div>
                <h3 className="supp-detail-name">{selectedData.displayName}</h3>
                <div className="supp-detail-badges">
                  {selectedData.meta?.isFood && (
                    <span className="food-pill">🌱 Food / Food-Derived</span>
                  )}
                  {selectedData.meta?.evidence && (() => {
                    const ev = EVIDENCE_LABELS[selectedData.meta.evidence];
                    return <Badge label={ev.label} colorClass={ev.color} title={ev.title} />;
                  })()}
                </div>
              </div>
              <span className="supp-replaces-count">
                Appears in {selectedData.drugs.length} drug alternative{selectedData.drugs.length !== 1 ? "s" : ""}
              </span>
            </div>

            {selectedData.meta?.sideEffects?.length > 0 && (
              <div className="supp-detail-section">
                <h4>Side Effects</h4>
                <ul className="supp-detail-list">
                  {selectedData.meta.sideEffects.map((se, i) => <li key={i}>{se}</li>)}
                </ul>
              </div>
            )}

            {selectedData.meta?.interactionWarnings?.length > 0 && (
              <div className="supp-detail-section">
                <h4>⚠ Known Drug Interactions</h4>
                <ul className="supp-detail-list warn-list">
                  {selectedData.meta.interactionWarnings.map((w, i) => <li key={i}>{w}</li>)}
                </ul>
              </div>
            )}

            {selectedData.meta?.pubmedQuery && (
              <a
                href={`https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(selectedData.meta.pubmedQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="pubmed-btn"
              >
                📄 View Research on PubMed →
              </a>
            )}

            <div className="supp-detail-section">
              <h4>Replaces alternatives for these drugs:</h4>
              <div className="supp-drug-cards">
                {selectedData.drugs.map((drug) => {
                  const suppMatch = drug.supplements.find(
                    (s) => s.name.toLowerCase().trim() === selectedData.key
                  );
                  return (
                    <div key={drug.id} className="supp-drug-card">
                      <div className="supp-drug-top">
                        <div>
                          <span className="category-badge sm">{drug.category}</span>
                          <strong className="supp-drug-brand">{drug.brand}</strong>
                          <span className="supp-drug-generic"> / {drug.generic}</span>
                        </div>
                        <button
                          className="goto-drug-btn"
                          onClick={() => navigateToDrugTab(drug.brand)}
                          title="Go to this drug"
                        >
                          View →
                        </button>
                      </div>
                      <p className="supp-drug-ailment">{drug.ailment}</p>
                      {suppMatch && (
                        <p className="supp-drug-why">
                          <em>{suppMatch.dose}</em> — {suppMatch.why}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
