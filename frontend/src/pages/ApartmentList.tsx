import { useEffect, useState } from "react";
import { getApartments } from "../api/apartments";
import { no } from "../i18n/no";
import type { Apartment } from "../types";
import ApartmentCard from "../components/ApartmentCard";
import { useFavorites } from "../favorites/useFavorites";
import { MAX_FAVORITES } from "../favorites/context";

export default function ApartmentList() {
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const { favorites, isFavorite, toggleFavorite, message } = useFavorites();

  useEffect(() => {
    getApartments().then(setApartments);
  }, []);

  return (
    <main>
      <h1>{no.list.title}</h1>

      <p>
        Favoritter: {favorites.length} av {MAX_FAVORITES}
      </p>
      {message && <p role="alert">{message}</p>}

      <ul>
        {apartments.map((a) => (
          <li key={a.id}>
            <ApartmentCard
              apartment={a}
              isFavorite={isFavorite(a.id)}
              onToggleFavorite={() => toggleFavorite(a.id)}
            />
          </li>
        ))}
      </ul>
    </main>
  );
}
