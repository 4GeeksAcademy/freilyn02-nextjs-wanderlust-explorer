"use client";

import { createContext, useContext, useMemo, useState } from "react";

type FavoritesContextValue = {
  favorites: string[];
  favoritesCount: number;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (experienceId: string) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);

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
