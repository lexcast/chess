const Crown = ({ className = "" }) => (
  <svg aria-hidden="true" viewBox="0 0 24 18" className={className}>
    <path
      d="M2 6 L7 10 L12 2 L17 10 L22 6 L20 15 H4 Z"
      fill="currentColor"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="1"
    />
    <circle cx="2" cy="5" r="1.6" fill="currentColor" />
    <circle cx="12" cy="1.6" r="1.6" fill="currentColor" />
    <circle cx="22" cy="5" r="1.6" fill="currentColor" />
    <rect x="4" y="15.6" width="16" height="2" rx="0.6" fill="currentColor" />
  </svg>
);

export default Crown;
