// Offertförmedling i jämförelseguiderna. Rutan visas först när en partnerlänk är ifylld.
// Fyll i url och partnerns namn när du har blivit godkänd i ett leadprogram (t.ex. via Adtraction eller Adservice).
export type LeadKey = "solceller" | "laddbox" | "varmepump";

export const LEADS: Record<LeadKey, { url: string; partner: string; label: string; text: string }> = {
  solceller: {
    url: "",
    partner: "",
    label: "Begär offerter på solceller",
    text: "Jämför offerter från flera installatörer, så ser du vad samma system kostar hos olika företag.",
  },
  laddbox: {
    url: "",
    partner: "",
    label: "Begär offerter på laddbox",
    text: "Be om offerter där samma box och samma tillbehör för lastbalansering ingår, så att du jämför lika med lika.",
  },
  varmepump: {
    url: "",
    partner: "",
    label: "Begär offerter på värmepump",
    text: "Låt flera installatörer räkna på ditt hus. Rätt storlek och placering påverkar besparingen mer än märket.",
  },
};
