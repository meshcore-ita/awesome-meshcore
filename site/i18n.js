// Interface language: ?lang=it|en, then the last choice, then the browser languages.
const supported = ["en", "it"];
const requested = new URLSearchParams(location.search).get("lang");
if (supported.includes(requested)) localStorage.setItem("lang", requested);
const stored = localStorage.getItem("lang");
export const lang = supported.includes(requested) ? requested
  : supported.includes(stored) ? stored
  : navigator.languages.some(code => code.toLowerCase().startsWith("it")) ? "it" : "en";

const it = {
  title: "Awesome MeshCore",
  lede: "Client, firmware, strumenti, hardware, guide e community per {link}, la messaggistica testuale cifrata su reti mesh LoRa off-grid.",
  contribute: "Aggiungi un progetto ↗",
  searchPlaceholder: "Cerca progetti…",
  searchLabel: "Cerca progetti",
  category: "Categoria",
  group: "Gruppo",
  sortBy: "Ordina per",
  stars: "Stelle",
  name: "Nome",
  all: "Tutte",
  allGroups: "Tutti",
  loading: "Caricamento progetti…",
  starNote: "Questa build non ha il conteggio delle stelle. Ricostruiscila con {code} per scaricarle.",
  summary: "Riepilogo del catalogo",
  projectsStat: "Progetti",
  categoriesStat: "Categorie",
  countriesStat: "Paesi",
  openSourceStat: "Open source",
  status: "{count} di {total} progetti",
  noMatch: "Nessun progetto corrisponde. Prova un'altra ricerca o un altro filtro.",
  loadError: "Impossibile caricare il catalogo. Esegui la build e servi la cartella dist via HTTP.",
  closedSource: "Closed source",
  closedSourceTitle: "Proprietario: il codice sorgente non è pubblicato.",
  activeActivity: "Aggiornato negli ultimi 30 giorni.",
  quietActivity: "Ultimo aggiornamento 31–90 giorni fa.",
  dormantActivity: "Ultimo aggiornamento più di 90 giorni fa.",
  archivedActivity: "Questo repository è archiviato.",
  starsTitle: "{count} stelle su GitHub",
  starsLabel: "Stelle GitHub:",
  repository: "Repository",
  website: "Sito",
  preview: "Anteprima di {name}",
  screenshot: "Screenshot di {name}",
  closePreview: "Chiudi anteprima",
  translated: "Descrizioni tradotte automaticamente dall'inglese.",
  footer: "Curato da {ita} · {source} · CC0",
  source: "Sorgente",
  switchLanguage: "English",
  switchLanguageTitle: "Switch to English",
};

const en = {
  title: "Awesome MeshCore",
  lede: "Explore clients, firmware, tools, hardware, guides and communities for {link}, secure text messaging over off-grid LoRa mesh radio.",
  contribute: "Add a project ↗",
  searchPlaceholder: "Search projects…",
  searchLabel: "Search projects",
  category: "Category",
  group: "Group",
  sortBy: "Sort by",
  stars: "Stars",
  name: "Name",
  all: "All",
  allGroups: "All",
  loading: "Loading projects…",
  starNote: "No star counts in this build. Rebuild with {code} to fetch them.",
  summary: "Catalog summary",
  projectsStat: "Projects",
  categoriesStat: "Categories",
  countriesStat: "Countries",
  openSourceStat: "Open source",
  status: "{count} of {total} projects",
  noMatch: "No projects match. Try a different search or filter.",
  loadError: "Could not load the catalog. Build it and serve the dist directory over HTTP.",
  closedSource: "Closed source",
  closedSourceTitle: "Proprietary: source code is not published.",
  activeActivity: "Updated in the last 30 days.",
  quietActivity: "Last updated 31–90 days ago.",
  dormantActivity: "Last updated more than 90 days ago.",
  archivedActivity: "This repository is archived.",
  starsTitle: "{count} GitHub stars",
  starsLabel: "GitHub stars:",
  repository: "Repository",
  website: "Website",
  preview: "Preview {name}",
  screenshot: "{name} screenshot",
  closePreview: "Close preview",
  translated: "",
  footer: "Maintained by {ita} · {source} · CC0",
  source: "Source",
  switchLanguage: "Italiano",
  switchLanguageTitle: "Passa all'italiano",
};

