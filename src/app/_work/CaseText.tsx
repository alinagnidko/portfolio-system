import React from "react";
import Markdoc from "@markdoc/markdoc";
import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";
import type { PictureSize } from "./picture-size";

// The text of a case is written freely in Keystatic. The page recognises a few shapes in it and
// lays them out: a heading with nothing under it, pictures in a row, paragraphs that start with
// bold words, a numbered path and a list of colors. Anything else is shown as ordinary text.

const styles = {
  h3: "font-serif text-lead text-ink",
  p: "max-w-3xl font-sans text-copy text-ink-muted [&_strong]:font-bold [&_strong]:text-ink",
  list: "flex max-w-3xl list-disc flex-col gap-1 pl-6 font-sans text-copy text-ink-muted marker:text-accent",
  quote: "border-l-2 border-accent pl-4 font-serif text-lead text-ink [&_p]:font-serif [&_p]:text-lead [&_p]:text-ink",
  image: "h-auto max-w-full rounded-card border border-line",
};

const components = {
  Heading: ({ children }: { children?: ReactNode }) => <h3 className={styles.h3}>{children}</h3>,
  Paragraph: ({ children }: { children?: ReactNode }) => <p className={styles.p}>{children}</p>,
  List: ({ ordered, children }: { ordered?: boolean; children?: ReactNode }) =>
    ordered ? <ol className={`${styles.list} list-decimal`}>{children}</ol> : <ul className={styles.list}>{children}</ul>,
  Quote: ({ children }: { children?: ReactNode }) => <blockquote className={styles.quote}>{children}</blockquote>,
  Picture: ({ src, alt }: ComponentProps<"img">) =>
    typeof src === "string" ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img className={styles.image} src={src} alt={alt ?? ""} loading="lazy" />
    ) : null,
};

export type Node = { name?: string; attributes?: Record<string, unknown>; children?: unknown[] };
export type Picture = { src: string; alt: string; size?: PictureSize };

type Block =
  | { kind: "gallery"; pictures: Picture[] }
  | { kind: "facts"; items: Node[] }
  | { kind: "route"; steps: string[] }
  | { kind: "colors"; colors: { name: string; value: string }[] }
  | { kind: "line"; node: Node }
  | { kind: "other"; node: unknown };

export const isNode = (value: unknown): value is Node => typeof value === "object" && value !== null;
export const textOf = (value: unknown): string =>
  typeof value === "string" ? value : isNode(value) ? (value.children ?? []).map(textOf).join("") : "";

const render = (node: unknown) => Markdoc.renderers.react(node as Parameters<typeof Markdoc.renderers.react>[0], React, { components });

/** The pictures of a paragraph, if there is nothing but pictures in it. */
function picturesOf(node: Node): Node[] | null {
  if (node.name !== "Paragraph") return null;
  const children = (node.children ?? []).filter((child) => typeof child !== "string" || child.trim() !== "");
  return children.length > 0 && children.every((child) => isNode(child) && child.name === "Picture") ? (children as Node[]) : null;
}

