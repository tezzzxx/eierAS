// PLASSHOLDER: fiktive boliger fra figma. Byttes ut når resten av gruppen leverer boligdata.
export type Bolig = {
  id: string;
  navn: string;
  rom: number;
  kvm: number;
  etasje: number;
  sol: string;
  prisMill: number;
  sparerMill: number;
};

export const BOLIGER: readonly Bolig[] = [
  { id: "101", navn: "Leilighet 101", rom: 2, kvm: 48, etasje: 1, sol: "Kveldssol, kl. 15–21", prisMill: 4.99, sparerMill: 0.85 },
  { id: "102", navn: "Leilighet 102", rom: 3, kvm: 72, etasje: 1, sol: "Sol hele dagen, kl. 10–20", prisMill: 7.86, sparerMill: 1.34 },
  { id: "103", navn: "Leilighet 103", rom: 3, kvm: 64, etasje: 1, sol: "Morgensol, kl. 6–12", prisMill: 6.52, sparerMill: 1.11 },
  { id: "302", navn: "Leilighet 302", rom: 3, kvm: 70, etasje: 3, sol: "Sol hele dagen, kl. 10–20", prisMill: 8.39, sparerMill: 1.43 },
  { id: "401", navn: "Leilighet 401", rom: 2, kvm: 48, etasje: 4, sol: "Kveldssol, kl. 15–21", prisMill: 5.5, sparerMill: 0.94 },
  { id: "402", navn: "Leilighet 402", rom: 3, kvm: 72, etasje: 4, sol: "Sol hele dagen, kl. 10–20", prisMill: 8.66, sparerMill: 1.47 },
];

export const mill = (n: number) => `${n.toLocaleString("nb-NO", { minimumFractionDigits: 2 })} mill.`;
