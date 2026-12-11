import { memo } from "react";

/** Five-point star polygon centered on (cx, cy). */
const Star = ({ cx, cy, r, fill, rotate = 0 }) => {
  const points = Array.from({ length: 10 }, (_, i) => {
    const radius = i % 2 ? r * 0.4 : r;
    const angle = ((i * 36 - 90 + rotate) * Math.PI) / 180;
    return `${(cx + radius * Math.cos(angle)).toFixed(2)},${(cy + radius * Math.sin(angle)).toFixed(2)}`;
  }).join(" ");
  return <polygon points={points} fill={fill} />;
};

const Stripes = ({ colors, vertical = false }) =>
  colors.map((color, i) => {
    const size = (vertical ? 30 : 20) / colors.length;
    return vertical ? (
      <rect key={i} x={i * size} y="0" width={size} height="20" fill={color} />
    ) : (
      <rect key={i} x="0" y={i * size} width="30" height={size} fill={color} />
    );
  });

// Every flag is drawn on the same 3:2 box so they line up on the card.
const flags = {
  usa: (
    <>
      <Stripes
        colors={Array.from({ length: 13 }, (_, i) =>
          i % 2 ? "#FFFFFF" : "#B22234",
        )}
      />
      <rect width="12" height="10.77" fill="#3C3B6E" />
      {Array.from({ length: 20 }, (_, i) => (
        <circle
          key={i}
          cx={1.4 + (i % 5) * 2.3 + (Math.floor(i / 5) % 2) * 0.8}
          cy={1.4 + Math.floor(i / 5) * 2.5}
          r="0.45"
          fill="#FFFFFF"
        />
      ))}
    </>
  ),
  german_empire: <Stripes colors={["#000000", "#FFFFFF", "#DD0000"]} />,
  cuba: (
    <>
      <Stripes
        colors={["#002A8F", "#FFFFFF", "#002A8F", "#FFFFFF", "#002A8F"]}
      />
      <polygon points="0,0 17.3,10 0,20" fill="#CF142B" />
      <Star cx={5.8} cy={10} r={3} fill="#FFFFFF" />
    </>
  ),
  france: <Stripes vertical colors={["#002395", "#FFFFFF", "#ED2939"]} />,
  netherlands: <Stripes colors={["#AE1C28", "#FFFFFF", "#21468B"]} />,
  ussr: (
    <>
      <rect width="30" height="20" fill="#CC0000" />
      <g fill="none" stroke="#FFD700" strokeLinecap="round" strokeWidth="0.35">
        <Star cx={6} cy={2.6} r={1.3} fill="none" />
        <path d="M3.6 6.2 a3 3 0 1 0 4.6 3.4" strokeWidth="0.9" />
        <path d="M4.4 10.4 L8.4 5.8" strokeWidth="0.8" />
        <path d="M7.4 5 L9.2 6.6" strokeWidth="0.9" />
      </g>
    </>
  ),
  russia: <Stripes colors={["#FFFFFF", "#0039A6", "#D52B1E"]} />,
  india: (
    <>
      <Stripes colors={["#FF9933", "#FFFFFF", "#138808"]} />
      <circle
        cx="15"
        cy="10"
        r="2.6"
        fill="none"
        stroke="#000080"
        strokeWidth="0.45"
      />
      <g stroke="#000080" strokeWidth="0.18">
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1="15"
              y1="10"
              x2={(15 + 2.5 * Math.cos(a)).toFixed(2)}
              y2={(10 + 2.5 * Math.sin(a)).toFixed(2)}
            />
          );
        })}
      </g>
    </>
  ),
  norway: (
    <>
      <rect width="30" height="20" fill="#BA0C2F" />
      <rect x="8.18" width="5.46" height="20" fill="#FFFFFF" />
      <rect y="7.5" width="30" height="5" fill="#FFFFFF" />
      <rect x="9.55" width="2.73" height="20" fill="#00205B" />
      <rect y="8.75" width="30" height="2.5" fill="#00205B" />
    </>
  ),
  china: (
    <>
      <rect width="30" height="20" fill="#DE2910" />
      <Star cx={5} cy={5} r={3} fill="#FFDE00" />
      <Star cx={10} cy={2} r={1} fill="#FFDE00" rotate={23} />
      <Star cx={12} cy={4} r={1} fill="#FFDE00" rotate={45} />
      <Star cx={12} cy={7} r={1} fill="#FFDE00" rotate={70} />
      <Star cx={10} cy={9} r={1} fill="#FFDE00" rotate={20} />
    </>
  ),
  uzbekistan: (
    <>
      <rect width="30" height="6.4" fill="#0099B5" />
      <rect y="6.4" width="30" height="0.6" fill="#CE1126" />
      <rect y="7" width="30" height="6" fill="#FFFFFF" />
      <rect y="13" width="30" height="0.6" fill="#CE1126" />
      <rect y="13.6" width="30" height="6.4" fill="#1EB53A" />
      <circle cx="4" cy="3.2" r="2.2" fill="#FFFFFF" />
      <circle cx="4.8" cy="3.2" r="2" fill="#0099B5" />
      {[
        [8.2, 1.4],
        [9.8, 1.4],
        [11.4, 1.4],
        [8.2, 3.2],
        [9.8, 3.2],
        [11.4, 3.2],
        [9.8, 5],
        [11.4, 5],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.45" fill="#FFFFFF" />
      ))}
    </>
  ),
  ukraine: <Stripes colors={["#0057B7", "#FFD700"]} />,
  bulgaria: <Stripes colors={["#FFFFFF", "#00966E", "#D62612"]} />,
};

export const hasFlag = (country) => Boolean(flags[country]);

const Flag = ({ country, title, className = "" }) => (
  <svg
    viewBox="0 0 30 20"
    role="img"
    aria-label={title}
    preserveAspectRatio="none"
    className={className}
  >
    <title>{title}</title>
    {flags[country]}
  </svg>
);

export default memo(Flag);
