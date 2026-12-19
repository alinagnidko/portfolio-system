import React from "react";
import Markdoc from "@markdoc/markdoc";
import type { ComponentProps, ReactNode } from "react";

const styles = {
  h2: "mt-10 mb-4 font-display text-heading font-bold uppercase text-ink first:mt-0",
  h3: "mt-8 mb-3 font-serif text-lead text-ink",
  p: "mb-4 font-sans text-copy text-ink-muted [&_strong]:font-bold [&_strong]:text-ink",
  list: "mb-4 flex list-disc flex-col gap-1 pl-6 font-sans text-copy text-ink-muted marker:text-accent",
  quote: "my-6 border-l-2 border-accent pl-4 font-serif text-lead text-ink [&_p]:mb-0 [&_p]:font-serif [&_p]:text-lead [&_p]:text-ink",
  image: "my-6 h-auto max-w-full rounded-card border border-line",
};

const components = {
  Heading: ({ level, children }: { level: number; children?: ReactNode }) =>
    level <= 2 ? <h2 className={styles.h2}>{children}</h2> : <h3 className={styles.h3}>{children}</h3>,
  Paragraph: ({ children }: { children?: ReactNode }) => <p className={styles.p}>{children}</p>,
  List: ({ ordered, children }: { ordered?: boolean; children?: ReactNode }) =>
    ordered ? <ol className={`${styles.list} list-decimal`}>{children}</ol> : <ul className={styles.list}>{children}</ul>,
  Quote: ({ children }: { children?: ReactNode }) => <blockquote className={styles.quote}>{children}</blockquote>,
  // Pictures are saved in public/images/work/ in different sizes. A plain img keeps the real
  // size of a picture and only makes it narrower if it does not fit the column.
  Picture: ({ src, alt }: ComponentProps<"img">) =>
    typeof src === "string" ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img className={styles.image} src={src} alt={alt ?? ""} loading="lazy" />
    ) : null,
};


/** The text of a case, written in Keystatic, shown in the style of the site. */
export function CaseText({ content }: { content: unknown }) {
  return <>{Markdoc.renderers.react(content as Parameters<typeof Markdoc.renderers.react>[0], React, { components })}</>;
}
