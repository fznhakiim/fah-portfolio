import type { CSSProperties } from "react";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * Text whose letters rise into place once its [data-reveal] parent is revealed,
 * or straight away with `now`.
 */
export function Rise({ children, from = 0, now }: { children: string; from?: number; now?: boolean }) {
  const words = children.split(" ");
  const starts = words.map((_, w) => from + words.slice(0, w).join("").length);
  return (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={w}>
            {w > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {[...word].map((letter, l) => (
                <span key={l} className={now ? "rise rise-now" : "rise"} style={order(starts[w] + l)}><b>{letter}</b></span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}

/** Text whose letters roll over to a copy of themselves while its link is hovered. */
export function Roll({ children }: { children: string }) {
  return (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="roll">
        {[...children].map((letter, i) => (
          <span key={i} style={order(i)}><b data-letter={letter}>{letter}</b></span>
        ))}
      </span>
    </>
  );
}

/** A paragraph whose words light up while it scrolls through the screen. Mark accents with *stars*. */
export function Light({ children, className }: { children: string; className?: string }) {
  const words = [...children.matchAll(/\*([^*]+)\*|[^\s*]+/g)].flatMap(([word, accent]) =>
    (accent ?? word).split(" ").map((text) => ({ text, accent: Boolean(accent) })),
  );
  return (
    <p data-light className={className}>
      {words.map(({ text, accent }, i) => (
        <span key={i} className={accent ? "text-accent" : undefined}>{text} </span>
      ))}
    </p>
  );
}
