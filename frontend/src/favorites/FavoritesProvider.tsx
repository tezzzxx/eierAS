import { useState, type ReactNode } from "react";
import { FavoritesContext, MAX_FAVORITES } from "./context";
import { no } from "../i18n/no";

export default function FavoritesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [message, setMessage] = useState("");
  const [submittedAt, setSubmittedAt] = useState<Date | null>(null);

  function isFavorite(id: number) {
    return favorites.includes(id);
  }

  function toggleFavorite(id: number) {
    if (submittedAt) {
      setMessage(no.submit.locked);
    } else if (isFavorite(id)) {
      setFavorites(favorites.filter((f) => f !== id));
      setMessage("");
    } else if (favorites.length >= MAX_FAVORITES) {
      setMessage(no.favorite.max);
    } else {
      setFavorites([...favorites, id]);
      setMessage("");
    }
  }

  function submit() {
    setSubmittedAt(new Date());
    setMessage("");
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, isFavorite, toggleFavorite, message, submittedAt, submit }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
