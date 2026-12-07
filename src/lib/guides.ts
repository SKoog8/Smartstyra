export interface GuideMeta {
  slug: string;
  title: string;
  /** Kortare titel för sökresultaten, när rubriken blir längre än Google visar (runt 60 tecken med sajtnamnet). */
  seoTitle?: string;
  description: string;
  /** Datum då guiden publicerades (ÅÅÅÅ-MM-DD) */
  published: string;
  /** Datum då innehållet senast gicks igenom (ÅÅÅÅ-MM-DD) */
  updated: string;
  minutes: number;
  /**
   * Datum då Martin (elektriker) läste igenom och godkände guiden (ÅÅÅÅ-MM-DD). Sätts bara när han faktiskt har
   * gjort det – då visas "Faktagranskad av Martin, elektriker" på guiden. Nya guider från den dagliga rutinen har
   * inget sådant datum förrän Martin har läst dem.
   */
  reviewed?: string;
  /** Guider som ska visas först under "Läs vidare", före de automatiska förslagen */
  related?: string[];
  /** Illustration på kortet och i delningsbilden (se src/components/GuideArt.tsx) */
  art?: import("@/components/GuideArt").ArtKey;
  /** Bakgrundsfärg på kortet i guidelistan */
  tone: "mint" | "sky" | "butter" | "clay";
  /** Vilken av de tre vägarna till lägre elräkning guiden handlar om */
  theme: "Använd mindre" | "Flytta i tid" | "Styr automatiskt";
}