/** "Main: #407D76" in every item of a list. */
function colorsOf(node: Node) {
  if (node.name !== "List") return null;
  const colors = (node.children ?? []).map((item) => textOf(item).trim().match(/^([^:]+):\s*(#[0-9a-f]{6})$/i));
  return colors.length > 0 && colors.every(Boolean) ? colors.map((match) => ({ name: match![1], value: match![2] })) : null;
}

export function toBlocks(nodes: unknown[], sizes: Record<string, PictureSize>) {
  const blocks: Block[] = [];

  for (const node of nodes) {
    const last = blocks.at(-1);
    if (!isNode(node)) {
      blocks.push({ kind: "other", node });
      continue;
    }

    const pictures = picturesOf(node)?.map((picture) => {
      const src = String(picture.attributes?.src ?? "");
      return { src, alt: String(picture.attributes?.alt ?? ""), size: sizes[src] };
    });
    const colors = colorsOf(node);
    const text = textOf(node).trim();
    const first = node.children?.[0];

    if (pictures) {
      if (last?.kind === "gallery") last.pictures.push(...pictures);
      else blocks.push({ kind: "gallery", pictures });
    } else if (colors) {
      blocks.push({ kind: "colors", colors });
    } else if (node.name === "Paragraph" && isNode(first) && first.name === "strong") {
      if (last?.kind === "facts") last.items.push(node);
      else blocks.push({ kind: "facts", items: [node] });
    } else if (node.name === "Paragraph" && /^01\s/.test(text)) {
      blocks.push({ kind: "route", steps: text.replace(/\.$/, "").split(/,\s*(?=\d\d\s)/) });
    } else if (node.name === "Paragraph" && last?.kind === "gallery" && text.length <= 60) {
      blocks.push({ kind: "line", node });
    } else {
      blocks.push({ kind: "other", node });
    }
  }

  return blocks;
}

function Shot({ picture, className, sizes }: { picture: Picture; className: string; sizes: string }) {
  return picture.size ? (
    <Image className={className} src={picture.src} alt={picture.alt} width={picture.size.width} height={picture.size.height} sizes={sizes} />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={className} src={picture.src} alt={picture.alt} loading="lazy" />
  );
}

const caption = "font-mono text-caption tracking-label text-ink-muted";

function Gallery({ pictures }: { pictures: Picture[] }) {
  const phones = pictures.every(({ size }) => size && size.width <= 600 && size.height > size.width * 1.6);

  if (phones) {
    return (
      <ul className="flex flex-wrap justify-center gap-6">
        {pictures.map((picture) => (
          <li key={picture.src} className="w-phone-shot max-w-full">
            <figure className="flex flex-col items-center gap-3">
              <Shot picture={picture} className="h-auto w-full rounded-ticket border border-line" sizes="208px" />
              <figcaption className={caption}>{picture.alt}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={`grid grid-cols-1 gap-6 ${pictures.length > 1 ? "nav:grid-cols-2" : ""}`}>
      {pictures.map((picture) => {
        // A screenshot of a long page is shown in a window that scrolls inside.
        const long = !picture.size || picture.size.height > picture.size.width * (pictures.length > 1 ? 0.75 : 1.2);
        return (
          <li key={picture.src}>
            <figure className="flex flex-col gap-2 border border-line bg-surface p-2">
              <div className="film-sprockets text-line" aria-hidden="true" />
              {long ? (
                <div className="h-shot-window overflow-y-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" tabIndex={0} role="group" aria-label={`${picture.alt}, scrollable`}>
                  <Shot picture={picture} className="h-auto w-full" sizes="(min-width: 1024px) 512px, 100vw" />
                </div>
              ) : (
                <Shot picture={picture} className="h-auto w-full" sizes="(min-width: 1024px) 1024px, 100vw" />
              )}
              <figcaption className={`flex flex-wrap justify-between gap-2 px-1 pt-1 ${caption}`}>
                <span>{picture.alt}</span>
                {long && <span aria-hidden="true">scroll inside ↓</span>}
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "gallery":
      return <Gallery pictures={block.pictures} />;
    case "facts":
      return (
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-4">
          {block.items.map((item, index) => (
            <li key={index} className="border border-line border-t-accent bg-surface p-5 font-sans text-copy text-ink-muted [&_strong]:mb-1 [&_strong]:block [&_strong]:font-serif [&_strong]:text-lead [&_strong]:font-normal [&_strong]:text-ink">
              {(item.children ?? []).map((child, i) => (
                // The comma left after a bold name starts the second line, so it is dropped.
                <React.Fragment key={i}>{typeof child === "string" ? child.replace(/^[,\s]+/, "") : render(child)}</React.Fragment>
              ))}
            </li>
          ))}
        </ul>
      );
    case "route":
      return (
        <ol className="flex flex-wrap gap-3">
          {block.steps.map((step) => (
            <li key={step} className="rounded-control border border-line bg-surface px-4 py-2 font-mono text-body text-ink">
              <span className="text-accent">{step.slice(0, 2)}</span> {step.slice(3)}
            </li>
          ))}
        </ol>
      );
    case "colors":
      return (
        <ul className="grid grid-cols-2 gap-4 nav:grid-cols-4">
          {block.colors.map((color) => (
            <li key={color.name} className="border border-line bg-surface p-2">
              {/* The color comes from the case itself, so it cannot be a token of the site. */}
              <span className="block aspect-still w-full" style={{ backgroundColor: color.value }} aria-hidden="true" />
              <span className="mt-2 block font-sans text-body text-ink">{color.name}</span>
              <span className={`block ${caption}`}>{color.value}</span>
            </li>
          ))}
        </ul>
      );
    case "line":
      return <p className="text-center font-serif text-lead text-ink">{textOf(block.node)}</p>;
    case "other":
      return <>{render(block.node)}</>;
  }
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => (
        <BlockView key={index} block={block} />
      ))}
    </>
  );
}

/** The body of a section. A person (one picture, then facts) stands as a portrait beside the facts. */
function Body({ blocks }: { blocks: Block[] }) {
  const [first, ...rest] = blocks;
  if (first?.kind === "gallery" && first.pictures.length === 1 && rest.some((block) => block.kind === "facts")) {
    return (
      <div className="grid grid-cols-1 items-start gap-6 nav:grid-cols-[16rem_1fr]">
        <Shot picture={first.pictures[0]} className="mx-auto h-auto w-full max-w-64 border-2 border-accent" sizes="256px" />
        <div className="flex flex-col gap-6">
          <Blocks blocks={rest} />
        </div>
      </div>
    );
  }
  return <Blocks blocks={blocks} />;
}

/** The text of a case, written in Keystatic, shown in the style of the site. */
export function CaseText({ content, sizes }: { content: unknown; sizes: Record<string, PictureSize> }) {
  const nodes = isNode(content) ? (content.children ?? []) : [];

  // Every big heading starts a new section.
  const sections: { title?: string; nodes: unknown[] }[] = [];
  for (const node of nodes) {
    if (isNode(node) && node.name === "Heading" && Number(node.attributes?.level) <= 2) sections.push({ title: textOf(node), nodes: [] });
    else if (sections.length > 0) sections.at(-1)!.nodes.push(node);
    else sections.push({ nodes: [node] });
  }

  // Sections with a text under the heading are numbered like scenes of a film.
  const scenes = sections.filter((section) => section.nodes.length > 0 && section.title);

  return (
    <div className="flex flex-col gap-16">
      {sections.map((section, index) => {
        // A heading with nothing under it is the slogan of the case.
        if (section.title && section.nodes.length === 0) {
          return (
            <h2 key={index} className="mx-auto max-w-3xl text-balance border-4 border-double border-accent px-8 py-6 text-center font-serif text-ticket text-ink">
              {section.title}
            </h2>
          );
        }

        const scene = scenes.indexOf(section);
        return (
          <section key={index} className="flex flex-col gap-6">
            {section.title && (
              <header className="flex flex-col gap-1 border-b border-divider pb-3">
                {scene >= 0 && <p className="font-mono text-caption uppercase tracking-label text-accent">Scene {String(scene + 1).padStart(2, "0")}</p>}
                <h2 className="font-display text-heading font-bold uppercase text-ink">{section.title}</h2>
              </header>
            )}
            <Body blocks={toBlocks(section.nodes, sizes)} />
          </section>
        );
      })}
    </div>
  );
}
