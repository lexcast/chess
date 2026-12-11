import { memo } from "react";
import Pattern from "./Pattern";
import Flag from "./Flag";
import Crown from "./Crown";
import { champions } from "../data";
import {
  fullName,
  lineage,
  lineOf,
  ordinal,
  rivalsBeaten,
  shortName,
  titleCount,
  toList,
} from "../lib/champions";

const all = toList(champions);

const Stat = ({ label, value }) => (
  <div className="flex flex-col items-center rounded-md bg-black/30 px-2 py-1.5 ring-1 ring-gold/25">
    <span
      className={`${String(value).length > 6 ? "text-[1.05rem]" : "text-[1.35rem]"} leading-[1.3rem] font-bold`}
    >
      {value}
    </span>
    <span className="mt-0.5 text-[0.55rem] font-semibold tracking-[0.2em] text-gold uppercase">
      {label}
    </span>
  </div>
);

// One square per champion of the same line, this one lit in gold, so the card shows where
// it sits in the history of the title.
const Line = ({ champion }) => {
  const line = lineOf(champion, all);
  return (
    <ol
      aria-label={
        lineage(champion) === "LINEAL" ? "Lineal champions" : "FIDE champions"
      }
      className="flex justify-center gap-[2px]"
    >
      {line.map((c, i) => (
        <li
          key={c.id}
          title={shortName(c)}
          aria-current={c.id === champion.id ? "true" : undefined}
          className={`size-[0.5rem] rounded-[1px] ${
            c.id === champion.id
              ? "bg-gold shadow-[0_0_6px] shadow-gold"
              : i % 2
                ? "bg-white/15"
                : "bg-white/35"
          }`}
        />
      ))}
    </ol>
  );
};

const ChampionBack = ({ champion, country }) => {
  const lineal = lineage(champion) === "LINEAL";
  const titles = champion.titles;

  return (
    <div className="relative size-full overflow-hidden font-condensed text-[#F4EEDF] select-none">
      <Pattern id={`${champion.id}-back`} palette={country} />
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-[5%] rounded-lg border border-gold/60" />

      <div className="relative flex size-full flex-col items-center px-[11%] pt-[10%] pb-[9%] text-center">
        <p className="flex items-center gap-1.5 text-[0.65rem] font-semibold tracking-[0.25em] uppercase text-white/80">
          <Flag
            country={champion.country}
            title={country.name}
            className="h-auto w-5"
          />
          {country.name}
        </p>

        <Crown className="mt-3 w-12 text-gold drop-shadow-lg" />
        <p className="mt-1 text-[0.7rem] font-semibold tracking-[0.3em] text-gold uppercase">
          {lineal
            ? `${ordinal(champion.number)} World Champion`
            : "FIDE World Champion"}
        </p>

        <h3 className="mt-2 leading-none font-bold tracking-wide uppercase">
          <span className="block text-[0.95rem] font-semibold">
            {champion.first}
          </span>
          <span className="block text-[1.8rem]">{champion.last}</span>
        </h3>

        <div className="mt-4 grid w-full grid-cols-2 gap-1.5">
          <Stat label="Titles" value={titleCount(champion)} />
          <Stat
            label="Title years"
            value={
              titles.length > 1
                ? `${titles[0].year}–${titles.at(-1).year}`
                : titles[0].year
            }
          />
          <Stat
            label={champion.elo ? "Peak Elo" : "Elo"}
            value={champion.elo ?? "—"}
          />
          <Stat label="Rivals beaten" value={rivalsBeaten(champion)} />
        </div>

        <div className="mt-auto flex w-full flex-col items-center gap-1.5">
          <Line champion={champion} />
          <p className="text-[0.55rem] tracking-[0.3em] text-white/55 uppercase">
            {lineal
              ? "Lineal champions 1886 – today"
              : "FIDE-only champions 1993 – 2006"}
          </p>
        </div>
      </div>

      <span className="sr-only">{fullName(champion)}</span>
    </div>
  );
};

export default memo(ChampionBack);
