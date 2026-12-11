import { memo } from "react";
import Tilt from "./Tilt";
import Card from "./Card";
import ChampionFront from "./ChampionFront";
import ChampionBack from "./ChampionBack";
import { fullName } from "../lib/champions";

const ChampionCard = ({ champion, country, flipped }) => {
  const name = fullName(champion);

  return (
    <article aria-label={name} className="h-[22rem] w-[16.5rem]">
      <Tilt className="group z-10 size-full rounded-xl">
        <Card
          label={`Flip ${name} card`}
          flipped={flipped}
          front={<ChampionFront {...{ champion, country }} />}
          back={<ChampionBack {...{ champion, country }} />}
        />
      </Tilt>
    </article>
  );
};

export default memo(ChampionCard);
