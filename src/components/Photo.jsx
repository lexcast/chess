import { useState } from "react";

/** Silhouette shown until the cut-out photo is added (or while it loads). */
const Silhouette = ({ color }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 200 260"
    preserveAspectRatio="xMidYMax meet"
    className="absolute inset-0 size-full"
  >
    <g fill={color}>
      <ellipse cx="100" cy="86" rx="44" ry="54" />
      <path d="M100 146 C58 146 26 168 14 200 L4 260 H196 L186 200 C174 168 142 146 100 146 Z" />
    </g>
  </svg>
);

/** Cut-out photo (transparent background) standing inside the gold frame. */
const Photo = ({ src, alt, placeholder }) => {
  const [state, setState] = useState("loading");

  return (
    <div className="absolute top-[3%] left-0 h-[80%] w-[70%] [mask-image:linear-gradient(to_bottom,black_82%,transparent)]">
      {state !== "loaded" && <Silhouette color={placeholder} />}
      {state !== "missing" && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setState("loaded")}
          onError={() => setState("missing")}
          className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-500 ${
            state === "loaded" ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
};

export default Photo;
