// Ämnessidor som samlar guider, tester och produkter kring ett tema.
export interface Topic {
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string[];
  guides: string[];
  tests: string[];
  categories: string[];
}

export const TOPICS: Topic[] = [
  {
    slug: "tibber",
    name: "Tibber",
    title: "Allt om Tibber",
    description:
      "Guider och tester om Tibber: elavtalet, Tibber Pulse, smart laddning av elbilen, Grid Rewards och vilka prylar du kan styra från appen.",
    intro: [
      "Tibber är en elhandlare som säljer el till inköpspris per kvart mot en fast månadsavgift, och vars app kan styra en hel del av det som drar el i huset: elbilens laddning, värmepumpen, elementen och hembatteriet.",
      "Här har vi samlat allt vi har skrivit om Tibber. Börja med hur Tibber fungerar om du funderar på att byta elavtal. Har du redan Tibber hittar du guiderna om Pulse, Smartladdning och Grid Rewards nedan – och tester av prylar som Martin styr via Tibber-appen hemma.",
    ],
    guides: ["sa-fungerar-tibber", "tibber-pulse", "aktivera-han-porten", "tibber-pulse-i-home-assistant", "smart-laddning-elbil-tibber", "valj-laddbox", "basta-laddboxen-jamforelse", "tibber-grid-rewards", "sank-effektavgiften-tibber-hembatteri", "adax-wifi-element", "smart-styrning-hembatteri"],
    tests: ["adax-neo-wifi", "sensibo-sky"],
    categories: ["energimatare", "varmepumpsstyrning", "elelement"],
  },
  {
    slug: "varme",
    name: "Värme och värmepumpar",
    title: "Värme och värmepumpar",
    description:
      "Så sänker du kostnaden för uppvärmningen: styr värmepumpen efter elpriset, sänk temperaturen rum för rum och välj rätt termostat för element och golvvärme.",
    intro: [
      "I de flesta villor går den största delen av elen till uppvärmning och varmvatten. Det är också där det finns mest att vinna. Enligt Energimyndigheten minskar energin för uppvärmning med ungefär fem procent för varje grad du sänker inomhus.",
      "Guiderna här handlar om två saker: att använda mindre värme där den inte behövs, och att flytta värmen till billiga timmar. Huset håller värmen i flera timmar, så en värmepump, elelement eller golvvärme kan ofta vila under de dyraste timmarna utan att du märker det.",
    ],
    guides: [
      "franluftsvarmepump-drar-mycket-el",
      "vattenburen-golvvarme-sank-forbrukningen",
      "sanka-temperaturen-i-spabadet",
      "luft-luft-varmepump-pa-vintern",
      "bergvarme-eller-luft-vatten",
      "byta-elpanna-mot-varmepump",
      "stall-in-varmekurvan-nibe",
      "stall-in-varmekurvan-thermia",
      "stall-in-varmekurvan-ivt",
      "stall-in-varmekurvan-ctc",
      "stall-in-varmekurvan-bosch-compress",
      "stall-in-varmekurvan-vaillant",
      "stall-in-varmekurvan-samsung-ehs",
      "stall-in-varmekurvan-lg-therma-v",
      "stall-in-varmekurvan-toshiba-estia",
      "stall-in-varmekurvan-daikin-altherma",
      "stall-in-varmekurvan-panasonic-aquarea",
      "stall-in-varmekurvan-mitsubishi-ecodan",
      "nibe-s735-f750-installningar",
      "nibe-larm-och-felkoder",
      "thermia-ivt-larm-och-felkoder",
      "elpatron-gar-hela-tiden",
      "ackumulatortank-elpatron-elpris",
      "avfrostning-varmepump",
      "rengora-luftvarmepump",
      "installningar-luftvarmepump-mitsubishi-panasonic-daikin",
      "nattsankning-lonar-det-sig",
      "vilket-elelement-drar-minst-el",
      "termostat-element-siffror",
      "tata-fonster-och-dorrar-mot-drag",
      "byta-fonster-lonar-det-sig",
      "tillaggsisolera-vinden",
      "ftx-ventilation-villa",
      "energideklaration-villa",
      "golvvarme-badrum-kostnad",
      "styr-bergvarmepumpen-efter-elpriset",
      "smarta-elementtermostater",
      "vedeldning-vad-kostar-det",
      "adax-wifi-element",
      "uppkopplade-golvtermostater",
      "styr-varmvattenberedaren-med-kontaktor",
      "styr-varmvattenberedaren-med-shelly",
      "spara-el-varmvattenberedare",
      "varmepumpsberedare-lonar-det-sig",
      "controlmyspa-spabad",
      "spabad-elkostnad",
      "bastu-elkostnad",
      "poolpump-poolvarme-elpris",
    ],
    tests: ["sensibo-sky", "adax-neo-wifi", "plejd-golvtermostat-och-rela", "controlmyspa"],
    categories: ["varmepumpsstyrning", "elementtermostater", "golvtermostater", "elelement", "temperaturgivare", "smarta-relaer"],
  },
  {
    slug: "elavtal-och-elnat",
    name: "Elavtal och elnät",
    title: "Elavtal, elnät och elpris",
    description:
      "Kvartspris, timpris eller månadspris? Effektavgift eller inte? Så fungerar elavtalet och elnätsavgiften – och hur du får ut mest av billiga timmar.",
    intro: [
      "Elräkningen består av två delar: elhandeln, där du väljer avtal själv, och elnätet, där du har det nätbolag som äger ledningarna där du bor. Båda har ändrats de senaste åren. Sedan oktober 2025 sätts elpriset per kvart, och 2026 stoppades kravet på att alla nätbolag ska ha effektavgift.",
      "Guiderna här förklarar vad som gäller nu och vad det betyder för dig som villaägare – från valet mellan kvartspris och månadspris till hur solelen räknas när 60-öringen är borta.",
    ],
    guides: ["smart-elstyrning-villa", "varfor-ar-elrakningen-sa-hog", "normal-elforbrukning-villa", "hogt-elpris-sank-elrakningen", "hogkostnadsskydd-el", "fast-eller-rorligt-elpris", "elomraden-se1-se4", "kvartspris", "effektavgift", "sanka-huvudsakringen", "lastbalansering-och-effektvakt", "effektavgift-natbolag", "sank-effektavgiften-tibber-hembatteri", "flytta-elforbrukningen-till-billiga-timmar", "solceller-och-batteri", "stodtjanster-hushall", "natavgift-solceller-2027", "inmatningsavgift-natbolag-2027", "salja-solel-2027", "anvand-solelen-sjalv", "solceller-och-batteri-jamforelse", "sno-pa-solceller", "sa-fungerar-tibber", "mat-din-elforbrukning", "elskatt-2026-2027", "hur-mycket-av-elrakningen-ar-skatt", "sankt-elskatt-norra-sverige", "elstod-2027", "elstod-december-2026", "elpris-imorgon", "vad-drar-mest-el-hemma", "vad-kostar-en-dusch-och-en-tvatt", "byta-gammal-frys-eller-kyl", "standby-forbrukning", "torktumlare-varmepump-eller-kondens"],
    tests: [],
    categories: ["energimatare"],
  },
  {
    slug: "smarta-hem",
    name: "Smarta hem",
    title: "Smarta hem som sänker elräkningen",
    description:
      "Home Assistant, Plejd, smarta uttag och reläer: så bygger du ett smart hem som styr elen efter priset och visar vad som drar mest.",
    intro: [
      "Ett smart hem gör två saker för elräkningen: det visar var elen tar vägen, och det låter saker gå när elen är billig utan att du behöver tänka på det. Du kan börja litet med ett smart uttag med energimätning, eller bygga ett helt system med Home Assistant eller Plejd.",
      "Här har vi samlat guider och tester om smarta hem-system och prylarna som kopplas till dem. Martin har styrt sitt hus med Home Assistant i flera år, och testerna beskriver hur det fungerar i vardagen.",
    ],
    guides: [
      "smarta-lampor-standby",
      "smart-elstyrning-villa",
      "home-assistant-for-elstyrning",
      "aktivera-han-porten",
      "zigbee-z-wave-thread-matter",
      "smarta-vattenmatare",
      "lastbalansering-och-effektvakt",
      "ladda-elbilen-smart-utan-tibber",
      "vehicle-to-home-elbil",
      "elbil-i-kyla",
      "nord-pool-elpris-i-home-assistant",
      "tibber-pulse-i-home-assistant",
      "flytta-elforbrukningen-till-billiga-timmar",
      "mat-din-elforbrukning",
      "plejd-smart-belysning",
      "styr-varmvattenberedaren-med-kontaktor",
      "styr-varmvattenberedaren-med-shelly",
      "shelly-elpris-utan-home-assistant",
      "motorvarmare-styr-smart",
      "uppkopplade-golvtermostater",
      "smart-styrning-hembatteri",
      "stodtjanster-hushall",
      "fusionsolar-blir-energyorb",
    ],
    tests: ["home-assistant", "plejd-golvtermostat-och-rela", "controlmyspa"],
    categories: ["hubbar-for-smarta-hem", "smarta-uttag", "smarta-relaer", "energimatare", "temperaturgivare", "vattenmatare-och-lackagelarm"],
  },
  {
    slug: "elbil-och-laddning",
    name: "Elbil och laddning",
    title: "Ladda elbilen billigt och säkert hemma",
    description:
      "Välj laddbox, ladda på dygnets billigaste timmar och undvik att huvudsäkringen löser ut. Guider om smart laddning, lastbalansering och elbilen på vintern.",
    intro: [
      "En elbil som laddas hemma är ofta husets största enskilda förbrukare efter värmen. Samtidigt är den lätt att flytta: bilen står still på natten, och det spelar sällan någon roll om laddningen sker klockan sex på kvällen eller klockan tre på natten. Med ett elavtal med kvarts- eller timpris betalar du då dygnets lägsta pris.",
      "Guiderna här tar dig från valet av laddbox till smart laddning med eller utan Tibber, lastbalansering mot huvudsäkringen och vad kylan gör med räckvidden. Installation av laddbox ska alltid göras av ett registrerat elinstallationsföretag, och då kan grönt avdrag ge 50 procent på arbete och material.",
    ],
    guides: [
      "valj-laddbox",
      "basta-laddboxen-jamforelse",
      "smart-laddning-elbil-tibber",
      "ladda-elbilen-smart-utan-tibber",
      "easee-zaptec-lampor-och-omstart",
      "lastbalansering-och-effektvakt",
      "sanka-huvudsakringen",
      "elbil-i-kyla",
      "motorvarmare-styr-smart",
      "vehicle-to-home-elbil",
      "kvartspris",
    ],
    tests: [],
    categories: ["energimatare"],
  },
  {
    slug: "solceller-och-batteri",
    name: "Solceller och batteri",
    title: "Solceller och hembatteri i villan",
    description:
      "Vad solelen är värd 2027, när ett hembatteri lönar sig och hur du använder mer av solelen själv. Med nätbolagens nya avgifter och jämförelser av paneler och batterier.",
    intro: [
      "Solceller och hembatteri har blivit en annan kalkyl. Skattereduktionen på 60 öre per såld kWh gäller inte el som matas in från 2026, och från 1 januari 2027 får nätbolagen ta betalt för el som matas in. En kilowattimme du använder själv är därför värd mer än en du säljer.",
      "Här har vi samlat guiderna om hur mycket solelen ger, hur du styr batteriet efter elpriset, vad nätbolagen tar för inmatningen och hur du flyttar förbrukningen till soltimmarna. Jämför paneler, batterier och laddboxar sida vid sida på sidan för solceller, batteri och laddbox.",
    ],
    guides: [
      "solceller-och-batteri",
      "solceller-och-batteri-jamforelse",
      "smart-styrning-hembatteri",
      "sank-effektavgiften-tibber-hembatteri",
      "anvand-solelen-sjalv",
      "salja-solel-2027",
      "natavgift-solceller-2027",
      "inmatningsavgift-natbolag-2027",
      "stodtjanster-hushall",
      "sno-pa-solceller",
      "fusionsolar-blir-energyorb",
      "vehicle-to-home-elbil",
    ],
    tests: [],
    categories: ["energimatare"],
  },
];

export const topic = (slug: string) => TOPICS.find((t) => t.slug === slug);
export const topicsForGuide = (slug: string) => TOPICS.filter((t) => t.guides.includes(slug));
