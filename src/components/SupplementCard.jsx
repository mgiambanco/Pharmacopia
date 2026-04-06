import { useState } from "react";
import { Badge } from "./ui/Badge";
import { EVIDENCE_LABELS, PREGNANCY_LABELS } from "../data/supplementMeta";

export function SupplementCard({ supp }) {
  const [showSideEffects, setShowSideEffects] = useState(false);
  const m = supp.meta;

  const evidenceInfo = m?.evidence ? EVIDENCE_LABELS[m.evidence] : null;
  const pregnancyInfo = m?.pregnancySafe ? PREGNANCY_LABELS[m.pregnancySafe] : null;
  const pubmedUrl = m?.pubmedQuery
    ? `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(m.pubmedQuery)}`
    : null;

  return (
    <div className="supp-item">
      <div className="supp-top">
        <div className="supp-name-row">
          {m?.isFood && <span className="food-flag" title="This is a food or food-derived supplement">🌱</span>}
          <span className="supp-name">{supp.name}</span>
        </div>
        <div className="supp-badges">
          {evidenceInfo && (
            <Badge
              label={evidenceInfo.label}
              colorClass={evidenceInfo.color}
              title={evidenceInfo.title}
              small
            />
          )}
          {pregnancyInfo && (
            <Badge
              label={pregnancyInfo.label}
              colorClass={pregnancyInfo.color}
              title={pregnancyInfo.title}
              small
            />
          )}
        </div>
      </div>

      <div className="supp-dose-row">
        <span className="supp-dose-badge">{supp.dose}</span>
        {pubmedUrl && (
          <a
            href={pubmedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pubmed-link"
            title="Search PubMed for studies"
            onClick={(e) => e.stopPropagation()}
          >
            📄 Studies
          </a>
        )}
      </div>

      <p className="supp-evidence">{supp.why}</p>

      {m?.sideEffects?.length > 0 && (
        <div className="supp-side-effects">
          <button
            className="side-effects-toggle"
            onClick={(e) => { e.stopPropagation(); setShowSideEffects(!showSideEffects); }}
          >
            {showSideEffects ? "▲" : "▼"} Side effects
          </button>
          {showSideEffects && (
            <ul className="side-effects-list">
              {m.sideEffects.map((se, i) => <li key={i}>{se}</li>)}
            </ul>
          )}
        </div>
      )}

      {m?.interactionWarnings?.length > 0 && (
        <div className="supp-interactions">
          {m.interactionWarnings.map((w, i) => (
            <div key={i} className="interaction-warn">⚠ {w}</div>
          ))}
        </div>
      )}
    </div>
  );
}
