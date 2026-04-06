import { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { CompareModal } from "./components/CompareModal";
import { DrugListTab } from "./components/tabs/DrugListTab";
import { SupplementIndexTab } from "./components/tabs/SupplementIndexTab";
import { AilmentPickerTab } from "./components/tabs/AilmentPickerTab";
import { InteractionCheckerTab } from "./components/tabs/InteractionCheckerTab";
import "./App.css";

const TABS = [
  { id: "drugs",        label: "💊 Drug List" },
  { id: "ailments",    label: "🩺 Browse by Condition" },
  { id: "supplements", label: "🌿 Supplement Index" },
  { id: "interactions",label: "⚠ Interaction Checker" },
];

function AppShell() {
  const { activeTab, setActiveTab, search, setSearch, sortBy, setSortBy, category, setCategory } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app">
      <Header />

      {/* ── TAB NAV ── */}
      <nav className="tab-nav">
        <div className="tab-nav-inner">
          <div className="tab-list">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "drugs" && (
            <div className="tab-controls">
              <button
                className="mobile-cat-btn"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                ☰ {category !== "All" && category !== "__favorites__" ? category : "Categories"}
              </button>
              <div className="search-wrap">
                <span className="search-icon">⌕</span>
                <input
                  type="text"
                  placeholder="Search drugs, conditions, supplements…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="search-input"
                />
                {search && (
                  <button className="clear-btn" onClick={() => setSearch("")}>✕</button>
                )}
              </div>
              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Default Order</option>
                <option value="brand">Brand A–Z</option>
                <option value="category">By Category</option>
                <option value="supplements">Most Alternatives</option>
              </select>
            </div>
          )}
        </div>
      </nav>

      {/* ── MAIN ── */}
      <div className="main-layout">
        {activeTab === "drugs" && (
          <Sidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        )}

        <main className={`main-content ${activeTab !== "drugs" ? "full-width" : ""}`}>
          {activeTab === "drugs" && <DrugListTab />}
          {activeTab === "ailments" && <AilmentPickerTab />}
          {activeTab === "supplements" && <SupplementIndexTab />}
          {activeTab === "interactions" && <InteractionCheckerTab />}
        </main>
      </div>

      {/* ── COMPARE MODAL ── */}
      <CompareModal />

      {/* ── FOOTER ── */}
      <footer className="footer">
        <p>
          <strong>Medical Disclaimer:</strong> This tool is for educational purposes only. Natural
          supplements can interact with medications and may not be appropriate for all individuals.
          Never stop a prescribed medication without consulting a qualified healthcare provider.
          Evidence ratings are based on published research but do not constitute medical advice.
        </p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
