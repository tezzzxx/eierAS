import { Link } from "react-router-dom";
import type { Apartment } from "../types";
import { no, formatKr } from "../i18n/no";
import SavingsBadge from "./SavingsBadge";
import HeartButton from "./HeartButton";
import "./components.css";

interface Props {
  apartment: Apartment;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onCompare?: () => void;
}

export default function ApartmentCard({ apartment, isFavorite, onToggleFavorite, onCompare }: Props) {
  const a = apartment;

  return (
    <Link to={`/leilighet/${a.id}`} className="apartment-card">
      <div className="apartment-card__top">
        <strong>
          {no.apartment.unit} {a.unitNumber}
        </strong>
        <HeartButton isFavorite={isFavorite} onToggle={onToggleFavorite} />
      </div>

      <p className="apartment-card__meta">
        {a.rooms} {no.apartment.rooms} · {a.areaSqm} m² · {a.floor}. {no.apartment.floor} ·{" "}
        {no.sun[a.sun]}
      </p>

      <p className="apartment-card__price">{formatKr(a.price)}</p>

      <SavingsBadge amount={a.savings} />

      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onCompare?.();
        }}
      >
        ⚖ {no.list.compare}
      </button>
    </Link>
  );
}