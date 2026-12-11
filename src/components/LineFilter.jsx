import { memo } from "react";
import Chip, { ChipGroup } from "./Chip";
import { lineages } from "../lib/champions";

const labels = { LINEAL: "Lineal", FIDE: "FIDE 1993–2006" };

/** Lineal champions (Steinitz to today) or the FIDE-only champions of the split. */
const LineFilter = ({ line, setLine }) => (
  <ChipGroup label="Title">
    <Chip active={!line} onClick={() => setLine(null)}>
      All
    </Chip>
    {lineages.map((l) => (
      <Chip key={l} active={line === l} onClick={() => setLine(l)}>
        {labels[l]}
      </Chip>
    ))}
  </ChipGroup>
);

export default memo(LineFilter);
