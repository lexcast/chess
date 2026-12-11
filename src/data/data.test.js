import { describe, expect, it } from "vitest";
import { champions, countries } from ".";
import { hasFlag } from "../components/Flag";

const hex = /^#[0-9a-f]{6}$/i;

// Each check returns a list of problems so a failing test lists them all at once.
const each = (map, check) =>
  Object.entries(map).flatMap(([id, item]) => check(id, item));

describe("champions.json", () => {
  it("has well-formed champions", () => {
    expect(
      each(champions, (id, c) => {
        const errors = [];
        if (!/^[a-z0-9]+$/.test(id)) errors.push(`${id}: bad id`);
        if (!c.last?.trim()) errors.push(`${id}: missing last name`);
        if (typeof c.first !== "string") errors.push(`${id}: missing first`);
        if (typeof c.gm !== "boolean") errors.push(`${id}: bad gm`);
        if (c.elo !== null && !(c.elo > 2000 && c.elo < 3000))
          errors.push(`${id}: bad elo`);
        if (!countries[c.country]) errors.push(`${id}: unknown ${c.country}`);
        if (!c.titles?.length) errors.push(`${id}: no titles`);
        return errors;
      }),
    ).toEqual([]);
  });

  it("lists titles in order, each with a year, rival and place", () => {
    expect(
      each(champions, (id, c) =>
        c.titles.flatMap((t, i) => {
          const errors = [];
          if (!Number.isInteger(t.year)) errors.push(`${id}: bad year`);
          if (i && t.year < c.titles[i - 1].year)
            errors.push(`${id}: ${t.year} out of order`);
          if (!t.vs || !t.vsFull || !t.place)
            errors.push(`${id} ${t.year}: missing rival or place`);
          if (t.line && !["FIDE", "PCA", "Classical"].includes(t.line))
            errors.push(`${id} ${t.year}: bad line ${t.line}`);
          return errors;
        }),
      ),
    ).toEqual([]);
  });

  it("numbers the lineal champions 1 to N with no gaps, in order", () => {
    const lineal = Object.values(champions)
      .filter((c) => c.number)
      .sort((a, b) => a.number - b.number);
    expect(lineal.map((c) => c.number)).toEqual(lineal.map((_, i) => i + 1));
    const years = lineal.map((c) => c.titles[0].year);
    expect(years).toEqual([...years].sort((a, b) => a - b));
  });

  it("only gives an ELO to champions active after FIDE's first list (1971)", () => {
    expect(
      each(champions, (id, c) =>
        c.elo === null && c.titles.at(-1).year > 1960
          ? [`${id}: missing elo`]
          : [],
      ),
    ).toEqual([]);
  });
});

describe("venues and quotes", () => {
  it("gives every match a venue (forfeits aside) and every quote a source", () => {
    expect(
      each(champions, (id, c) => {
        const errors = c.titles
          .filter((t) => !t.forfeit && !t.venue)
          .map((t) => `${id} ${t.year}: no venue`);
        if (c.quote && !(c.quote.text && c.quote.source))
          errors.push(`${id}: quote without text or source`);
        return errors;
      }),
    ).toEqual([]);
  });
});

describe("countries.json", () => {
  it("has a name, palette and drawn flag for every country", () => {
    expect(
      each(countries, (id, c) => {
        const errors = [];
        if (!c.name) errors.push(`${id}: missing name`);
        if (!hex.test(c.base)) errors.push(`${id}: bad base`);
        if (c.colors?.length !== 3 || !c.colors.every((x) => hex.test(x)))
          errors.push(`${id}: bad colors`);
        if (!hasFlag(id)) errors.push(`${id}: no flag drawing`);
        return errors;
      }),
    ).toEqual([]);
  });
});
