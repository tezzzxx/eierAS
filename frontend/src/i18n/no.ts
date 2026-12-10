import type { Sun } from "../types";

export const no = {
  appName: "Boligvelgeren",
  start: {
    notice: "Nå kan du velge bolig",
    intro: "Du har fått tilbud om å velge bolig i",
    deadlineLabel: "Frist for å sende inn",
    howTitle: "Slik fungerer det",
    steps: [
      {
        title: "Velg 2–3 favoritter",
        text: "Se boligene, sammenlign dem og trykk ♡ på de du liker best.",
      },
      {
        title: "Sett dem i rekkefølge",
        text: "Nr. 1 er den du helst vil ha.",
      },
      {
        title: "Send inn før fristen",
        text: "Boligene fordeles etter ansiennitet. Har noen med lengre ansiennitet valgt samme bolig som deg, får du ditt neste valg.",
      },
    ],
    notGuaranteed:
      "Førstevalget ditt er ikke garantert. Derfor er det lurt å velge flere favoritter.",
    cta: "Se boligene",
  },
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
  submit: {
    button: "Send inn valgene mine",
    hint: "Når du har sendt inn, kan du ikke endre valgene.",
    locked: "Valgene dine er sendt inn og kan ikke endres.",
    title: "Søknaden din er sendt inn",
    received: "Vi tok imot søknaden din",
    choices: "Dine valg",
    choice: "valg",
    nextTitle: "Dette skjer nå",
    nextSteps: [
      {
        title: "Vi går gjennom søknadene",
        text: "Når fristen har gått ut, går vi gjennom alle søknadene i den rekkefølgen de kom inn.",
      },
      {
        title: "Førstemann til mølla",
        text: "Den som først søkte på en leilighet, får kjøpe den. Har noen sendt inn før deg og valgt samme leilighet, går vi videre til ditt neste valg.",
      },
      {
        title: "Vi følger listen",
        text: "Vi holder oversikt over hvilke leiligheter som er ledige og hvilke som er solgt, og fortsetter nedover listen til alle har fått svar.",
      },
      {
        title: "Du får svar",
        text: "Du får beskjed om hvilken leilighet du har fått, eller om ingen av valgene dine var ledige.",
      },
    ],
    nothingMore: "Du trenger ikke gjøre noe mer nå.",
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
