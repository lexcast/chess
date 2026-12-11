import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { champions } from "../data";

const total = Object.keys(champions).length;
const cards = () => screen.queryAllByRole("article");
const cardNames = () => cards().map((card) => card.getAttribute("aria-label"));

const setup = () => {
  const user = userEvent.setup();
  render(<App />);
  return {
    user,
    search: screen.getByRole("searchbox", { name: "Search champions" }),
  };
};

describe("App", () => {
  it("renders every champion in chronological order", () => {
    setup();

    expect(cards()).toHaveLength(total);
    expect(screen.getByText(`${total} champions`)).toBeInTheDocument();
    expect(cardNames().slice(0, 3)).toEqual([
      "Wilhelm Steinitz",
      "Emanuel Lasker",
      "José Raúl Capablanca",
    ]);
    expect(cardNames().at(-1)).toBe("Javokhir Sindarov");
  });

  it("shows every title with its year, rival and venue", () => {
    const { user, search } = setup();
    return user.type(search, "carlsen").then(() => {
      const card = screen.getByRole("article", { name: "Magnus Carlsen" });
      const titles = within(card).getByRole("list", {
        name: "World Championships",
      });
      expect(
        within(titles)
          .getAllByRole("listitem")
          .map((li) => li.textContent),
      ).toEqual([
        "2013vs AnandChennai",
        "2014vs AnandSochi",
        "2016vs KarjakinNew York",
        "2018vs CaruanaLondon",
        "2021vs NepomniachtchiDubai",
      ]);
      expect(within(card).getByText("ELO 2882")).toBeInTheDocument();
      expect(within(card).getByText("GM")).toBeInTheDocument();
      expect(
        within(card).getByLabelText("16th World Champion"),
      ).toBeInTheDocument();
    });
  });

  it("marks champions without an official rating as pre-Elo", async () => {
    const { user, search } = setup();
    await user.type(search, "lasker");
    const card = screen.getByRole("article", { name: "Emanuel Lasker" });
    expect(within(card).getByText("PRE-ELO")).toBeInTheDocument();
    expect(within(card).queryByText("GM")).not.toBeInTheDocument();
  });

  it("searches rivals too and clears with Escape", async () => {
    const { user, search } = setup();

    await user.type(search, "korchnoi");
    expect(cardNames()).toEqual(["Anatoly Karpov"]);

    await user.keyboard("{Escape}");
    expect(cards()).toHaveLength(total);
  });

  it("filters by nationality", async () => {
    const { user } = setup();
    const nationality = screen.getByRole("navigation", { name: "Nationality" });

    await user.click(
      within(nationality).getByRole("button", { name: "India" }),
    );
    expect(cardNames()).toEqual(["Viswanathan Anand", "Gukesh Dommaraju"]);
  });

  it("separates the FIDE champions of the 1993-2006 split", async () => {
    const { user } = setup();

    await user.click(screen.getByRole("button", { name: "FIDE 1993–2006" }));
    expect(cardNames()).toEqual([
      "Alexander Khalifman",
      "Ruslan Ponomariov",
      "Rustam Kasimdzhanov",
      "Veselin Topalov",
    ]);

    await user.click(screen.getByRole("button", { name: "Lineal" }));
    expect(cards()).toHaveLength(19);
  });

  it("sorts by titles and by elo", async () => {
    const { user } = setup();

    await user.click(screen.getByRole("button", { name: "ELO" }));
    expect(cardNames()[0]).toBe("Magnus Carlsen");

    await user.click(screen.getByRole("button", { name: "TITLES" }));
    expect(cardNames().slice(0, 3)).toEqual([
      "Emanuel Lasker",
      "Anatoly Karpov",
      "Garry Kasparov",
    ]);
  });

  it("shows an empty state that resets the filters", async () => {
    const { user, search } = setup();

    await user.type(search, "nobody at all");
    expect(screen.getByText("No champions found")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(cards()).toHaveLength(total);
  });

  it("flips cards one by one and all at once", async () => {
    const { user, search } = setup();
    await user.type(search, "tal");
    const flip = () =>
      screen.getByRole("button", { name: "Flip Mikhail Tal card" });

    await user.click(flip());
    expect(flip()).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByRole("button", { name: "Flip all" }));
    expect(flip()).toHaveAttribute("aria-pressed", "true");
    await user.click(screen.getByRole("button", { name: "Flip all" }));
    expect(flip()).toHaveAttribute("aria-pressed", "false");
  });
});
