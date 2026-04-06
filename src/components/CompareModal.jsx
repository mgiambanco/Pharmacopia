import { useApp } from "../context/AppContext";
import { Modal } from "./ui/Modal";
import { Badge } from "./ui/Badge";
import { SupplementCard } from "./SupplementCard";
import { allDrugs, FDA_PREGNANCY } from "../data/index";

export function CompareModal() {
  const { compareOpen, setCompareOpen, compareList, clearCompare } = useApp();

  const drugs = compareList
    .map((id) => allDrugs.find((d) => d.id === id))
    .filter(Boolean);

  const handlePrint = () => {
    document.body.setAttribute("data-print", "compare");
    window.print();
    setTimeout(() => document.body.removeAttribute("data-print"), 1000);
  };

  if (!compareOpen || drugs.length < 2) return null;

  const [a, b] = drugs;

  return (
    <Modal open={compareOpen} onClose={() => setCompareOpen(false)} className="compare-modal">
      <div className="compare-header">
        <h2>Drug Comparison</h2>
        <div className="compare-header-actions">
          <button className="print-btn" onClick={handlePrint}>🖨 Print</button>
          <button className="clear-compare-btn" onClick={clearCompare}>Clear Both</button>
        </div>
      </div>

      <div className="compare-grid">
        {[a, b].map((drug) => {
          const fdaInfo = FDA_PREGNANCY[drug.pregnancyFDA] || FDA_PREGNANCY.N;
          return (
            <div key={drug.id} className="compare-col">
              <div className="compare-drug-header">
                <span className="category-badge">{drug.category}</span>
                <h3 className="drug-brand">{drug.brand}</h3>
                <p className="drug-generic">{drug.generic}</p>
                <Badge label={fdaInfo.label} colorClass={fdaInfo.color} title={fdaInfo.title} small />
              </div>

              <div className="compare-section">
                <div className="compare-label">Treats</div>
                <p>{drug.ailment}</p>
              </div>

              <div className="compare-section">
                <div className="compare-label">Drug Class</div>
                <p>{drug.drugClass}</p>
              </div>

              <div className="compare-section">
                <div className="compare-label">How it Works</div>
                <p className="compare-mech">{drug.howItWorks}</p>
              </div>

              {drug.sideEffects?.length > 0 && (
                <div className="compare-section">
                  <div className="compare-label">Side Effects</div>
                  <ul className="compare-list">
                    {drug.sideEffects.map((se, i) => <li key={i}>{se}</li>)}
                  </ul>
                </div>
              )}

              {drug.interactions?.length > 0 && (
                <div className="compare-section">
                  <div className="compare-label">Interactions</div>
                  <ul className="compare-list">
                    {drug.interactions.map((int, i) => <li key={i}>⚡ {int}</li>)}
                  </ul>
                </div>
              )}

              <div className="compare-section">
                <div className="compare-label">
                  Natural Alternatives ({drug.supplements.length})
                </div>
                <div className="compare-supps">
                  {drug.supplements.map((supp, i) => (
                    <SupplementCard key={i} supp={supp} />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}
