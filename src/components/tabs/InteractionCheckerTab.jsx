import { useState, useMemo } from "react";
import { allDrugs } from "../../data/index";

export function InteractionCheckerTab() {
  const [drugSearch, setDrugSearch] = useState("");
  const [selected, setSelected] = useState([]); // drug IDs
  const [showResults, setShowResults] = useState(false);

  const searchResults = useMemo(() => {
    if (!drugSearch.trim()) return [];
    const q = drugSearch.toLowerCase();
    return allDrugs
      .filter(
        (d) =>
          d.brand.toLowerCase().includes(q) ||
          d.generic.toLowerCase().includes(q) ||
          d.ailment.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [drugSearch]);

  const selectedDrugs = useMemo(
    () => selected.map((id) => allDrugs.find((d) => d.id === id)).filter(Boolean),
    [selected]
  );

  const toggleDrug = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setShowResults(false);
  };

  // Build interaction report
  const report = useMemo(() => {
    if (selectedDrugs.length === 0) return null;

    // Collect all supplement names from all selected drugs
    const suppMap = new Map();
    for (const drug of selectedDrugs) {
      for (const supp of drug.supplements) {
        const key = supp.name.toLowerCase().trim();
        if (!suppMap.has(key)) {
          suppMap.set(key, { name: supp.name, meta: supp.meta, drugs: [] });
        }
        suppMap.get(key).drugs.push(drug.brand);
      }
    }

    const safe = [];
    const caution = [];
    const avoid = [];

    for (const [, data] of suppMap.entries()) {
      const m = data.meta;
      const warnings = m?.interactionWarnings || [];
      const pregnancySafe = m?.pregnancySafe;

      // Check if any selected drug's drug class / category conflicts
      const criticalWarnings = warnings.filter((w) =>
        w.toLowerCase().includes("critical") ||
        w.toLowerCase().includes("fatal") ||
        w.toLowerCase().includes("severe") ||
        w.toLowerCase().includes("serotonin syndrome") ||
        w.toLowerCase().includes("hypertensive crisis")
      );

      const hasConflict = selectedDrugs.some((drug) =>
        warnings.some((w) => {
          const wl = w.toLowerCase();
          return (
            wl.includes(drug.drugClass.toLowerCase().split(" ")[0]) ||
            wl.includes("anticoagulant") && drug.drugClass.toLowerCase().includes("anticoag") ||
            wl.includes("ssri") && drug.drugClass.toLowerCase().includes("ssri") ||
            wl.includes("maoi") && drug.drugClass.toLowerCase().includes("maoi") ||
            wl.includes("statin") && drug.drugClass.toLowerCase().includes("statin") ||
            wl.includes("blood pressure") && drug.category === "Cardiovascular" ||
            wl.includes("blood glucose") && drug.category === "Diabetes" ||
            wl.includes("warfarin") && (drug.brand.toLowerCase().includes("warfarin") || drug.generic.toLowerCase().includes("warfarin")) ||
            wl.includes("insulin") && drug.generic.toLowerCase().includes("insulin")
          );
        })
      );

      const item = {
        name: data.name,
        meta: m,
        drugs: data.drugs,
        warnings,
        pregnancySafe,
      };

      if (criticalWarnings.length > 0 || (hasConflict && warnings.length > 0)) {
        avoid.push({ ...item, flaggedWarnings: criticalWarnings.length > 0 ? criticalWarnings : warnings.slice(0, 2) });
      } else if (warnings.length > 0) {
        caution.push({ ...item, flaggedWarnings: warnings });
      } else {
        safe.push(item);
      }
    }

    return { safe, caution, avoid, total: suppMap.size };
  }, [selectedDrugs]);

  return (
    <div className="interaction-checker">
      <div className="ic-intro">
        <h3>Supplement Interaction Checker</h3>
        <p>
          Select the drugs you are currently taking, then see which supplement alternatives
          have known interactions with your medications.
        </p>
      </div>

      {/* Drug picker */}
      <div className="ic-picker">
        <div className="search-wrap">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            placeholder="Search and add a drug you take…"
            value={drugSearch}
            onChange={(e) => { setDrugSearch(e.target.value); setShowResults(true); }}
            onFocus={() => setShowResults(true)}
            className="search-input"
          />
        </div>

        {showResults && searchResults.length > 0 && (
          <div className="ic-dropdown">
            {searchResults.map((drug) => (
              <button
                key={drug.id}
                className={`ic-drug-option ${selected.includes(drug.id) ? "selected" : ""}`}
                onClick={() => { toggleDrug(drug.id); setDrugSearch(""); setShowResults(false); }}
              >
                <span>
                  <strong>{drug.brand}</strong> <span className="ic-generic">({drug.generic})</span>
                </span>
                <span className="ic-ailment-sm">{drug.ailment}</span>
                {selected.includes(drug.id) && <span className="ic-check">✓</span>}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Selected drugs */}
      {selectedDrugs.length > 0 && (
        <div className="ic-selected">
          <span className="ic-selected-label">Your drug list:</span>
          <div className="ic-drug-chips">
            {selectedDrugs.map((drug) => (
              <button
                key={drug.id}
                className="ic-drug-chip"
                onClick={() => toggleDrug(drug.id)}
                title="Click to remove"
              >
                {drug.brand} ✕
              </button>
            ))}
          </div>
          <button
            className="ic-analyze-btn"
            onClick={() => {}}
          >
            {report ? `Analyzed ${report.total} supplements` : "Analysis updates automatically"}
          </button>
        </div>
      )}

      {/* Report */}
      {report && (
        <div className="ic-report">
          <div className="ic-report-header">
            <h4>Interaction Report</h4>
            <div className="ic-summary-pills">
              <span className="ic-pill avoid">{report.avoid.length} flag{report.avoid.length !== 1 ? "s" : ""}</span>
              <span className="ic-pill caution">{report.caution.length} caution{report.caution.length !== 1 ? "s" : ""}</span>
              <span className="ic-pill safe">{report.safe.length} clear</span>
            </div>
          </div>

          {report.avoid.length > 0 && (
            <div className="ic-section avoid">
              <h5>🔴 Use with Caution / Flagged</h5>
              {report.avoid.map((item, i) => (
                <div key={i} className="ic-item avoid">
                  <div className="ic-item-name">{item.name}</div>
                  <div className="ic-item-drugs">Alternative for: {item.drugs.join(", ")}</div>
                  {item.flaggedWarnings.map((w, j) => (
                    <div key={j} className="ic-warning">⚠ {w}</div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {report.caution.length > 0 && (
            <div className="ic-section caution">
              <h5>🟡 Review Carefully</h5>
              {report.caution.map((item, i) => (
                <div key={i} className="ic-item caution">
                  <div className="ic-item-name">{item.name}</div>
                  <div className="ic-item-drugs">Alternative for: {item.drugs.join(", ")}</div>
                  {item.flaggedWarnings.slice(0, 2).map((w, j) => (
                    <div key={j} className="ic-warning">{w}</div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {report.safe.length > 0 && (
            <div className="ic-section safe">
              <h5>🟢 No Known Interactions ({report.safe.length})</h5>
              <div className="ic-safe-grid">
                {report.safe.map((item, i) => (
                  <span key={i} className="ic-safe-chip">{item.name}</span>
                ))}
              </div>
            </div>
          )}

          <div className="ic-disclaimer">
            ⚕ This checker is informational only. Interaction data is incomplete. Always consult your pharmacist or physician before taking any supplement alongside a prescription medication.
          </div>
        </div>
      )}

      {selectedDrugs.length === 0 && (
        <div className="ic-empty">
          <div className="empty-icon">💊</div>
          <p>Add the drugs you currently take to check for potential supplement interactions</p>
        </div>
      )}
    </div>
  );
}
