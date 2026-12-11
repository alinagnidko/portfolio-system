import Image from "next/image";
import photo from "@/assets/about/photo.jpg";
import { Button } from "@/components/Button";
import { SectionTitle } from "@/components/SectionTitle";
import { resume } from "./contacts";

const facts = [
  { value: "Figma", label: "main tool" },
  { value: "Bulgaria", label: "based in · ready to relocate" },
];

/** About me, and the resume. */
export function Backstage() {
  return (
    <section className="anchor-section screen-block relative py-section" id="backstage" aria-labelledby="backstage-title">
      {/* Where "Resume" in the menu leads: the whole block on wide screens, the button on narrow ones */}
      <span className="anchor-bottom absolute max-nav:bottom-8 nav:top-0" id="resume" />
      <div className="mx-auto flex w-full max-w-content flex-col items-center gap-8 px-6 nav:flex-row nav:px-gutter">
        <Image
          className="aspect-portrait h-auto w-full max-w-photo shrink-0 object-cover"
          src={photo}
          alt="Alina Hnidko in a red cinema seat with a bucket of popcorn"
          sizes="(min-width: 64rem) 26rem, 100vw"
        />
        <div className="flex flex-1 flex-col items-start gap-6 short:gap-3">
          <SectionTitle id="backstage-title">Backstage</SectionTitle>
          <p className="text-lead text-ink">
            I’m a UI/UX designer with a customer-service background. Working in a coffee shop taught
            me to understand what people need and solve their problems quickly — I bring the same
            approach to interfaces.
          </p>
          <ul className="flex flex-col gap-2 text-copy text-ink">
            <li>IT School GoIT — UI/UX Design, 2026</li>
            <li>Dnipro College of Technology and Economics — Software Development</li>
          </ul>
          <dl className="flex flex-wrap gap-8">
            {facts.map((fact) => (
              <div className="flex flex-col-reverse gap-2" key={fact.label}>
                <dt className="font-mono text-caption text-ink-muted">{fact.label}</dt>
                <dd className="font-display text-title font-bold text-accent">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div>
            <Button variant="secondary" icon={false} href={resume} download>
              Download résumé (PDF)
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
