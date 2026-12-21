import { Fragment } from "react";

/** Renders "Plain words *emphasised words*" with a serif italic accent on the starred part. A "\n" starts a new line. */
export function Rich({ text, accentClass = "text-brand-600" }: { text: string; accentClass?: string }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("*") && p.endsWith("*") ? (
          <em key={i} className={`accent ${accentClass}`}>
            {p.slice(1, -1)}
          </em>
        ) : (
          <Fragment key={i}>
            {p.split("\n").map((line, j) => (
              <Fragment key={j}>
                {j > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </Fragment>
        ),
      )}
    </>
  );
}
