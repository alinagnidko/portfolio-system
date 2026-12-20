import { isNode, textOf, toBlocks, type Node, type Picture } from "./CaseText";
import type { PictureSize } from "./picture-size";

// Sorts the text of a case into the parts of the case page. A part is recognised by its shape, not
// by its title, so the titles can be changed in Keystatic. What is not recognised is shown as text.

export type Fact = { label: string; text: string };
export type Color = { name: string; value: string };

export type Film = {
  tagline?: string;
  problem?: { lead: string; items: Fact[] };
  persona?: { title: string; photo: Picture; name: string; about: string[]; notes: { title: string; items: string[] }[]; quote?: string };
  path?: { title: string; screens: (Picture & { caption?: string })[] };
  sketch?: { title: string; pictures: Picture[] };
  kit?: { title: string; colors: Color[]; heading?: string; text?: string; buttons: string[] };
  /** Everything else, as it was written. */
  rest: unknown[];
};

type Section = { heading?: Node; title: string; nodes: unknown[] };

/** A paragraph "**Label.** Text" as two strings. */
function factOf(node: Node): Fact {
  const [first, ...others] = node.children ?? [];
  return {
    label: textOf(first).replace(/[.:]$/, ""),
    text: others.map(textOf).join("").replace(/^[,\s]+/, "").replace(/\.$/, ""),
  };
}

export function readFilm(content: unknown, sizes: Record<string, PictureSize>): Film {
  const sections: Section[] = [];
  for (const node of isNode(content) ? (content.children ?? []) : []) {
    if (isNode(node) && node.name === "Heading" && Number(node.attributes?.level) <= 2) sections.push({ heading: node, title: textOf(node), nodes: [] });
    else if (sections.length > 0) sections.at(-1)!.nodes.push(node);
    else sections.push({ title: "", nodes: [node] });
  }

  const film: Film = { rest: [] };
  for (const section of sections) {
    const { title, nodes } = section;
    const blocks = toBlocks(nodes, sizes);
    const pictures = blocks.flatMap((block) => (block.kind === "gallery" ? block.pictures : []));
    const facts = blocks.flatMap((block) => (block.kind === "facts" ? block.items.map(factOf) : []));
    const colors = blocks.find((block) => block.kind === "colors");
    const route = blocks.some((block) => block.kind === "route");
    const paragraphs = nodes.filter((node): node is Node => isNode(node) && node.name === "Paragraph");

    if (!film.tagline && title && nodes.length === 0) {
      film.tagline = title;
    } else if (!film.kit && colors) {
      const fonts = paragraphs.map(textOf).join(" ");
      film.kit = {
        title,
        colors: colors.colors,
        heading: fonts.match(/Headings:\s*([^.]+)\./)?.[1],
        text: fonts.match(/Text:\s*([^.]+)\./)?.[1],
        buttons: [...fonts.matchAll(/“([^”]+)”/g)].map((match) => match[1]),
      };
    } else if (!film.path && route && pictures.length > 0) {
      // A short line after a picture is what is said about that screen.
      const screens: (Picture & { caption?: string })[] = [];
      for (const block of blocks) {
        if (block.kind === "gallery") screens.push(...block.pictures.map((picture) => ({ ...picture })));
        if (block.kind === "line" && screens.length > 0) screens.at(-1)!.caption = textOf(block.node);
      }
      film.path = { title, screens };
    } else if (!film.persona && pictures.length === 1 && facts.length > 0) {
      const [person, ...others] = facts;
      const quote = nodes.find((node) => isNode(node) && node.name === "Quote");
      film.persona = {
        title,
        photo: pictures[0],
        name: person.label,
        about: person.text.split(/,\s*/),
        notes: others.map((fact) => ({ title: fact.label, items: fact.text.split(/[,;]\s*/) })),
        quote: quote ? textOf(quote) : undefined,
      };
    } else if (!film.sketch && pictures.length === 2) {
      film.sketch = { title, pictures };
    } else if (!film.problem && facts.length > 1 && pictures.length === 0) {
      const lead = paragraphs[0];
      const first = lead?.children?.[0];
      film.problem = { lead: lead && !(isNode(first) && first.name === "strong") ? textOf(lead) : title, items: facts };
    } else {
      film.rest.push(...(section.heading ? [section.heading] : []), ...nodes);
    }
  }
  return film;
}
