import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [theme, setThemeRaw] = useLocalStorage("pharma-theme", "dark");
  const [favorites, setFavorites] = useLocalStorage("pharma-favorites", []);
  const [compareList, setCompareList] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("drugs");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  // Apply theme to <html> element
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const setTheme = useCallback((t) => {
    setThemeRaw(t);
    document.documentElement.setAttribute("data-theme", t);
  }, [setThemeRaw]);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const toggleFavorite = useCallback((id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  }, [setFavorites]);

  const isFavorite = useCallback((id) => favorites.includes(id), [favorites]);

  const toggleCompare = useCallback((id) => {
    setCompareList((prev) => {
      if (prev.includes(id)) {
        const next = prev.filter((c) => c !== id);
        if (next.length < 2) setCompareOpen(false);
        return next;
      }
      if (prev.length >= 2) return prev; // max 2
      const next = [...prev, id];
      if (next.length === 2) setCompareOpen(true);
      return next;
    });
  }, []);

  const clearCompare = useCallback(() => {
    setCompareList([]);
    setCompareOpen(false);
  }, []);

  const isInCompare = useCallback((id) => compareList.includes(id), [compareList]);

  const navigateToDrugTab = useCallback((searchTerm) => {
    setSearch(searchTerm);
    setActiveTab("drugs");
  }, []);

  return (
    <AppContext.Provider
      value={{
        theme, toggleTheme,
        favorites, toggleFavorite, isFavorite,
        compareList, toggleCompare, clearCompare, isInCompare,
        compareOpen, setCompareOpen,
        activeTab, setActiveTab,
        search, setSearch,
        category, setCategory,
        sortBy, setSortBy,
        navigateToDrugTab,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
