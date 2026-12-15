// Länken från varje guide till /ditt-hus. Guider om en viss sak i huset får det svaret ifyllt i förväg.
// Guider som inte finns här får den allmänna texten, så nya guider fungerar utan att man lägger till något.
import { planHref, type Answers } from "./husplan";

interface Prefill {
  answers: Partial<Answers>;
  title: string;
  guides: string[];
}

const PREFILLS: Prefill[] = [
  { answers: { heating: "elpanna" }, title: "Har du elpanna? Se din plan", guides: ["byta-elpanna-mot-varmepump"] },
  {
    answers: { heating: "bergvarme" },
    title: "Har du bergvärme? Se din plan",
    guides: ["stall-in-varmekurvan-nibe", "stall-in-varmekurvan-thermia", "stall-in-varmekurvan-ivt", "stall-in-varmekurvan-ctc", "styr-bergvarmepumpen-efter-elpriset"],
  },
  {
    answers: { heating: "luftvatten" },
    title: "Har du luft-vatten-värmepump? Se din plan",
    guides: ["stall-in-varmekurvan-daikin-altherma", "stall-in-varmekurvan-panasonic-aquarea"],
  },
  { answers: { heating: "franluft" }, title: "Har du frånluftsvärmepump? Se din plan", guides: ["nibe-s735-f750-installningar"] },
  { answers: { heating: "direktel" }, title: "Har du elelement? Se din plan", guides: ["adax-wifi-element", "vilket-elelement-drar-minst-el"] },
  {
    answers: { extras: ["luftluft"] },
    title: "Har du luft-luft-värmepump? Se din plan",
    guides: ["luft-luft-varmepump-pa-vintern", "rengora-luftvarmepump", "installningar-luftvarmepump-mitsubishi-panasonic-daikin"],
  },
  {
    answers: { extras: ["elbil"] },
    title: "Har du elbil? Se vad smart laddning kan ge",
    guides: ["valj-laddbox", "basta-laddboxen-jamforelse", "ladda-elbilen-smart-utan-tibber", "lastbalansering-och-effektvakt", "elbil-i-kyla"],
  },
  {
    answers: { extras: ["elbil"], systems: ["tibber"] },
    title: "Har du elbil? Se vad smart laddning kan ge",
    guides: ["smart-laddning-elbil-tibber", "tibber-grid-rewards"],
  },
  {
    answers: { extras: ["beredare"] },
    title: "Har du varmvattenberedare? Se din plan",
    guides: ["styr-varmvattenberedaren-med-kontaktor", "styr-varmvattenberedaren-med-shelly", "varmepumpsberedare-lonar-det-sig"],
  },
  { answers: { extras: ["spa"] }, title: "Har du spabad? Se din plan", guides: ["spabad-elkostnad", "controlmyspa-spabad"] },
  { answers: { extras: ["golvvarme"] }, title: "Har du elektrisk golvvärme? Se din plan", guides: ["golvvarme-badrum-kostnad", "uppkopplade-golvtermostater"] },
  { answers: { extras: ["solceller"] }, title: "Har du solceller? Se din plan", guides: ["sno-pa-solceller"] },
  { answers: { extras: ["batteri"] }, title: "Har du hembatteri? Se din plan", guides: ["smart-styrning-hembatteri", "sank-effektavgiften-tibber-hembatteri"] },
];

export function planLink(slug: string): { href: string; title: string } {
  const hit = PREFILLS.find((x) => x.guides.includes(slug));
  return hit ? { href: planHref(hit.answers), title: hit.title } : { href: "/ditt-hus", title: "Vad ger mest i ditt hus?" };
}
