import type { ReactNode } from "react";

/**
 * A sentence with its one italic accent word (English display type only; Thai is never italic).
 *
 *   withAccent("Three kinds of room, each with a rooftop of its own.", "rooftop")
 *
 * An empty accent returns the text as it is, and so does an accent word the text no longer has: the
 * sentence can be changed in SPINE (cms/README.md) while the accent word stays in the copy file.
 */
export function withAccent(text: string, accent: string): ReactNode {
  const at = accent ? text.indexOf(accent) : -1;
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <em>{accent}</em>
      {text.slice(at + accent.length)}
    </>
  );
}
