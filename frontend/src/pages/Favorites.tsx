import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getApartments } from "../api/apartments";
import type { Apartment } from "../types";
import ApartmentCard from "../components/ApartmentCard";
import SubmitReceipt from "../components/SubmitReceipt";
import { useFavorites } from "../favorites/useFavorites";
import { MAX_FAVORITES } from "../favorites/context";
import { no } from "../i18n/no";
import "./pages.css";

export default function Favorites() {
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const { favorites, isFavorite, toggleFavorite, submittedAt, submit } = useFavorites();

  useEffect(() => {
    getApartments().then(setApartments);
  }, []);

  const mine = apartments.filter((a) => favorites.includes(a.id));

  if (submittedAt) {
    const choices = favorites
      .map((id) => apartments.find((a) => a.id === id))
      .filter((a) => a !== undefined);

    return (
      <main>
        <h1>Mine favoritter</h1>
        <SubmitReceipt submittedAt={submittedAt} choices={choices} />
      </main>
    );
  }

  return (
    <main>
      <h1>Mine favoritter</h1>
      <p className="page-sub">
        {favorites.length} av {MAX_FAVORITES} favoritter valgt.
      </p>

      {mine.length === 0 ? (
        <p>
          Du har ingen favoritter ennå. <Link to="/boliger" className="text-link">Se alle boliger ›</Link>
        </p>
      ) : (
        <ul className="apartment-grid">
          {mine.map((a) => (
            <li key={a.id}>
              <ApartmentCard
                apartment={a}
                isFavorite={isFavorite(a.id)}
                onToggleFavorite={() => toggleFavorite(a.id)}
              />
            </li>
          ))}
        </ul>
      )}

      {favorites.length >= 2 && (
        <p>
          <Link to={`/sammenlign?a=${favorites[0]}&b=${favorites[1]}`} className="text-link">
            Sammenlign {favorites.length === 2 ? "dem" : "de to første"} ›
          </Link>
        </p>
      )}

      {favorites.length > 0 && (
        <div className="submit-box">
          <button type="button" className="submit-button" onClick={submit}>
            {no.submit.button}
          </button>
          <p>{no.submit.hint}</p>
        </div>
      )}
    </main>
  );
}
