/** Thin gold rule that wraps the photo on three sides and fades out at both ends. */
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
      d="M150 18 H38 Q20 18 20 36 V312 Q20 332 40 332 H170"
      fill="none"
      stroke={`url(#gold-${id})`}
      strokeWidth="1.8"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);

export default GoldFrame;
