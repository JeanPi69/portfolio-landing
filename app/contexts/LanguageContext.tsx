"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import type { Lang } from "../lib/translations";

// Single source of truth: the languages defined in translations.ts
type Language = Lang;

interface LanguageContextValue {
  lang: Language;
  setLang: (l: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
});

function isLanguage(value: unknown): value is Language {
  return value === "en" || value === "es";
}

// In-memory value wins so the switch still works when storage is unavailable.
let currentLang: Language | null = null;
const listeners = new Set<() => void>();

function readLang(): Language {
  if (currentLang) return currentLang;
  try {
    const stored = localStorage.getItem("lang");
    if (isLanguage(stored)) return stored;
  } catch {
    // Storage unavailable: fall back to the default.
  }
  return "en";
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

function writeLang(l: Language) {
  currentLang = l;
  try {
    localStorage.setItem("lang", l);
  } catch {
    // Storage unavailable: keep the in-memory value only.
  }
  listeners.forEach((listener) => listener());
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, () => "en" as Language);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang: writeLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
