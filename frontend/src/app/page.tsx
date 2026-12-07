import Link from "next/link";
import { auth } from "@/auth";
import { StickyFooter } from "@/components/StickyFooter";
import { PROSJEKT } from "@/lib/prosjekt";
import { loggInn } from "./actions";

const STEG = [
  { tittel: "Velg 2–3 favoritter", tekst: "Se boligene og velg dem du helst vil ha." },
  { tittel: "Sett dem i rekkefølge", tekst: "Nr. 1 er den du helst vil ha." },
  { tittel: "Bekreft med BankID", tekst: `Send inn rangeringen innen ${PROSJEKT.frist}.` },
];

export default async function Home({ searchParams }: PageProps<"/">) {
  const session = await auth();
  // Auth.js sender feil hit som ?error=<kode>. Koden vises ikke til brukeren.
  const innloggingFeilet = Boolean((await searchParams).error);

  return (
    <main className="pb-28">
      {innloggingFeilet && (
        <div role="alert" className="mx-auto mt-4 max-w-md px-5">
          <p className="card border-primary p-4">
            Innloggingen ble ikke fullført. Prøv igjen, eller kom tilbake litt senere.
          </p>
        </div>
      )}
      <section className="bg-linear-to-b from-dark to-dark-2 px-5 pb-10 pt-8 text-white">
        <div className="mx-auto max-w-md">
          <div className="rounded-card bg-white/90 p-4 text-ink">
            <p className="text-sm">
              <span className="font-bold">EIER</span> <span className="text-muted">nå</span>
            </p>
            <p className="mt-1">
              Nå kan du velge bolig i {PROSJEKT.navn}. Ranger favorittene dine innen {PROSJEKT.frist}.
            </p>
          </div>

          <h1 className="mt-8 text-3xl font-bold leading-tight">
            Nå kan du velge bolig i {PROSJEKT.navn}
          </h1>
          <p className="mt-3 text-lilac">
            Frist for å sende inn rangeringen: <strong className="text-white">{PROSJEKT.frist}</strong>
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-md space-y-4 px-5 pt-6">
        <section className="card p-5" aria-labelledby="slik-fungerer-det">
          <h2 id="slik-fungerer-det" className="text-lg font-bold">
            Slik fungerer det
          </h2>
          <ol className="mt-4 space-y-4">
            {STEG.map((steg, i) => (
              <li key={steg.tittel} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink font-bold text-white"
                >
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold">{steg.tittel}</p>
                  <p className="text-muted">{steg.tekst}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="card p-5" aria-labelledby="slik-fordeles">
          <h2 id="slik-fordeles" className="text-lg font-bold">
            Slik fordeles boligene
          </h2>
          <p className="mt-2">
            Ansiennitet avgjør. Vi går gjennom køen i rekkefølge. Når det er din tur, får du ditt
            høyeste valg som fortsatt er ledig.
          </p>
          <p className="mt-2 text-sm text-muted">
            <strong className="text-ink">Førstevalget er ikke garantert.</strong> Har noen foran deg
            valgt samme bolig, går vi videre til ditt neste valg.
          </p>
        </section>

        <p className="text-center text-sm text-muted">Prototype med fiktive data</p>
      </div>

      <StickyFooter>
        {session?.sub ? (
          <Link href="/boliger" className="btn-primary">
            Gå til boligene
          </Link>
        ) : (
          <form action={loggInn}>
            <button type="submit" className="btn-primary">
              Logg inn med BankID
            </button>
          </form>
        )}
      </StickyFooter>
    </main>
  );
}
