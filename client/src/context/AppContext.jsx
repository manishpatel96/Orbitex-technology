import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import api from "../lib/api";

export const THEME_PRESETS = [
  { id: "corporate-navy", label: "Corporate Navy", mode: "light", dot: "from-blue-700 to-orange-500" },
  { id: "navy-command", label: "Navy Command", mode: "dark", dot: "from-sky-400 to-orange-500" },
  { id: "pearl-teal", label: "Pearl Sapphire", mode: "light", dot: "from-teal-600 to-blue-700" },
  { id: "carbon-emerald", label: "Carbon Emerald", mode: "dark", dot: "from-emerald-400 to-cyan-500" },
  { id: "obsidian-gold", label: "Obsidian Gold", mode: "dark", dot: "from-amber-400 to-orange-500" }
];

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const { i18n } = useTranslation();

  const [themePreset, setThemePresetState] = useState(() => {
    return localStorage.getItem("orbitex_theme_v4") || "corporate-navy";
  });

  const activePresetObj =
    THEME_PRESETS.find((t) => t.id === themePreset) || THEME_PRESETS[0];
  const theme = activePresetObj.mode; // "light" | "dark"

  const [lang, setLang] = useState(() => {
    return localStorage.getItem("orbitex_lang") || "en";
  });

  const [bootstrap, setBootstrap] = useState({
    settings: {},
    sections: [],
    services: [],
    products: [],
    projects: [],
    pricingPlans: [],
    testimonials: []
  });
  const [loadingBootstrap, setLoadingBootstrap] = useState(true);

  const [demoModal, setDemoModal] = useState({
    open: false,
    product: null
  });
  const [cmdOpen, setCmdOpen] = useState(false);

  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", activePresetObj.id);
    if (activePresetObj.mode === "light") {
      root.classList.remove("dark");
      root.classList.add("light");
    } else {
      root.classList.remove("light");
      root.classList.add("dark");
    }
    localStorage.setItem("orbitex_theme_v4", activePresetObj.id);
  }, [activePresetObj]);

  const setThemePreset = useCallback((id) => {
    if (THEME_PRESETS.some((p) => p.id === id)) {
      setThemePresetState(id);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemePresetState((prev) =>
      prev === "corporate-navy" ? "navy-command" : "corporate-navy"
    );
  }, []);

  const changeLang = useCallback(
    (nextLang) => {
      setLang(nextLang);
      i18n.changeLanguage(nextLang);
      localStorage.setItem("orbitex_lang", nextLang);
    },
    [i18n]
  );

  const refreshBootstrap = useCallback(async () => {
    try {
      const { data } = await api.get("/api/public/bootstrap", {
        params: { _ts: Date.now() }
      });
      if (data.success) {
        setBootstrap(data.data);
      }
    } catch (err) {
      console.error("Bootstrap load failed:", err);
    } finally {
      setLoadingBootstrap(false);
    }
  }, []);

  const checkAuth = useCallback(async () => {
    try {
      const { data } = await api.get("/api/auth/me");
      if (data.success) {
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setAuthChecked(true);
    }
  }, []);

  useEffect(() => {
    refreshBootstrap();
    checkAuth();
  }, [refreshBootstrap, checkAuth]);

  useEffect(() => {
    function handleVisibilityChange() {
      if (document.visibilityState === "visible") refreshBootstrap();
    }

    window.addEventListener("focus", refreshBootstrap);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("focus", refreshBootstrap);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [refreshBootstrap]);

  const openDemoModal = useCallback((product = null) => {
    setDemoModal({ open: true, product });
  }, []);

  const closeDemoModal = useCallback(() => {
    setDemoModal({ open: false, product: null });
  }, []);

  const openCommandPalette = useCallback(() => setCmdOpen(true), []);
  const closeCommandPalette = useCallback(() => setCmdOpen(false), []);

  useEffect(() => {
    function handleShortcut(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.post("/api/auth/logout");
    } finally {
      setUser(null);
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        theme,
        themePreset,
        setThemePreset,
        toggleTheme,
        lang,
        changeLang,
        bootstrap,
        loadingBootstrap,
        refreshBootstrap,
        demoModal,
        openDemoModal,
        closeDemoModal,
        cmdOpen,
        openCommandPalette,
        closeCommandPalette,
        user,
        setUser,
        authChecked,
        checkAuth,
        logout
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
