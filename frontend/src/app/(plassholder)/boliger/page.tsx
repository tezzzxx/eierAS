// PLASSHOLDER: enkel boligliste til resten av gruppen lager den ekte siden.
import { requireSession } from "@/lib/session";
import { PROSJEKT } from "@/lib/prosjekt";
import { BOLIGER, mill } from "@/plassholder/boliger";

export default async function BoligerPage() {
  const session = await requireSession();

  return (
    <main className="pb-28">
      <div className="mx-auto max-w-md px-5 pt-6">
        <section role="status" className="card mb-6 flex items-center gap-4 border-success bg-success p-4">
          <span
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-card text-xl font-bold text-green-800"
          >
            ✓
          </span>
          <div>
            <h2 className="font-bold">Hei{session.navn ? ` ${session.navn}` : ""}!</h2>
            <p>Nå er du logget inn med BankID.</p>
          </div>
        </section>

        <p className="text-sm text-muted">
          {PROSJEKT.navn} · {BOLIGER.length} ledige
        </p>
        <h1 className="mt-1 text-2xl font-bold">Boligene</h1>
        <p className="text-muted">Se boligene. På neste side velger du 2–3 og setter dem i rekkefølge.</p>

        <ul className="mt-5 space-y-3">
          {BOLIGER.map((b) => (
            <li key={b.id} className="card p-4">
              <h2 className="text-lg font-bold">{b.navn}</h2>
              <p className="text-sm text-muted">
                {b.rom} rom · {b.kvm} m² · {b.etasje}. etasje
              </p>
              <p className="mt-2 text-lg font-bold">{mill(b.prisMill)}</p>
              <span className="badge mt-1">Du sparer {mill(b.sparerMill)}</span>
              <p className="mt-2 text-sm text-muted">Sol: {b.sol}</p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