// Alla guider, i den ordning de visas på /guider. Varje guide har sin egen sida i src/app/guider/<slug>/page.tsx.
export const GUIDES: GuideMeta[] = [
  {
    slug: "varmepumpsberedare-lonar-det-sig",
    art: "beredare",
    related: ["styr-varmvattenberedaren-med-shelly", "normal-elforbrukning-villa", "luft-luft-varmepump-pa-vintern"],
    title: "Värmepumpsberedare: lönar den sig i villan?",
    description:
      "När sparar en värmepumpsberedare el och när gör den det inte? Så räknar du, var den ska stå och vad Boverkets bidrag och rotavdraget ger.",
    published: "2026-12-07",
    updated: "2026-12-07",
    minutes: 6,
    tone: "sky",
    theme: "Använd mindre",
  },
  {
    slug: "varfor-ar-elrakningen-sa-hog",
    art: "pris",
    related: ["normal-elforbrukning-villa", "hogt-elpris-sank-elrakningen", "mat-din-elforbrukning"],
    title: "Varför är min elräkning så hög? Så hittar du orsaken",
    seoTitle: "Varför är elräkningen så hög?",
    description:
      "Hög elräkning? Gå igenom fakturan steg för steg: förbrukning, elpris, nätavgifter, effektavgift och skatt – och de vanligaste orsakerna till att den stiger.",
    published: "2026-12-06",
    updated: "2026-12-06",
    minutes: 7,
    tone: "clay",
    theme: "Använd mindre",
  },
  {
    slug: "normal-elforbrukning-villa",
    art: "hus",
    related: ["varfor-ar-elrakningen-sa-hog", "mat-din-elforbrukning", "hogt-elpris-sank-elrakningen"],
    title: "Normal elförbrukning i villa – hur mycket el drar ett hus?",
    seoTitle: "Normal elförbrukning i villa",
    description:
      "Hur mycket el drar en villa per år och per månad? Jämför din förbrukning med typiska värden för elvärmd villa, villa utan elvärme och lägenhet.",
    published: "2026-12-06",
    updated: "2026-12-06",
    minutes: 5,
    tone: "mint",
    theme: "Använd mindre",
  },
  {
    slug: "nattsankning-lonar-det-sig",
    art: "radiator",
    related: ["smarta-elementtermostater", "styr-bergvarmepumpen-efter-elpriset", "stall-in-varmekurvan-nibe"],
    title: "Nattsänkning – lönar det sig att sänka värmen på natten?",
    seoTitle: "Nattsänkning – lönar det sig?",
    description:
      "Sparar du el på att sänka värmen på natten? Svaret skiljer sig mellan direktverkande el och värmepump. Så gör du utan att elpatronen äter upp vinsten.",
    published: "2026-12-06",
    updated: "2026-12-06",
    minutes: 5,
    tone: "sky",
    theme: "Flytta i tid",
  },
  {
    slug: "vilket-elelement-drar-minst-el",
    art: "element",
    related: ["smarta-elementtermostater", "adax-wifi-element", "luft-luft-varmepump-pa-vintern"],
    title: "Vilket elelement drar minst el? Oljefyllt, konvektor eller fläkt",
    seoTitle: "Vilket elelement drar minst el?",
    description:
      "Oljefyllt element, konvektor, värmefläkt eller infravärme – vilket drar minst el? Därför finns inga sparelement, och det här sänker faktiskt kostnaden.",
    published: "2026-12-06",
    updated: "2026-12-06",
    minutes: 5,
    tone: "butter",
    theme: "Använd mindre",
  },
  {
    slug: "installningar-luftvarmepump-mitsubishi-panasonic-daikin",
    art: "varmepump",
    related: ["luft-luft-varmepump-pa-vintern", "effektavgift", "smarta-elementtermostater"],
    title: "Rätt inställningar på luftvärmepumpen: Mitsubishi, Panasonic och Daikin",
    seoTitle: "Inställningar luftvärmepump: Mitsubishi m.fl.",
    description:
      "Vad gör i-save, +8/10 °C, Econo och Intelligent eye? Knapparna på Mitsubishi, Panasonic och Daikin förklarade enligt tillverkarnas egna manualer.",
    published: "2026-12-06",
    updated: "2026-12-06",
    minutes: 6,
    tone: "mint",
    theme: "Använd mindre",
  },
  {
    slug: "golvvarme-badrum-kostnad",
    art: "golvvarme",
    related: ["uppkopplade-golvtermostater", "flytta-elforbrukningen-till-billiga-timmar", "nattsankning-lonar-det-sig"],
    title: "Golvvärme i badrummet: vad kostar den och vilken temperatur?",
    seoTitle: "Golvvärme i badrummet: kostnad och temperatur",
    description:
      "Så räknar du ut vad elgolvvärmen i badrummet kostar, vilken temperatur som är rimlig och hur du sänker kostnaden med schema och smart termostat.",
    published: "2026-12-06",
    updated: "2026-12-06",
    minutes: 5,
    tone: "clay",
    theme: "Styr automatiskt",
  },
  {
    slug: "elbil-i-kyla",
    art: "elbil",
    related: ["ladda-elbilen-smart-utan-tibber", "valj-laddbox", "motorvarmare-styr-smart"],
    title: "Elbilen i kyla: räckvidd, förvärmning och laddning när elen är dyr",
    seoTitle: "Elbilen i kyla: räckvidd och förvärmning",
    description:
      "Hur mycket räckvidd tappar elbilen i kyla? Vad vintertester visar, hur du förvärmer rätt och laddar när elen är billigast – inte i motorvärmaruttaget.",
    published: "2026-12-06",
    updated: "2026-12-06",
    minutes: 6,
    tone: "sky",
    theme: "Flytta i tid",
  },
  {
    slug: "stall-in-varmekurvan-thermia",
    art: "kurva",
    related: ["stall-in-varmekurvan-nibe", "styr-bergvarmepumpen-efter-elpriset", "smarta-elementtermostater"],
    title: "Ställ in värmekurvan på Thermia-värmepumpen – sänk förbrukningen utan att frysa",
    seoTitle: "Ställ in värmekurvan på Thermia",
    description:
      "Så ställer du in värmekurvan på Thermia Atlas, Calibra och andra pumpar med pekskärm: vad värmekurva 40 betyder, komforthjulet och Smart Price.",
    published: "2026-12-06",
    updated: "2026-12-06",
    minutes: 6,
    tone: "butter",
    theme: "Använd mindre",
  },
  {
    slug: "stall-in-varmekurvan-ivt",
    art: "kurva",
    related: ["stall-in-varmekurvan-nibe", "styr-bergvarmepumpen-efter-elpriset", "smarta-elementtermostater"],
    title: "Ställ in värmekurvan på IVT-värmepumpen – sänk förbrukningen utan att frysa",
    seoTitle: "Ställ in värmekurvan på IVT",
    description:
      "Baspunkt, ändpunkt och komfortpunkt förklarade: så ställer du in värmekurvan på IVT Geo och AirX steg för steg, och så fungerar SmartGrid.",
    published: "2026-12-06",
    updated: "2026-12-06",
    minutes: 6,
    tone: "sky",
    theme: "Använd mindre",
  },
  {
    slug: "stall-in-varmekurvan-ctc",
    art: "kurva",
    related: ["stall-in-varmekurvan-nibe", "styr-bergvarmepumpen-efter-elpriset", "smarta-elementtermostater"],
    title: "Ställ in värmekurvan på CTC-värmepumpen – sänk förbrukningen utan att frysa",
    seoTitle: "Ställ in värmekurvan på CTC",
    description:
      "Kurvlutning och kurvjustering i CTC EcoLogic: CTC:s startvärden för golvvärme och radiatorer, hur du justerar steg för steg och elprisstyrningen.",
    published: "2026-12-06",
    updated: "2026-12-06",
    minutes: 6,
    tone: "mint",
    theme: "Använd mindre",
  },
  {
    slug: "motorvarmare-styr-smart",
    art: "elbil",
    related: ["shelly-elpris-utan-home-assistant", "home-assistant-for-elstyrning", "mat-din-elforbrukning"],
    title: "Motorvärmare: så styr du den smart och sparar el",
    description:
      "Hur länge ska motorvärmaren vara på? Så mycket el den drar, vad hela natten kostar och hur du styr den med kopplingsur, app eller smart relä.",
    published: "2026-12-04",
    updated: "2026-12-04",
    minutes: 6,
    tone: "sky",
    theme: "Använd mindre",
  },
  {
    slug: "hogt-elpris-sank-elrakningen",
    art: "pris",
    related: ["hogkostnadsskydd-el", "flytta-elforbrukningen-till-billiga-timmar", "mat-din-elforbrukning"],
    title: "Högt elpris: 10 sätt att sänka elräkningen i vinter",
    seoTitle: "Högt elpris: så sänker du elräkningen",
    description:
      "Elpriset är det högsta på flera år. Tio saker som sänker elräkningen i villan direkt – från värmepumpen till elbilen – och vad som inte lönar sig.",
    published: "2026-12-03",
    updated: "2026-12-03",
    minutes: 6,
    tone: "clay",
    theme: "Använd mindre",
  },
  {
    slug: "hogkostnadsskydd-el",
    art: "hus",
    related: ["hogt-elpris-sank-elrakningen", "elomraden-se1-se4", "fast-eller-rorligt-elpris"],
    title: "Högkostnadsskyddet för el: så fungerar elstödet 2026",
    seoTitle: "Högkostnadsskydd för el: så fungerar elstödet",
    description:
      "Elstöd när månadspriset går över 1,50 kr/kWh: vilka elområden och månader som får stöd, hur det räknas ut och när Försäkringskassan betalar.",
    published: "2026-12-03",
    updated: "2026-12-03",
    minutes: 5,
    tone: "sky",
    theme: "Använd mindre",
  },
  {
    slug: "fast-eller-rorligt-elpris",
    art: "kurva",
    related: ["kvartspris", "sa-fungerar-tibber", "hogkostnadsskydd-el"],
    title: "Fast eller rörligt elpris – vilket passar en villa?",
    description:
      "Ska du binda elpriset nu? Så skiljer sig fast pris, månadspris och kvartspris, vad tryggheten kostar och när rörligt pris passar en smart villa bättre.",
    published: "2026-12-03",
    updated: "2026-12-03",
    minutes: 5,
    tone: "butter",
    theme: "Flytta i tid",
  },
  {
    slug: "elomraden-se1-se4",
    art: "natet",
    related: ["hogt-elpris-sank-elrakningen", "hogkostnadsskydd-el", "kvartspris"],
    title: "Elområde SE1–SE4: därför är elen dyrare i södra Sverige",
    seoTitle: "Elområden SE1–SE4: därför skiljer sig elpriset",
    description:
      "Vilket elområde bor du i, och varför kostar elen mer i SE3 och SE4? Så fungerar elområdena, vad som styr prisskillnaden och vad du kan göra själv.",
    published: "2026-12-03",
    updated: "2026-12-03",
    minutes: 5,
    tone: "mint",
    theme: "Flytta i tid",
  },
  {
    slug: "shelly-elpris-utan-home-assistant",
    art: "pris",
    related: ["styr-varmvattenberedaren-med-shelly", "home-assistant-for-elstyrning", "flytta-elforbrukningen-till-billiga-timmar"],
    title: "Shelly: styr apparater efter elpriset utan Home Assistant",
    seoTitle: "Shelly efter elpriset utan Home Assistant",
    description:
      "Så låter du en Shelly följa spotpriset i SE1–SE4 med ett skript direkt i enheten – vilka modeller som fungerar, hur du gör och vad som passar.",
    published: "2026-12-06",
    updated: "2026-12-06",
    minutes: 6,
    tone: "butter",
    theme: "Styr automatiskt",
  },
  {
    slug: "zigbee-z-wave-thread-matter",
    art: "app",
    related: ["home-assistant-for-elstyrning", "plejd-smart-belysning", "uppkopplade-golvtermostater"],
    title: "Zigbee, Z-Wave, Thread och Matter: vilket smart hem-system ska du välja?",
    seoTitle: "Zigbee, Z-Wave, Thread eller Matter?",
    description:
      "Zigbee, Z-Wave, Thread och Matter förklarade: vad som skiljer dem åt, vilken hubb du behöver och hur du väljer prylar som kan styra elen efter priset.",
    published: "2026-12-02",
    updated: "2026-12-02",
    minutes: 6,
    tone: "sky",
    theme: "Styr automatiskt",
  },
  {
    slug: "basta-laddboxen-jamforelse",
    art: "elbil",
    related: ["valj-laddbox", "ladda-elbilen-smart-utan-tibber", "lastbalansering-och-effektvakt"],
    title: "Bästa laddboxen 2026: Easee, Zaptec, GARO, Charge Amps och Wallbox jämförda",
    seoTitle: "Bästa laddboxen 2026: fem märken jämförda",
    description:
      "Easee, Zaptec, GARO, Charge Amps och Wallbox sida vid sida: effekt, lastbalansering, jordfelsskydd, MID-mätare och garanti – och vilken som passar ditt hus.",
    published: "2026-12-01",
    updated: "2026-12-01",
    minutes: 7,
    tone: "butter",
    theme: "Styr automatiskt",
  },
  {
    slug: "solceller-och-batteri-jamforelse",
    art: "sol",
    related: ["solceller-och-batteri", "smart-styrning-hembatteri", "sank-effektavgiften-tibber-hembatteri"],
    title: "Solceller och batteri 2026: Huawei, Sungrow, Ferroamp, SolarEdge och Tesla jämförda",
    seoTitle: "Solcellsbatteri 2026: fem system jämförda",
    description:
      "Huawei, Sungrow, Ferroamp, SolarEdge och Tesla jämförda: batteristorlek, reservkraft, garanti och styrning efter elpriset – så väljer du system till villan.",
    published: "2026-12-01",
    updated: "2026-12-01",
    minutes: 8,
    tone: "clay",
    theme: "Flytta i tid",
  },
  {
    slug: "home-assistant-for-elstyrning",
    art: "hus",
    related: ["nord-pool-elpris-i-home-assistant", "tibber-pulse-i-home-assistant", "styr-varmvattenberedaren-med-shelly"],
    title: "Home Assistant för elstyrning: kom igång med elpris och smarta prylar",
    seoTitle: "Home Assistant för elstyrning: kom igång",
    description:
      "Så kommer du igång med Home Assistant för att styra elen: vilken hårdvara du behöver, första starten, elpriset, energipanelen och första automationen.",
    published: "2026-12-01",
    updated: "2026-12-01",
    minutes: 6,
    tone: "mint",
    theme: "Styr automatiskt",
  },
  {
    slug: "sno-pa-solceller",
    art: "sol",
    related: ["solceller-och-batteri", "smart-styrning-hembatteri", "flytta-elforbrukningen-till-billiga-timmar"],
    title: "Snö på solcellerna: ska du ta bort den eller inte?",
    seoTitle: "Ska man ta bort snö från solceller?",
    description:
      "Oftast inte. Så lite el snön kostar i december jämfört med mars, när det kan löna sig att ta bort den – och hur du gör det utan att skada panelerna.",
    published: "2026-11-30",
    updated: "2026-11-30",
    minutes: 6,
    tone: "sky",
    theme: "Flytta i tid",
  },
  {
    slug: "sanka-huvudsakringen",
    related: ["lastbalansering-och-effektvakt", "effektavgift-natbolag", "mat-din-elforbrukning"],
    art: "natet",
    title: "Kan du sänka huvudsäkringen? Så ser du om det lönar sig",
    seoTitle: "Sänka huvudsäkringen: lönar det sig?",
    description:
      "En för stor huvudsäkring kostar varje månad. Så räknar du ut hur stor säkring huset behöver, vad du sparar och hur bytet går till.",
    published: "2026-11-26",
    updated: "2026-11-30",
    minutes: 6,
    tone: "sky",
    theme: "Använd mindre",
  },
  {
    slug: "lastbalansering-och-effektvakt",
    related: ["sanka-huvudsakringen", "effektavgift-natbolag", "valj-laddbox"],
    art: "effekt",
    title: "Lastbalansering och effektvakt: så slipper du byta till större huvudsäkring",
    seoTitle: "Lastbalansering och effektvakt i villan",
    description:
      "En effektvakt pausar elpatronen och laddboxen när huset drar för mycket. Så fungerar det – och vad en större huvudsäkring kostar per år.",
    published: "2026-11-25",
    updated: "2026-11-30",
    minutes: 6,
    tone: "butter",
    theme: "Styr automatiskt",
  },
  {
    slug: "ladda-elbilen-smart-utan-tibber",
    art: "elbil",
    title: "Ladda elbilen smart utan Tibber: laddboxens egna appar och elprisstyrning",
    seoTitle: "Ladda elbilen smart utan Tibber",
    description:
      "Zaptec Eco Mode, Easee Smart Charging eller elbolagets app: så låter du elbilen ladda på billiga timmar utan Tibber – och undviker att två system krockar.",
    published: "2026-11-24",
    updated: "2026-11-24",
    minutes: 7,
    tone: "mint",
    theme: "Flytta i tid",
  },
  {
    slug: "valj-laddbox",
    art: "elbil",
    title: "Välj laddbox till elbilen: lastbalansering, appar och smart laddning",
    seoTitle: "Välj laddbox till elbilen: det här ska du titta på",
    description:
      "Hur mycket effekt behöver du, vad gör lastbalansering och vilken styrning stöds? Så väljer du laddbox, enligt Elsäkerhetsverket och Skatteverket.",
    published: "2026-11-23",
    updated: "2026-11-23",
    minutes: 7,
    tone: "sky",
    theme: "Styr automatiskt",
  },
  {
    slug: "luft-luft-varmepump-pa-vintern",
    art: "varmepump",
    title: "Luft-luft-värmepump på vintern: rätt inställningar för lägst elräkning",
    seoTitle: "Luft-luft-värmepump på vintern: rätt inställningar",
    description:
      "Värmeläge i stället för auto, elementen två grader lägre och rena filter. Så ställer du in luft-luftvärmepumpen i vinter, enligt Boverket och tillverkaren.",
    published: "2026-11-22",
    updated: "2026-11-22",
    minutes: 7,
    tone: "butter",
    theme: "Använd mindre",
  },
  {
    slug: "spabad-elkostnad",
    art: "spa",
    title: "Lönar sig spabad? Så mycket el drar det och så sänker du kostnaden",
    seoTitle: "Spabad elkostnad: så mycket el drar det",
    description:
      "Mätningar hos RISE visar runt 2 200–2 500 kWh om året för ett välisolerat spabad. Så räknar du ut din kostnad och sänker den med lock, temperatur och tid.",
    published: "2026-11-21",
    updated: "2026-11-21",
    minutes: 6,
    tone: "sky",
    theme: "Använd mindre",
  },
  {
    slug: "sank-effektavgiften-tibber-hembatteri",
    art: "batteri",
    title: "Sänk effektavgiften med Tibber eller hembatteriets egen styrning",
    seoTitle: "Sänk effektavgiften med Tibber eller batteri",
    description:
      "Så håller du nere effekttopparna automatiskt – med Tibbers Effektkontroll för elbilen eller med peak shaving i hembatteriet från Ferroamp, Huawei eller Sungrow.",
    published: "2026-11-20",
    updated: "2026-11-20",
    minutes: 8,
    tone: "mint",
    theme: "Styr automatiskt",
  },
  {
    slug: "effektavgift-natbolag",
    related: ["sanka-huvudsakringen", "lastbalansering-och-effektvakt", "sank-effektavgiften-tibber-hembatteri"],
    art: "natet",
    title: "Effektavgift: nätbolagen som har kvar den – och hur de räknar",
    seoTitle: "Vilka nätbolag har kvar effektavgiften?",
    description:
      "Göteborg Energi, Tekniska verken, Kraftringen, Nacka Energi och fler har kvar effektavgiften för villor. Så räknar varje bolag – och vilka som har pausat den.",
    published: "2026-11-20",
    updated: "2026-11-30",
    minutes: 7,
    tone: "clay",
    theme: "Flytta i tid",
  },
  {
    slug: "tibber-pulse-i-home-assistant",
    art: "matare",
    title: "Tibber Pulse i Home Assistant: realtidsförbrukning och automationer",
    seoTitle: "Tibber Pulse i Home Assistant",
    description:
      "Så kopplar du Tibber Pulse till Home Assistant, ser grundlasten och låter automationer pausa elpatronen när huset drar mycket eller elen är dyr.",
    published: "2026-11-20",
    updated: "2026-11-20",
    minutes: 7,
    tone: "butter",
    theme: "Styr automatiskt",
  },
  {
    slug: "nord-pool-elpris-i-home-assistant",
    art: "pris",
    title: "Elpriset från Nord Pool i Home Assistant – och automationer som följer det",
    seoTitle: "Nord Pool-elpris i Home Assistant",
    description:
      "Så lägger du in spotpriset från Nord Pool i Home Assistant, räknar fram vad elen kostar med moms och låter automationer gå när elen är billig.",
    published: "2026-11-19",
    updated: "2026-11-19",
    minutes: 7,
    tone: "mint",
    theme: "Styr automatiskt",
  },
  {
    slug: "styr-varmvattenberedaren-med-shelly",
    art: "beredare",
    title: "Styr varmvattenberedaren med Shelly efter elpriset",
    description:
      "Så styr du varmvattenberedaren med ett Shelly-relä och en kontaktor – med schema, med ett elprisskript direkt i reläet eller via Home Assistant.",
    published: "2026-11-18",
    updated: "2026-11-18",
    minutes: 7,
    tone: "sky",
    theme: "Styr automatiskt",
  },
  {
    slug: "vedeldning-vad-kostar-det",
    art: "ved",
    title: "Vedeldning: vad kostar värmen per kWh – och när lönar det sig?",
    seoTitle: "Vad kostar vedeldning per kWh?",
    description:
      "Så mycket kostar en kWh värme från björkved jämfört med el och värmepump, och när det är smart att elda – särskilt när elpriset är högt.",
    published: "2026-11-17",
    updated: "2026-11-17",
    minutes: 7,
    tone: "butter",
    theme: "Använd mindre",
  },
  {
    slug: "stall-in-varmekurvan-nibe",
    art: "kurva",
    title: "Ställ in värmekurvan på NIBE-värmepumpen – sänk förbrukningen utan att frysa",
    seoTitle: "Ställ in värmekurvan på NIBE",
    description:
      "Kurvlutning eller förskjutning? Så hittar du rätt värmekurva på din NIBE-värmepump, steg för steg – och slipper värma huset mer än det behöver.",
    published: "2026-11-17",
    updated: "2026-11-17",
    minutes: 6,
    tone: "mint",
    theme: "Använd mindre",
  },
  {
    slug: "effektavgift",
    related: ["effektavgift-natbolag", "sanka-huvudsakringen", "lastbalansering-och-effektvakt"],
    art: "effekt",
    title: "Effektavgift 2026: kravet är borta – så vet du vad som gäller för dig",
    seoTitle: "Effektavgift 2026 – vad gäller nu?",
    description:
      "Kravet på effektavgift upphävdes i juni 2026. Så ser du om ditt nätbolag har kvar den – och hur du håller nere avgiften om det har det.",
    published: "2026-11-12",
    updated: "2026-11-30",
    reviewed: "2026-11-17",
    minutes: 6,
    tone: "clay",
    theme: "Flytta i tid",
  },
  {
    slug: "kvartspris",
    art: "pris",
    title: "Kvartspris på el: så fungerar det – och när det lönar sig",
    seoTitle: "Kvartspris på el – så fungerar det",
    description:
      "Sedan oktober 2025 sätts elpriset per kvart. Så skiljer sig kvartspris från timpris och rörligt månadspris, och så ser du om det lönar sig för dig.",
    published: "2026-11-12",
    updated: "2026-11-16",
    reviewed: "2026-11-17",
    minutes: 6,
    tone: "butter",
    theme: "Flytta i tid",
  },
  {
    slug: "tibber-pulse",
    art: "matare",
    title: "Tibber Pulse: så fungerar den – och behöver du en?",
    seoTitle: "Tibber Pulse – så fungerar den",
    description:
      "Tibber Pulse visar elförbrukningen i realtid och skyddar säkringen när elbilen laddar. Så väljer du rätt modell och det här kan den – med och utan Tibber.",
    published: "2026-11-12",
    updated: "2026-11-12",
    reviewed: "2026-11-17",
    minutes: 6,
    tone: "mint",
    theme: "Använd mindre",
  },
  {
    slug: "styr-bergvarmepumpen-efter-elpriset",
    art: "varmepump",
    title: "Styr bergvärmepumpen efter elpriset",
    description:
      "Så flyttar du bergvärmepumpens värme till billiga timmar med NIBE myUplink, Tibber eller Ngenic Tune – utan att det blir kallt inne.",
    published: "2026-11-12",
    updated: "2026-11-12",
    reviewed: "2026-11-17",
    minutes: 7,
    tone: "sky",
    theme: "Styr automatiskt",
  },
  {
    slug: "solceller-och-batteri",
    art: "sol",
    title: "Solceller och batteri 2026: så får du ut mest av solelen",
    seoTitle: "Solceller och batteri 2026 – lönar det sig?",
    description:
      "60-öringen är borta och grönt avdrag har ändrats. Så räknar du på solceller och batteri nu – och varför smart styrning gör störst skillnad.",
    published: "2026-11-12",
    updated: "2026-11-12",
    reviewed: "2026-11-17",
    minutes: 7,
    tone: "butter",
    theme: "Flytta i tid",
  },
  {
    slug: "sa-fungerar-tibber",
    art: "app",
    title: "Så fungerar Tibber – och allt du kan koppla in",
    description:
      "Kvartspris, appen, Pulse och Power-ups: en genomgång av hur Tibber fungerar och vilka värmepumpar, element, laddboxar och batterier som går att styra.",
    published: "2026-10-28",
    updated: "2026-10-28",
    reviewed: "2026-11-17",
    minutes: 8,
    tone: "sky",
    theme: "Flytta i tid",
  },
  {
    slug: "tibber-grid-rewards",
    art: "natet",
    title: "Tibber Grid Rewards: få betalt för att elbilen och batteriet hjälper elnätet",
    seoTitle: "Tibber Grid Rewards – så fungerar det",
    description:
      "Så fungerar Grid Rewards, vad som krävs, hur mycket det kan ge och vad det betyder för laddningen av din bil.",
    published: "2026-10-28",
    updated: "2026-10-28",
    reviewed: "2026-11-17",
    minutes: 6,
    tone: "butter",
    theme: "Flytta i tid",
  },
  {
    slug: "smart-laddning-elbil-tibber",
    art: "elbil",
    title: "Smart laddning av elbilen med Tibber",
    description:
      "Koppla bilen eller laddboxen till Tibber, ställ in avresetid och låt laddningen hamna på dygnets billigaste timmar – utan att säkringen går.",
    published: "2026-10-28",
    updated: "2026-11-12",
    reviewed: "2026-11-17",
    minutes: 7,
    tone: "mint",
    theme: "Flytta i tid",
  },
  {
    slug: "styr-varmvattenberedaren-med-kontaktor",
    art: "beredare",
    title: "Styr varmvattenberedaren efter elpriset med en kontaktor",
    seoTitle: "Styr varmvattenberedaren efter elpriset",
    description:
      "Varmvattenberedaren är en av husets största elförbrukare och perfekt att flytta i tid. Så fungerar styrning med kontaktor och smart relä.",
    published: "2026-10-28",
    updated: "2026-10-28",
    reviewed: "2026-11-17",
    minutes: 7,
    tone: "clay",
    theme: "Flytta i tid",
  },
  {
    slug: "smart-styrning-hembatteri",
    art: "batteri",
    title: "Koppla hembatteriet till smart styrning",
    description:
      "Ett batteri som bara lagrar solel står still halva året. Med smart styrning laddar det när elen är billig och tjänar pengar på att stötta elnätet.",
    published: "2026-10-28",
    updated: "2026-10-28",
    reviewed: "2026-11-17",
    minutes: 7,
    tone: "sky",
    theme: "Flytta i tid",
  },
  {
    slug: "uppkopplade-golvtermostater",
    art: "golvvarme",
    title: "Uppkopplade golvtermostater: sluta värma badrumsgolvet i onödan",
    seoTitle: "Uppkopplad golvtermostat – styr golvvärmen smart",
    description:
      "Elektrisk golvvärme går ofta dygnet runt, året om. Så byter du till en uppkopplad termostat och styr värmen efter schema och elpris.",
    published: "2026-10-28",
    updated: "2026-10-28",
    reviewed: "2026-11-17",
    minutes: 6,
    tone: "butter",
    theme: "Styr automatiskt",
  },
  {
    slug: "adax-wifi-element",
    art: "element",
    title: "Adax WiFi-element: styr elementen från mobilen och efter elpriset",
    seoTitle: "Adax WiFi-element: styr efter elpriset",
    description:
      "Så fungerar Adax WiFi-element, vad appen kan, och hur du kopplar dem till Tibber eller Home Assistant för att värma på billiga timmar.",
    published: "2026-10-28",
    updated: "2026-10-28",
    reviewed: "2026-11-17",
    minutes: 6,
    tone: "clay",
    theme: "Styr automatiskt",
  },
  {
    slug: "plejd-smart-belysning",
    art: "lampa",
    title: "Plejd: smart belysning som installeras som vanlig el",
    seoTitle: "Plejd smart belysning – så fungerar det",
    description:
      "Så fungerar Plejd, vilka produkter som finns, vad gatewayen behövs till – och hur mycket el smart belysning egentligen sparar.",
    published: "2026-10-28",
    updated: "2026-10-28",
    reviewed: "2026-11-17",
    minutes: 6,
    tone: "mint",
    theme: "Styr automatiskt",
  },
  {
    slug: "controlmyspa-spabad",
    art: "spa",
    title: "Styr spabadet med ControlMySpa – och värm vattnet när elen är billig",
    seoTitle: "ControlMySpa: styr spabadet efter elpriset",
    description:
      "Ett spabad kan dra lika mycket el som en elbil. Så använder du ControlMySpa för att schemalägga värmen och vilka vägar som finns till elprisstyrning.",
    published: "2026-10-28",
    updated: "2026-10-28",
    reviewed: "2026-11-17",
    minutes: 6,
    tone: "sky",
    theme: "Flytta i tid",
  },
  {
    slug: "flytta-elforbrukningen-till-billiga-timmar",
    art: "pris",
    title: "Så flyttar du elförbrukningen till billigare timmar",
    seoTitle: "Flytta elförbrukningen till billiga timmar",
    description:
      "Med timpris kan samma kilowattimme kosta helt olika mycket under dygnet. Så tar du vara på det – med och utan smarta prylar.",
    published: "2026-10-28",
    updated: "2026-11-12",
    reviewed: "2026-11-17",
    minutes: 7,
    tone: "butter",
    theme: "Flytta i tid",
  },
  {
    slug: "smarta-elementtermostater",
    art: "radiator",
    title: "Smarta elementtermostater: sänk värmen där ingen är",
    seoTitle: "Smarta elementtermostater – sänk värmen rum för rum",
    description:
      "En grad lägre inomhus ger ungefär fem procent lägre uppvärmningskostnad. Så får du det att hända rum för rum – utan att frysa.",
    published: "2026-10-28",
    updated: "2026-10-28",
    reviewed: "2026-11-17",
    minutes: 6,
    tone: "clay",
    theme: "Styr automatiskt",
  },
  {
    slug: "mat-din-elforbrukning",
    art: "matare",
    title: "Mät först: så hittar du det som drar mest el i huset",
    seoTitle: "Mät elförbrukningen och hitta eltjuvarna",
    description:
      "Elmätarens HAN-port, smarta uttag och ett enkelt nattest visar var elen tar vägen – innan du lägger pengar på åtgärder.",
    published: "2026-10-28",
    updated: "2026-10-28",
    reviewed: "2026-11-17",
    minutes: 6,
    tone: "mint",
    theme: "Använd mindre",
  },
];

export function guide(slug: string): GuideMeta {
  const g = GUIDES.find((g) => g.slug === slug);
  if (!g) throw new Error(`Okänd guide: ${slug}`);
  return g;
}

export const TONE: Record<GuideMeta["tone"], string> = {
  // Korten är vita med ram i den tekniska designen; tonen syns som en tunn färgad list överst.
  mint: "bg-white border-t-[6px] border-t-[#16213a]",
  sky: "bg-white border-t-[6px] border-t-[#a9bde3]",
  butter: "bg-white border-t-[6px] border-t-[#ffb21f]",
  clay: "bg-white border-t-[6px] border-t-[#ff5a1f]",
};

/** Andra guider att läsa härnäst: först de med samma tema, sedan övriga. */
export function relatedGuides(slug: string, count = 3): GuideMeta[] {
  const current = guide(slug);
  const picked = (current.related ?? []).map((s) => GUIDES.find((g) => g.slug === s)).filter((g): g is GuideMeta => !!g);
  const others = GUIDES.filter((g) => g.slug !== slug && !picked.includes(g));
  return [
    ...picked,
    ...others.filter((g) => g.theme === current.theme),
    ...others.filter((g) => g.theme !== current.theme),
  ].slice(0, count);
}
