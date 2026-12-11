import { memo, useState } from "react";
import Pattern from "./Pattern";
import GoldFrame from "./GoldFrame";
import Photo from "./Photo";
import Flag from "./Flag";
import Crown from "./Crown";
import { getPhoto, getSignature } from "../lib/image";
import { fullName, lineage, ordinal } from "../lib/champions";
import { mix } from "../lib/color";

// Long surnames step down so they stay on one line.
const lastSize = (last) =>
  last.length > 11
    ? "text-[1.45rem]"
    : last.length > 9
      ? "text-[1.75rem]"
      : "text-[2.1rem]";

const Signature = ({ id }) => {
  const [missing, setMissing] = useState(false);
  if (missing) return null;

  return (
    <img
      src={getSignature(id)}
      alt=""
      loading="lazy"
      onError={() => setMissing(true)}
      className="signature-ink absolute right-[7%] bottom-[2.5%] h-[9%] max-w-[55%] object-contain"
    />
  );
};

const TitleLine = ({ title }) => {
  const detail = title.tournament
    ? `${title.vsFull}, ${title.place}`
    : `vs ${title.vsFull}, ${title.place}`;
  const notes = [
    title.drawn && "drawn match, title retained",
    title.forfeit && "challenger forfeited",
    title.line && `${title.line} title`,
  ].filter(Boolean);

  return (
    <li
      title={[detail, ...notes].join(" · ")}
      className="flex items-baseline justify-end gap-1.5 leading-[1.15]"
    >
      <span className="font-semibold text-gold">{title.year}</span>
      <span className="truncate">
        {title.tournament ? title.vs : `vs ${title.vs}`}
        {title.drawn && <span className="text-white/60"> =</span>}
        {title.forfeit && <span className="text-white/60"> (ff)</span>}
      </span>
      {title.line && (
        <span className="rounded-sm bg-white/15 px-0.5 text-[0.55rem] leading-tight font-semibold tracking-wide">
          {title.line === "Classical" ? "CL" : title.line}
        </span>
      )}
    </li>
  );
};

const ChampionFront = ({ champion, country }) => {
  const name = fullName(champion);
  const lineal = lineage(champion) === "LINEAL";

  return (
    <div className="relative size-full overflow-hidden font-condensed text-[#F4EEDF] select-none">
      <Pattern id={champion.id} palette={country} />
      <Photo
        src={getPhoto(champion.id)}
        alt={name}
        placeholder={mix(country.base, "#FFFFFF", 0.1)}
      />
      <GoldFrame id={champion.id} />

      <div className="absolute top-[4.5%] right-[7%] flex flex-col items-end gap-1.5">
        <Flag
          country={champion.country}
          title={country.name}
          className="h-auto w-[3.9rem] shadow-md shadow-black/40"
        />
        {lineal ? (
          <span
            title={`${ordinal(champion.number)} World Champion`}
            aria-label={`${ordinal(champion.number)} World Champion`}
            className="flex items-center gap-1 text-gold"
          >
            <span className="text-[0.65rem] font-semibold tracking-wider opacity-80">
              #{champion.number}
            </span>
            <Crown className="w-5 drop-shadow" />
          </span>
        ) : (
          <span
            title="FIDE World Champion (1993–2006 split)"
            className="rounded-sm border border-gold/70 px-1 text-[0.6rem] font-semibold tracking-widest text-gold"
          >
            FIDE
          </span>
        )}
      </div>

      <div className="text-shadow-strong absolute right-[7%] bottom-[12%] flex max-w-[70%] flex-col items-end text-right">
        <p className="flex items-baseline gap-1.5 text-[1.05rem] leading-none font-semibold tracking-wide uppercase">
          {champion.gm && (
            <span
              title="Grandmaster"
              className="text-[0.7rem] font-bold tracking-widest text-gold"
            >
              GM
            </span>
          )}
          {champion.first}
        </p>
        <h2
          className={`leading-[0.95] font-bold tracking-wide uppercase ${lastSize(champion.last)}`}
        >
          {champion.last}
        </h2>
        <p
          className="mt-0.5 text-[0.7rem] font-semibold tracking-[0.18em] text-white/75"
          title={
            champion.elo
              ? "Peak official FIDE rating"
              : "FIDE ratings started in 1971"
          }
        >
          {champion.elo ? `ELO ${champion.elo}` : "PRE-ELO"}
        </p>
        <ol
          aria-label="World Championships"
          className="mt-1.5 flex flex-col text-[0.78rem] font-medium"
        >
          {champion.titles.map((title, i) => (
            <TitleLine key={i} title={title} />
          ))}
        </ol>
      </div>

      <Signature id={champion.id} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-white/10 ring-inset"
      />
    </div>
  );
};

export default memo(ChampionFront);
