import { memo } from "react";
import ChampionCard from "./ChampionCard";

const ChampionsGrid = ({ champions, countries, flipped, onReset }) => (
  <div className="board relative overflow-hidden rounded-3xl px-2 py-4 shadow-xl ring-1 shadow-black/30 ring-black/40 sm:px-3">
    <div className="relative min-h-80 rounded-2xl border border-[#E8C46F]/30 px-4 py-8 sm:px-8">
      {champions.length > 0 ? (
        <div className="relative grid grid-cols-[repeat(auto-fill,minmax(16.5rem,1fr))] justify-items-center gap-x-5 gap-y-8">
          {champions.map((champion) => (
            <ChampionCard
              key={champion.id}
              champion={champion}
              country={countries[champion.country]}
              flipped={flipped}
            />
          ))}
        </div>
      ) : (
        <div className="relative flex min-h-64 flex-col items-center justify-center gap-3 text-center text-white">
          <div
            aria-hidden="true"
            className="checkered h-10 w-16 rotate-45 rounded-sm shadow-lg"
          />
          <p className="font-condensed text-4xl font-bold uppercase sm:text-5xl">
            No champions found
          </p>
          <p className="text-xl text-white/70">
            Change the filters to see other results
          </p>
          <button
            type="button"
            onClick={onReset}
            className="mt-2 cursor-pointer rounded-full bg-white px-5 py-2 text-lg font-semibold text-stone-900 uppercase shadow hover:bg-amber-50"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  </div>
);

export default memo(ChampionsGrid);
