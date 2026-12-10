import { createContext } from "react";

export interface FavoritesState {
  favorites: number[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (id: number) => void;
  message: string;
  submittedAt: Date | null;
  submit: () => void;
}

export const MAX_FAVORITES = 3;

export const FavoritesContext = createContext<FavoritesState | null>(null);
