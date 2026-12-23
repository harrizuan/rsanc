/**
 * The hand lettering from the back of the SS1 tee, traced to vector.
 * Takes its colour from the text colour. Each line can hit on its own drum.
 */
const VIEW = { 1: "0 0 1242 415", 2: "0 310 1242 455", 3: "60 615 1110 485" } as const;

export function DeadzLine({ row, className = "", beat }: { row: 1 | 2 | 3; className?: string; beat?: "kick" | "snare" }) {
  return (
    <svg viewBox={VIEW[row]} fill="currentColor" aria-hidden="true" data-beat={beat} className={`block h-auto w-full ${className}`}>
      <use href={`/images/deadz-lettering.svg#row${row}`} />
    </svg>
  );
}

export function DeadzStack({ className = "", tones = ["", "", ""], live = false }: { className?: string; tones?: [string, string, string] | string[]; live?: boolean }) {
  return (
    <svg viewBox="0 0 1242 1100" fill="currentColor" aria-hidden="true" className={`block h-auto w-full overflow-visible ${className}`}>
      {([1, 2, 3] as const).map((row, i) => (
        <g key={row} className={tones[i]} data-beat={live ? (row === 2 ? "snare" : "kick") : undefined}>
          <use href={`/images/deadz-lettering.svg#row${row}`} />
        </g>
      ))}
    </svg>
  );
}