// Category and group names stay English in data and URLs; only their labels change.
const labelsIt = {
  "Official Resources": "Risorse ufficiali",
  "Clients": "Client",
  "Libraries and SDKs": "Librerie e SDK",
  "Integrations and Bots": "Integrazioni e bot",
  "Self-Hosted Dashboards": "Dashboard self-hosted",
  "Packet Analysis": "Analisi dei pacchetti",
  "Utilities": "Utilità",
  "Firmware and Flashing": "Firmware e flashing",
  "Hardware": "Hardware",
  "Maps and Diagnostics": "Mappe e diagnostica",
  "Guides and Learning": "Guide e formazione",
  "Communities": "Community",
  "Social Media": "Social media",
  "Cross-Platform": "Multipiattaforma",
  "iOS and Apple": "iOS e Apple",
  "Other Platforms": "Altre piattaforme",
  "Forks and Custom Firmware": "Fork e firmware personalizzati",
  "Flashing and Updating": "Flashing e aggiornamento",
  "Supported Devices": "Dispositivi supportati",
  "Pre-built Devices": "Dispositivi pronti",
  "DIY Builds": "Autocostruzione",
  "Enclosures and Mounts": "Custodie e supporti",
  "Maps": "Mappe",
  "Diagnostics and Dashboards": "Diagnostica e dashboard",
  "RF Planning": "Pianificazione RF",
  "Virtual": "Online",
  "Argentina": "Argentina",
  "Australia": "Australia",
  "Austria": "Austria",
  "Belarus": "Bielorussia",
  "Belgium": "Belgio",
  "Brazil": "Brasile",
  "Bulgaria": "Bulgaria",
  "Canada": "Canada",
  "Chile": "Cile",
  "Czech Republic": "Repubblica Ceca",
  "Denmark": "Danimarca",
  "Estonia": "Estonia",
  "Europe": "Europa",
  "Finland": "Finlandia",
  "France": "Francia",
  "Germany": "Germania",
  "Greece": "Grecia",
  "Hungary": "Ungheria",
  "India": "India",
  "Ireland": "Irlanda",
  "Israel": "Israele",
  "Italy": "Italia",
  "Kazakhstan": "Kazakistan",
  "Latvia": "Lettonia",
  "Lithuania": "Lituania",
  "Luxembourg": "Lussemburgo",
  "Netherlands": "Paesi Bassi",
  "New Zealand": "Nuova Zelanda",
  "Norway": "Norvegia",
  "Poland": "Polonia",
  "Portugal": "Portogallo",
  "Romania": "Romania",
  "Russia": "Russia",
  "Serbia": "Serbia",
  "Slovakia": "Slovacchia",
  "Slovenia": "Slovenia",
  "South Africa": "Sudafrica",
  "Spain": "Spagna",
  "Sweden": "Svezia",
  "Switzerland": "Svizzera",
  "Ukraine": "Ucraina",
  "United Kingdom": "Regno Unito",
  "United States": "Stati Uniti",
};

const strings = lang === "it" ? it : en;

export function t(key, values = {}) {
  return strings[key].replace(/\{(\w+)\}/g, (_, name) => values[name]);
}

// Fill `element` with a string whose {placeholders} are DOM nodes.
export function fill(element, key, nodes) {
  element.replaceChildren(...strings[key].split(/\{(\w+)\}/).map((part, index) => index % 2 ? nodes[part] : part));
}

export function label(name) {
  return lang === "it" ? labelsIt[name] ?? name : name;
}

export function description(project) {
  return lang === "it" ? project.description_it ?? project.description : project.description;
}
