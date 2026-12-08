import type { Sun } from "../types";

export const no = {
  appName: "Boligvelgeren",
  list: {
    title: "Velg bolig",
    compare: "Sammenlign",
    compareSelected: "Valgt",
    compareCount: "av 2 valgt",
    compareGo: "Sammenlign",
    compareCancel: "Avbryt",
    compareMax: "Du kan sammenligne 2 om gangen. Fjern en først.",
  },
  apartment: {
    unit: "Leilighet",
    floor: "etasje",
    rooms: "rom",
    price: "Din pris",
    marketPrice: "Markedspris",
    savings: "Du sparer",
    monthly: "per måned",
    back: "‹ Tilbake til boligene",
  },
  favorite: {
    add: "Legg til favoritt",
    remove: "Fjern favoritt",
    max: "Du kan ha maks 3 favoritter",
  },
  sun: {
    MORNING: "Morgensol",
    ALL_DAY: "Sol hele dagen",
    EVENING: "Kveldssol",
  } satisfies Record<Sun, string>,
  errors: {
    MAX_FAVORITES_REACHED: "Du kan ha maks 3 favoritter.",
    DEADLINE_PASSED: "Fristen har gått ut.",
    UNAUTHORIZED: "Du må logge inn.",
    UNKNOWN: "Noe gikk galt. Prøv igjen.",
  },
};

export const formatKr = (n: number) =>
  new Intl.NumberFormat("nb-NO").format(n) + " kr";
