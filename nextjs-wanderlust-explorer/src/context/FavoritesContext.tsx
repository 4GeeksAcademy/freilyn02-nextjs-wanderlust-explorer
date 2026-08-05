"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";

type FavoritesContextValue = {
  favorites: string[];
  favoritesCount: number;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (experienceId: string) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

const STORAGE_KEY = "wanderlust:favorites";

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  // Tracks whether we've already loaded from localStorage, so we don't
  // overwrite saved favorites with the initial empty array on first render.
  const hasLoadedFromStorage = useRef(false);

  // Load favorites from localStorage once, after mount (avoids SSR/hydration issues).
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          // Intentional: window/localStorage is only available after mount
          // (Next.js renders on the server first), so this one-time sync
          // from an external source has to happen inside an effect.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setFavorites(parsed);
        }
      }
    } catch (error) {
      console.error("Failed to read favorites from localStorage:", error);
    } finally {
      hasLoadedFromStorage.current = true;
    }
  }, []);

  // Persist favorites to localStorage whenever they change (after the initial load).
  useEffect(() => {
    if (!hasLoadedFromStorage.current) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error("Failed to save favorites to localStorage:", error);
    }
  }, [favorites]);

  const toggleFavorite = (experienceId: string) => {
    setFavorites((prev) =>
      prev.includes(experienceId)
        ? prev.filter((favoriteId) => favoriteId !== experienceId)
        : [...prev, experienceId],
    );
  };

  const value = useMemo<FavoritesContextValue>(
    () => ({
      favorites,
      favoritesCount: favorites.length,
      isFavorite: (id: string) => favorites.includes(id),
      toggleFavorite,
    }),
    [favorites],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }

  return context;
}