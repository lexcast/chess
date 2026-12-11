import { useCallback, useMemo, useState } from "react";
import ChampionsGrid from "./ChampionsGrid";
import SearchFilter from "./SearchFilter";
import CountryFilter from "./CountryFilter";
import LineFilter from "./LineFilter";
import Sorter from "./Sorter";
import Chip, { Field } from "./Chip";
import Crown from "./Crown";
import { filterChampions, sortChampions, toList } from "../lib/champions";
import { champions, countries } from "../data";

const allChampions = toList(champions);

const App = () => {
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState(null);
  const [line, setLine] = useState(null);
  const [sort, setSort] = useState("ORDER");
  const [descending, setDescending] = useState(false);
  const [flipped, setFlipped] = useState(false);

  const visible = useMemo(
    () =>
      sortChampions(
        filterChampions(allChampions, { search, country, line }),
        sort,
        descending,
      ),
    [search, country, line, sort, descending],
  );

  const resetFilters = useCallback(() => {
    setSearch("");
    setCountry(null);
    setLine(null);
  }, []);

  return (
    <div className="mx-auto flex min-h-screen max-w-[100rem] flex-col">
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-stone-100/80 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
          <h1 className="flex items-center gap-2 font-condensed text-2xl font-bold tracking-wide text-stone-900 uppercase sm:text-3xl">
            <Crown className="w-8 text-brass" />
            Chess Champions
          </h1>
          <SearchFilter {...{ search, setSearch }} />
          <div className="ml-auto flex items-center gap-3">
            <p
              aria-live="polite"
              className="hidden text-lg font-semibold text-stone-500 sm:block"
            >
              {visible.length === allChampions.length
                ? `${allChampions.length} champions`
                : `${visible.length} of ${allChampions.length}`}
            </p>
            <Chip active={flipped} onClick={() => setFlipped(!flipped)}>
              Flip all
            </Chip>
          </div>
        </div>
      </header>

      <main className="flex flex-1 flex-col gap-5 px-4 pt-5 pb-10 sm:px-6">
        <CountryFilter {...{ champions, countries, country, setCountry }} />

        <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
          <Field label="Sort by">
            <Sorter {...{ sort, setSort, descending, setDescending }} />
          </Field>
          <Field label="Title">
            <LineFilter {...{ line, setLine }} />
          </Field>
        </div>

        <ChampionsGrid
          champions={visible}
          countries={countries}
          flipped={flipped}
          onReset={resetFilters}
        />
      </main>

      <p className="fixed right-3 bottom-3 z-50 rounded-full bg-stone-900 px-3 py-1 font-condensed text-sm font-semibold tracking-wide text-white uppercase shadow-lg">
        I do not own any image
      </p>
    </div>
  );
};

export default App;
