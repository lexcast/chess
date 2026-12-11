import { memo } from "react";
import Crown from "./Crown";
import { fullName, lineage } from "../lib/champions";
import { mix } from "../lib/color";

/** Placeholder back: the design is still to be decided. */
const ChampionBack = ({ champion, country }) => {
  const dark = mix(country.base, "#000000", 0.4);

  return (
    <div
      className="relative flex size-full flex-col items-center justify-center gap-3 font-condensed text-[#F4EEDF] select-none"
      style={{
        backgroundColor: country.base,
        backgroundImage: `conic-gradient(${dark} 0 25%, transparent 0 50%, ${dark} 0 75%, transparent 0)`,
        backgroundSize: "44px 44px",
      }}
    >
      <div className="absolute inset-3 rounded-lg border border-gold/50" />
      <Crown className="relative w-16 text-gold drop-shadow-lg" />
      <p className="relative text-center text-2xl leading-none font-bold tracking-wide uppercase">
        {fullName(champion)}
      </p>
      <p className="relative text-sm tracking-[0.3em] text-gold uppercase">
        {lineage(champion) === "LINEAL"
          ? `World Champion #${champion.number}`
          : "FIDE World Champion"}
      </p>
    </div>
  );
};

export default memo(ChampionBack);
