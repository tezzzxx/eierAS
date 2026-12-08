import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { PROSJEKT } from "@/lib/prosjekt";
import { BOLIGER, mill } from "@/plassholder/boliger";

export default async function BoligerPage() {
  const session = await auth();
  if (!session) {
    redirect("/");
  }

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
            <h2 className="font-bold">Hei {session.user?.name}!</h2>
            <p>Nå er du logget inn med BankID.</p>
          </div>
        </section>

        <p className="text-sm text-muted">
          {PROSJEKT.navn} · {BOLIGER.length} ledige
        </p>
        <h1 className="mt-1 text-2xl font-bold">Boligene</h1>
        <p className="text-muted">Se boligene. På neste side velger du 2–3 og setter dem i rekkefølge.</p>

        <ul className="mt-5 space-y-3">
          {BOLIGER.map((bolig) => (
            <li key={bolig.id} className="card p-4">
              <h2 className="text-lg font-bold">{bolig.navn}</h2>
              <p className="text-sm text-muted">
                {bolig.rom} rom · {bolig.kvm} m² · {bolig.etasje}. etasje
              </p>
              <p className="mt-2 text-lg font-bold">{mill(bolig.prisMill)}</p>
              <span className="badge mt-1">Du sparer {mill(bolig.sparerMill)}</span>
              <p className="mt-2 text-sm text-muted">Sol: {bolig.sol}</p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
