# 🌿 Pharmacopia

**Evidence-Based Natural Alternatives to Common Drugs**

A React reference application covering the top 150 most prescribed drugs in the United States, with curated, research-backed supplement alternatives for each — organized by condition, drug class, and evidence level.

---

## Overview

Pharmacopia bridges the gap between conventional pharmaceutical treatment and evidence-based natural medicine. Every drug entry includes the mechanism of action, known side effects, FDA pregnancy category, notable drug interactions, and 3–6 supplement alternatives with dosing, clinical rationale, evidence strength, and PubMed links.

---

## Features

### Drug Reference
- **150 drugs** spanning 24 condition categories
- Brand name, generic name, drug class, and mechanism of action for every entry
- **FDA pregnancy categories** (A / B / C / D / X) displayed on every card
- **Drug side effects** — expandable list of top known adverse effects
- **Notable interactions** — key drug/food interactions shown as chips
- Click-to-expand cards with full detail view

### Supplement Alternatives
- **499+ supplement options** across all 150 drugs
- Each supplement includes:
  - Recommended dose
  - Clinical rationale (why it works, what studies show)
  - **Evidence badge**: RCT · Meta-Analysis · Observational · Traditional
  - **Pregnancy safety rating**: Safe · Caution · Avoid · Unknown
  - 🌱 **Food flag** for food-derived supplements
  - **📄 Studies** link → live PubMed search for supporting research
  - Expandable side effects list
  - Known interaction warnings with other drugs

### Four Tabs

| Tab | What it does |
|---|---|
| **💊 Drug List** | Browse, search, and filter all 150 drugs |
| **🩺 Browse by Condition** | Visual grid of 50+ conditions grouped by body system — click any to filter instantly |
| **🌿 Supplement Index** | Reverse lookup: pick a supplement and see every drug it can replace, with context |
| **⚠ Interaction Checker** | Add the drugs you take, get a flagged report of supplement conflicts (avoid / caution / clear) |

### Search & Navigation
- Full-text search across drug names, generics, conditions, drug classes, and supplement names/descriptions
- Category sidebar with drug counts per category
- Sort by: Default · Brand A–Z · Category · Most Alternatives
- Ailment Picker with 14 body-system groups and 50+ condition shortcuts

### Personalization
- **♥ Favorites** — save drugs to a personal list, persisted via `localStorage`
- **Saved drugs sidebar** shortcut appears when favorites exist
- **⇄ Compare** — select any 2 drugs for a side-by-side comparison modal
  - Compares: ailment, drug class, mechanism, side effects, interactions, and all supplement alternatives
  - **Print** button exports the comparison as a clean PDF

### Safety & Trust
- Prominent "Educational purposes only" banner in the header
- Inline doctor CTA on every expanded drug card
- Interaction warnings written in plain language per supplement
- FDA pregnancy data sourced from standard drug labeling
- All supplement evidence levels graded against published literature

### Design
- Dark botanical apothecary theme (default) with full **light mode** toggle
- Fonts: Playfair Display (headings) · DM Sans (body) · DM Mono (labels/badges)
- Animated card expand, modal entrance, and tab transitions
- CSS grain texture overlay for depth
- Fully responsive — mobile bottom sheet sidebar, scrollable tab bar

### Print / Export
- Browser print (`Ctrl/Cmd + P`) produces a clean black-and-white layout
- Navigation, sidebars, and action buttons are hidden in print view
- Drug cards break cleanly across pages
- Compare modal has a dedicated Print button

---

## Drug Categories

| Category | Category | Category |
|---|---|---|
| Cardiovascular | Diabetes | Acid & GI |
| Mental Health | Pain & Inflammation | Sleep |
| Allergies | Thyroid | Pulmonary |
| ADHD | Bone & Joint | Hormones |
| Neurology | Prostate | Restless Legs |
| Migraine | Antibiotics | Sexual Health |
| Skin | Weight | Eyes |
| Nausea | Immune | |

---

## Evidence Rating System

| Badge | Label | Meaning |
|---|---|---|
| 🟢 **RCT** | Randomized Controlled Trial | Highest quality — direct human experimental evidence |
| 🔵 **Meta** | Meta-Analysis / Systematic Review | Pooled evidence from multiple trials |
| 🟡 **Obs** | Observational / Cohort Study | Real-world data; correlation not always causation |
| ⚪ **Trad** | Traditional Use | Historical or anecdotal use; limited modern trials |

---

## Data Sources

Supplement evidence ratings are based on published literature including:
- PubMed / MEDLINE indexed randomized controlled trials
- Cochrane Database of Systematic Reviews
- European Medicines Agency (EMA) herbal monographs
- WHO Essential Medicines and traditional medicine reports
- FDA dietary supplement guidance documents

**This application does not constitute medical advice.** Always consult a licensed healthcare provider before starting, stopping, or replacing any medication.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite |
| State | React Context API + `useState` |
| Persistence | `localStorage` (favorites, theme) |
| Styling | CSS custom properties (no CSS-in-JS) |
| Fonts | Google Fonts (Playfair Display, DM Sans, DM Mono) |
| Icons | Unicode emoji (no icon library) |
| External links | PubMed NCBI (supplement research) |
| Build | Vite + Rolldown |

No external UI libraries, no router, no backend.

---

## Getting Started

```bash
cd pharma-alt
npm install
npm run dev
```

App runs at `http://localhost:5173` (or next available port).

```bash
npm run build    # production build → dist/
npm run preview  # preview production build locally
```

---

## Project Structure

```
src/
├── context/
│   └── AppContext.jsx          # Global state: theme, favorites, compare, tabs, search
├── components/
│   ├── DrugCard.jsx            # Expandable drug card with all metadata
│   ├── SupplementCard.jsx      # Supplement tile with evidence badge, links, warnings
│   ├── CompareModal.jsx        # Side-by-side drug comparison modal
│   ├── Header.jsx              # Logo, stats, theme toggle, favorites, compare button
│   ├── Sidebar.jsx             # Category nav (desktop sticky / mobile bottom sheet)
│   ├── tabs/
│   │   ├── DrugListTab.jsx         # Main drug list with search/filter
│   │   ├── AilmentPickerTab.jsx    # Condition grid browser
│   │   ├── SupplementIndexTab.jsx  # Reverse supplement lookup
│   │   └── InteractionCheckerTab.jsx # Multi-drug interaction report
│   └── ui/
│       ├── Badge.jsx           # Reusable colored badge
│       └── Modal.jsx           # Generic modal shell with backdrop and ESC handling
├── data/
│   ├── drugs.js                # 110 base drug entries
│   ├── drugsMeta.js            # Safety metadata per drug (FDA category, side effects, interactions)
│   ├── supplementMeta.js       # Evidence, pregnancy safety, PubMed query, interactions per supplement
│   ├── ailmentIcons.js         # Ailment → emoji mapping + condition group structure
│   └── index.js                # Merges all data sources; adds 40 additional drugs → 150 total
├── hooks/
│   └── useLocalStorage.js      # Generic localStorage hook with JSON serialization
├── App.jsx                     # Root shell: tab routing, search controls, layout
├── App.css                     # All styles: tokens, dark/light mode, components, print
└── index.css                   # Minimal body/root reset
```

---

## Medical Disclaimer

This tool is for **educational and informational purposes only**. It does not constitute medical advice, diagnosis, or treatment. Natural supplements can interact with prescription medications, may not be appropriate for all individuals, and are not FDA-approved to treat, cure, or prevent any disease.

**Never stop or replace a prescribed medication without first consulting a qualified healthcare provider.**
