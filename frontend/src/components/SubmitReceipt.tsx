import { Link } from "react-router-dom";
import type { Apartment } from "../types";
import { no, formatKr } from "../i18n/no";
import "../pages/pages.css";

interface Props {
  submittedAt: Date;
  choices: Apartment[];
}

export default function SubmitReceipt({ submittedAt, choices }: Props) {
  const time = submittedAt.toLocaleString("nb-NO", { dateStyle: "long", timeStyle: "short" });

  return (
    <div className="receipt">
      <section className="receipt__head" role="status">
        <h2>✓ {no.submit.title}</h2>
        <p>
          {no.submit.received} {time}.
        </p>
      </section>

      <section className="start__how" aria-labelledby="choices-title">
        <h2 id="choices-title">{no.submit.choices}</h2>
        <ol className="receipt__choices">
          {choices.map((a, i) => (
            <li key={a.id}>
              <Link to={`/leilighet/${a.id}`}>
                <strong>
                  {i + 1}. {no.submit.choice}
                </strong>
                <span>
                  {no.apartment.unit} {a.unitNumber} · {a.rooms} {no.apartment.rooms} · {formatKr(a.price)}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="start__how" aria-labelledby="next-title">
        <h2 id="next-title">{no.submit.nextTitle}</h2>
        <ol className="start__steps">
          {no.submit.nextSteps.map((step, i) => (
            <li key={step.title} className="start__step">
              <span className="start__number" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="start__note">{no.submit.nothingMore}</p>
      </section>
    </div>
  );
}
