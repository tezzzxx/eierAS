import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getApartment } from "../api/apartments";
import { no, formatKr } from "../i18n/no";
import type { Apartment } from "../types";

export default function ApartmentDetail() {
  const { id } = useParams();
  const [apartment, setApartment] = useState<Apartment>();

  useEffect(() => {
    getApartment(Number(id)).then(setApartment);
  }, [id]);

  if (!apartment) return <p>Laster …</p>;

  const a = apartment;

  return (
    <main>
      <Link to="/boliger">{no.apartment.back}</Link>

      <h1>
        {no.apartment.unit} {a.unitNumber}
      </h1>

      <p>
        {a.rooms} {no.apartment.rooms} · {a.areaSqm} m² · {a.floor}.{" "}
        {no.apartment.floor}
      </p>

      <p>
        {no.apartment.price}: {formatKr(a.price)}
      </p>
      <p>
        {no.apartment.marketPrice}: {formatKr(a.marketPrice)}
      </p>
      <p>
        {no.apartment.savings} {formatKr(a.savings)}
      </p>
      <p>
        {formatKr(a.monthlyCost)} {no.apartment.monthly}
      </p>

      <p>
        {no.sun[a.sun]} · {a.view}
      </p>
    </main>
  );
}
