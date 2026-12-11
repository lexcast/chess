/**
 * Thin gold rule that wraps the photo and fades out at both ends. Its bottom-left
 * corner is cut on the diagonal, parallel to the chessboard corner in Pattern.
 */
const GoldFrame = ({ id }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 300 400"
    preserveAspectRatio="none"
    className="pointer-events-none absolute inset-0 size-full"
  >
    <defs>
      <linearGradient id={`gold-${id}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#F3D38A" />
        <stop offset="0.35" stopColor="#C9973F" />
        <stop offset="0.75" stopColor="#E8C46F" stopOpacity="0.9" />
        <stop offset="1" stopColor="#E8C46F" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path
      d="M150 18 H38 Q20 18 20 36 V252 Q20 260 25.7 265.7 L116.3 356.3 Q122 362 130 362 H185"
      fill="none"
      stroke={`url(#gold-${id})`}
      strokeWidth="1.8"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);

export default GoldFrame;
