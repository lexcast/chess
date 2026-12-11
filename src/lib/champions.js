export const sorts = ["ORDER", "NAME", "TITLES", "ELO"];

export const lineages = ["LINEAL", "FIDE"];

/** Lowercase and strip accents/diacritics: "Lékó" -> "leko". */
export const normalize = (text) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** Full name as usually written; `name` overrides it when the card lines read differently. */
export const fullName = (champion) =>
  champion.name ?? [champion.first, champion.last].filter(Boolean).join(" ");

/** The name a champion goes by in lists ("Ding", not "Liren"). */
export const shortName = (champion) => champion.short ?? champion.last;

/** Turns the champions map into a list, each champion carrying its own id. */
export const toList = (champions) =>
  Object.entries(champions).map(([id, champion]) => ({ ...champion, id }));

/**
 * Lineal champions carry their number in the line that runs from Steinitz to today
 * (Kasparov and Kramnik through the PCA/Classical split). FIDE champions are the ones
 * who only held FIDE's title during the 1993-2006 split.
 */
export const lineage = (champion) => (champion.number ? "LINEAL" : "FIDE");

export const firstYear = (champion) => champion.titles[0].year;

export const titleCount = (champion) => champion.titles.length;

/** Different players beaten in a match for the title: no tournaments, forfeits or drawn defences. */
export const rivalsBeaten = (champion) =>
  new Set(
    champion.titles
      .filter((t) => !t.tournament && !t.forfeit && !t.drawn)
      .map((t) => t.vs),
  ).size;

/** The champions of the same line (lineal or FIDE), in the order they first won. */
export const lineOf = (champion, list) =>
  list
    .filter((c) => lineage(c) === lineage(champion))
    .sort((a, b) => firstYear(a) - firstYear(b));

/** "1st", "2nd", "3rd", "11th", "19th". */
export const ordinal = (n) => {
  const tens = n % 100;
  if (tens >= 11 && tens <= 13) return `${n}th`;
  return `${n}${{ 1: "st", 2: "nd", 3: "rd" }[n % 10] ?? "th"}`;
};

const matchesSearch = (champion, search) => {
  const query = normalize(search.trim());
  if (!query) return true;

  return (
    champion.id.includes(query.replace(/\s+/g, "")) ||
    normalize(fullName(champion)).includes(query) ||
    champion.titles.some((t) => normalize(t.vsFull).includes(query))
  );
};

export const filterChampions = (list, { search = "", country, line } = {}) =>
  list.filter(
    (champion) =>
      (!country || champion.country === country) &&
      (!line || lineage(champion) === line) &&
      matchesSearch(champion, search),
  );

const compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

const sortKeys = {
  // Chronological: the year of each champion's first title.
  ORDER: (c) => firstYear(c),
  NAME: (c) => normalize(shortName(c)),
  // Most first.
  TITLES: (c) => -titleCount(c),
  ELO: (c) => -(c.elo ?? 0),
};

const byOrder = (a, b) =>
  compare(firstYear(a), firstYear(b)) ||
  compare(a.number ?? 99, b.number ?? 99) ||
  compare(a.id, b.id);

export const sortChampions = (list, sort = "ORDER", descending = false) => {
  const key = sortKeys[sort] ?? sortKeys.ORDER;
  const sorted = [...list].sort(
    (a, b) => compare(key(a), key(b)) || byOrder(a, b),
  );

  return descending ? sorted.reverse() : sorted;
};

/** Countries the champions won for, sorted by name. */
export const countriesOf = (champions, countries) =>
  [...new Set(Object.values(champions).map((c) => c.country))].sort((a, b) =>
    compare(countries[a].name, countries[b].name),
  );

/** Small deterministic PRNG so every card keeps the same pattern between renders. */
export const seeded = (text) => {
  let h = 2166136261;
  for (const char of text) {
    h ^= char.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
