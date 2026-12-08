import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getApartment } from "../api/apartments";
import { formatKr } from "../i18n/no";
import type { Apartment } from "../types";

export default function WhyCheaper() {
  const { id } = useParams();
  const [apartment, setApartment] = useState<Apartment>();

  useEffect(() => {
    getApartment(Number(id)).then(setApartment);
  }, [id]);

  const back = `/leilighet/${id}`;

  return (
    <main>
      <Link to={back}>‹ Tilbake</Link>

      <h1>Hvorfor er det billigere?</h1>
      <p>
        Hos EIER kjøper du boligen til innkjøpspris, ikke til markedspris. Det betyr at du betaler det
        boligen faktisk koster.
      </p>

      <section>
        <h2>Hva betaler du for?</h2>
        <p>
          <strong>Vanlig nybygg</strong> (markedspris)
        </p>
        <ul>
          <li>Byggekostnad: tomt, materialer og bygging</li>
          <li>Fortjeneste til utbygger</li>
          <li>Megler og salg</li>
        </ul>
        <p>
          <strong>Med EIER</strong> (du betaler)
        </p>
        <ul>
          <li>Byggekostnad: tomt, materialer og bygging</li>
          <li>Fortjeneste til utbygger: kuttes ut</li>
          <li>Megler og salg: kuttes ut</li>
        </ul>
        {apartment && (
          <p>
            For denne leiligheten: markedspris {formatKr(apartment.marketPrice)}, din pris{" "}
            {formatKr(apartment.price)}. Du sparer {formatKr(apartment.savings)}.
          </p>
        )}
        <p>
          Det du sparer er forskjellen mellom de to. Derfor er tallet ulikt for hver leilighet.
        </p>
      </section>

      <section>
        <h2>Slik gjør EIER det</h2>
        <ol>
          <li>
            <strong>Kjøperne samles før byggestart</strong>
            <p>
              Du melder interesse sammen med mange andre. Når nok kjøpere er med, vet EIER at boligene
              blir solgt.
            </p>
          </li>
          <li>
            <strong>Ingen megler</strong>
            <p>Boligvelgeren gjør jobben en megler ellers gjør. Du velger og rangerer selv.</p>
          </li>
          <li>
            <strong>Ingen fortjeneste på toppen</strong>
            <p>Du betaler innkjøpsprisen, slik som i den gamle OBOS-modellen.</p>
          </li>
        </ol>
      </section>

      <section>
        <h2>Hva betyr tallene?</h2>
        <dl>
          <dt>Markedspris</dt>
          <dd>Hva en tilsvarende ny bolig koster i området.</dd>
          <dt>Din pris</dt>
          <dd>Det du betaler hos EIER.</dd>
          <dt>Du sparer</dt>
          <dd>Markedsprisen minus din pris.</dd>
          <dt>Lavere i måneden*</dt>
          <dd>Du trenger et mindre boliglån, så du betaler mindre hver måned.</dd>
        </dl>
        <p>*Regnet med 5 % rente og 30 års nedbetaling. Banken din kan gi en annen rente.</p>
      </section>

      <section>
        <h2>Godt å vite</h2>
        <p>
          Boligene bygges bare hvis nok kjøpere blir med. Innflytting er 2–3 år frem i tid. Du kan endre
          rekkefølgen på favorittene dine fram til fristen.
        </p>
      </section>

      <Link to={back}>Tilbake til boligen</Link>
    </main>
  );
}
