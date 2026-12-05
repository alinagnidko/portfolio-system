/** A film reel with an arrow at the edge of the hidden strip: "pull the film out here". */
export function ReelHandle() {
  return (
    <button
      className="absolute top-1/2 right-full flex -translate-y-1/2 items-center rounded-full text-accent transition-colors hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-safe:animate-nudge"
      type="button"
      aria-label="Show section menu"
    >
      {/* Arrow towards the page */}
      <svg className="size-4 fill-none stroke-current" viewBox="0 0 16 16" strokeWidth="2.5" aria-hidden="true">
        <path d="M10.5 2.5 5 8l5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {/* The reel turns when the strip slides out */}
      <svg
        className="size-reel drop-shadow-valance motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-rotate-180"
        viewBox="0 0 40 40"
        aria-hidden="true"
      >
        <circle className="fill-current" cx="20" cy="20" r="19" />
        <g className="fill-canvas">
          <circle cx="20" cy="9.5" r="5" />
          <circle cx="30" cy="16.8" r="5" />
          <circle cx="26.2" cy="28.5" r="5" />
          <circle cx="13.8" cy="28.5" r="5" />
          <circle cx="10" cy="16.8" r="5" />
          <circle cx="20" cy="20" r="2.5" />
        </g>
      </svg>
    </button>
  );
}
