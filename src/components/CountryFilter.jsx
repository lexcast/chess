import { memo, useMemo } from "react";
import Flag from "./Flag";
import { countriesOf } from "../lib/champions";

const CountryFilter = ({ champions, countries, country, setCountry }) => {
  const list = useMemo(
    () => countriesOf(champions, countries),
    [champions, countries],
  );

  return (
    <nav
      aria-label="Nationality"
      className="scrollbar-hide -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6"
    >
      {list.map((c) => (
        <button
          key={c}
          type="button"
          title={countries[c].name}
          aria-label={countries[c].name}
          aria-pressed={country === c}
          onClick={() => setCountry(country === c ? null : c)}
          className={`flex shrink-0 cursor-pointer snap-start items-center gap-2 rounded-full py-1 pr-3 pl-1 text-sm font-semibold transition ${
            country === c
              ? "bg-brass text-white shadow"
              : "bg-white/70 text-stone-700 ring-1 ring-stone-200 hover:bg-white"
          }`}
        >
          <Flag
            country={c}
            title=""
            className="h-5 w-7 rounded-[3px] shadow-sm"
          />
          {countries[c].name}
        </button>
      ))}
    </nav>
  );
};

export default memo(CountryFilter);
