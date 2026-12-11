import { memo, useMemo } from "react";
import { seeded } from "../lib/champions";
import { luminance, mix } from "../lib/color";

// The card is drawn on a 300×400 box.
const W = 300;
const H = 400;
// The chessboard fills the corner below the line y = x + BOARD, clear of the gold frame.
const BOARD = 308;

/** A diagonal band between two parallel lines: "down" runs ↘, "up" runs ↗. */
const band = (direction, offset, width) => {
  const far = 900;
  if (direction === "down") {
    // Lines y = x + c.
    return `${-far},${-far + offset} ${far},${far + offset} ${far},${far + offset + width} ${-far},${-far + offset + width}`;
  }
  // Lines y = -x + c.
  return `${-far},${far + offset} ${far},${-far + offset} ${far},${-far + offset + width} ${-far},${far + offset + width}`;
};

/**
 * Geometric diagonal pattern in the colors of a flag, after the sample cards:
 * wide ↘ bands in the upper half, ↗ bands lower down, a chessboard in the bottom-left
 * corner and an accent band along its edge. Each champion gets its own variation.
 */
const Pattern = ({ id, palette }) => {
  const { base, colors } = palette;

  const shapes = useMemo(() => {
    const random = seeded(id);
    const pick = () => colors[Math.floor(random() * colors.length)];
    // Pale flag colors (white stripes) would wash the card out: keep them faint.
    const fade = (fill, opacity) =>
      luminance(fill) > 0.5 ? opacity * 0.35 : opacity;
    const list = [];

    // Upper half: ↘ bands, clipped to the top of the card.
    for (let i = 0; i < 5; i++) {
      list.push({
        clip: "top",
        points: band("down", -260 + i * 70 + random() * 40, 18 + random() * 34),
        fill: pick(),
        opacity: 0.35 + random() * 0.5,
      });
    }
    // Lower half: ↗ bands crossing the text area.
    for (let i = 0; i < 4; i++) {
      list.push({
        clip: "bottom",
        points: band("up", 330 + i * 75 + random() * 40, 14 + random() * 30),
        fill: pick(),
        opacity: 0.35 + random() * 0.45,
      });
    }
    // A few long ↗ bands over the whole card tie both halves together.
    for (let i = 0; i < 2; i++) {
      list.push({
        points: band("up", 420 + i * 120 + random() * 60, 10 + random() * 16),
        fill: colors[0],
        opacity: 0.55 + random() * 0.35,
      });
    }
    // Facets: small rhombuses in darker or lighter shades.
    for (let i = 0; i < 6; i++) {
      const x = 120 + random() * 180;
      const y = 30 + random() * 220;
      const s = 18 + random() * 34;
      list.push({
        points: `${x},${y - s} ${x + s},${y} ${x},${y + s} ${x - s},${y}`,
        fill: mix(pick(), random() > 0.5 ? "#000000" : base, 0.35),
        opacity: 0.4 + random() * 0.35,
      });
    }
    return list.map((shape) => ({
      ...shape,
      opacity: fade(shape.fill, shape.opacity),
    }));
  }, [id, colors, base]);

  const dark = mix(base, "#000000", 0.45);
  const light = "#ECE6D6";
  const accent = colors[0];
  const clipTop = `clip-top-${id}`;
  const clipBottom = `clip-bottom-${id}`;
  const clipBoard = `clip-board-${id}`;
  const checks = `checks-${id}`;
  const shade = `shade-${id}`;

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className="absolute inset-0 size-full"
    >
      <defs>
        <clipPath id={clipTop}>
          <polygon points={`0,0 ${W},0 ${W},${H * 0.5} 0,${H * 0.75}`} />
        </clipPath>
        <clipPath id={clipBottom}>
          <polygon points={`0,${H * 0.75} ${W},${H * 0.5} ${W},${H} 0,${H}`} />
        </clipPath>
        <clipPath id={clipBoard}>
          <polygon points={`0,${BOARD} ${H - BOARD},${H} 0,${H}`} />
        </clipPath>
        <pattern
          id={checks}
          width="32"
          height="32"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="32" height="32" fill={light} />
          <rect width="16" height="16" fill={dark} />
          <rect x="16" y="16" width="16" height="16" fill={dark} />
        </pattern>
        <linearGradient id={shade} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#000000" stopOpacity="0.05" />
          <stop offset="0.6" stopColor="#000000" stopOpacity="0.15" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      <rect width={W} height={H} fill={base} />
      {shapes.map(({ clip, ...shape }, i) => (
        <polygon
          key={i}
          {...shape}
          clipPath={
            clip === "top"
              ? `url(#${clipTop})`
              : clip === "bottom"
                ? `url(#${clipBottom})`
                : undefined
          }
        />
      ))}
      <rect width={W} height={H} fill={`url(#${shade})`} />

      {/* Chessboard corner and the accent band along its edge. */}
      <rect
        width={W}
        height={H}
        fill={`url(#${checks})`}
        clipPath={`url(#${clipBoard})`}
      />
      <polygon points={band("down", BOARD - 24, 20)} fill={accent} />
      <polygon
        points={band("down", BOARD - 4, 4)}
        fill={mix(accent, "#000000", 0.45)}
      />
    </svg>
  );
};

export default memo(Pattern);
