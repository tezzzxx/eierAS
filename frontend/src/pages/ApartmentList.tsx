import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getApartments } from "../api/apartments";
import { no, formatKr } from "../i18n/no";
import type { Apartment } from "../types";

export default function ApartmentList() {
  const [apartments, setApartments] = useState<Apartment[]>([]);

  useEffect(() => {
    getApartments().then(setApartments);
  }, []);

  return (
    <main>
      <h1>{no.list.title}</h1>
      <ul>
        {apartments.map((a) => (
          <li key={a.id}>
            <Link to={`/leilighet/${a.id}`}>
              <strong>
                {no.apartment.unit} {a.unitNumber}
              </strong>{" "}
              · {a.rooms} {no.apartment.rooms} · {a.floor}. {no.apartment.floor}
              <div>{formatKr(a.price)}</div>
              <div>
                {no.apartment.savings} {formatKr(a.savings)}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
