import { describe, expect, it } from "vitest";
import {
  countriesOf,
  filterChampions,
  fullName,
  lineage,
  lineOf,
  normalize,
  ordinal,
  rivalsBeaten,
  seeded,
  shortName,
  sortChampions,
  toList,
} from "./champions";

const champions = toList({
  carlsen: {
    first: "Magnus",
    last: "Carlsen",
    country: "norway",
    number: 16,
    elo: 2882,
    titles: [
      { year: 2013, vs: "Anand", vsFull: "Viswanathan Anand" },
      { year: 2014, vs: "Anand", vsFull: "Viswanathan Anand" },
    ],
  },
  ding: {
    first: "",
    last: "Ding Liren",
    short: "Ding",
    country: "china",
    number: 17,
    elo: 2816,
    titles: [
      { year: 2023, vs: "Nepomniachtchi", vsFull: "Ian Nepomniachtchi" },
    ],
  },
  lasker: {
    first: "Emanuel",
    last: "Lasker",
    country: "german_empire",
    number: 2,
    elo: null,
    titles: [
      { year: 1894, vs: "Steinitz", vsFull: "Wilhelm Steinitz" },
      { year: 1897, vs: "Steinitz", vsFull: "Wilhelm Steinitz" },
      { year: 1907, vs: "Marshall", vsFull: "Frank Marshall" },
    ],
  },
  topalov: {
    first: "Veselin",
    last: "Topalov",
    country: "bulgaria",
    elo: 2816,
    titles: [{ year: 2005, vs: "Tournament", vsFull: "Anand, Svidler" }],
  },
});

const ids = (list) => list.map((c) => c.id);

describe("names", () => {
  it("joins names and skips an empty first name", () => {
    expect(fullName(champions[0])).toBe("Magnus Carlsen");
    expect(fullName(champions[1])).toBe("Ding Liren");
  });

  it("uses the short name when there is one", () => {
    expect(shortName(champions[1])).toBe("Ding");
    expect(shortName(champions[0])).toBe("Carlsen");
  });

  it("normalizes accents", () => {
    expect(normalize("Lékó")).toBe("leko");
  });

  it("writes ordinals", () => {
    expect([1, 2, 3, 4, 11, 12, 13, 19, 21].map(ordinal)).toEqual([
      "1st",
      "2nd",
      "3rd",
      "4th",
      "11th",
      "12th",
      "13th",
      "19th",
      "21st",
    ]);
  });
});

describe("lineage", () => {
  it("tells lineal from FIDE-only champions", () => {
    expect(lineage(champions[0])).toBe("LINEAL");
    expect(lineage(champions[3])).toBe("FIDE");
  });
});

describe("filterChampions", () => {
  it("searches names and rivals, ignoring case and accents", () => {
    expect(ids(filterChampions(champions, { search: "CARLSEN" }))).toEqual([
      "carlsen",
    ]);
    expect(ids(filterChampions(champions, { search: "marshall" }))).toEqual([
      "lasker",
    ]);
  });

  it("filters by country and title line", () => {
    expect(ids(filterChampions(champions, { country: "china" }))).toEqual([
      "ding",
    ]);
    expect(ids(filterChampions(champions, { line: "FIDE" }))).toEqual([
      "topalov",
    ]);
  });
});

describe("sortChampions", () => {
  it("sorts chronologically by first title", () => {
    expect(ids(sortChampions(champions))).toEqual([
      "lasker",
      "topalov",
      "carlsen",
      "ding",
    ]);
  });

  it("sorts by name, titles and elo", () => {
    expect(ids(sortChampions(champions, "NAME"))).toEqual([
      "carlsen",
      "ding",
      "lasker",
      "topalov",
    ]);
    expect(ids(sortChampions(champions, "TITLES"))).toEqual([
      "lasker",
      "carlsen",
      "topalov",
      "ding",
    ]);
    expect(ids(sortChampions(champions, "ELO"))).toEqual([
      "carlsen",
      "topalov",
      "ding",
      "lasker",
    ]);
  });

  it("reverses when descending and leaves its input alone", () => {
    const copy = [...champions];
    expect(ids(sortChampions(champions, "ORDER", true))[0]).toBe("ding");
    expect(champions).toEqual(copy);
  });
});

describe("helpers", () => {
  it("lists countries sorted by name", () => {
    expect(
      countriesOf(
        {
          a: { country: "usa" },
          b: { country: "cuba" },
          c: { country: "usa" },
        },
        { usa: { name: "United States" }, cuba: { name: "Cuba" } },
      ),
    ).toEqual(["cuba", "usa"]);
  });

  it("makes repeatable random sequences per seed", () => {
    const a = seeded("carlsen");
    const b = seeded("carlsen");
    const c = seeded("kasparov");
    const first = [a(), a(), a()];
    expect([b(), b(), b()]).toEqual(first);
    expect(c()).not.toBe(first[0]);
    expect(first.every((n) => n >= 0 && n < 1)).toBe(true);
  });

  it("counts the different rivals beaten in title matches", () => {
    const lasker = {
      titles: [
        { vs: "Steinitz" },
        { vs: "Steinitz" },
        { vs: "Schlechter", drawn: true },
        { vs: "Tournament", tournament: true },
        { vs: "Fischer", forfeit: true },
        { vs: "Janowski" },
      ],
    };
    expect(rivalsBeaten(lasker)).toBe(2);
  });

  it("lists the champions of the same line in the order they first won", () => {
    const list = [
      { id: "b", number: 2, titles: [{ year: 1900 }] },
      { id: "f", titles: [{ year: 1999 }] },
      { id: "a", number: 1, titles: [{ year: 1886 }] },
    ];
    expect(lineOf(list[0], list).map((c) => c.id)).toEqual(["a", "b"]);
    expect(lineOf(list[1], list).map((c) => c.id)).toEqual(["f"]);
  });
});
