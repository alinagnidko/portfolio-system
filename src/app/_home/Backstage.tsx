import { Button } from "@/components/Button";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { SectionTitle } from "@/components/SectionTitle";

const facts = [
  { value: "Figma", label: "main tool" },
  { value: "Bulgaria", label: "based in" },
];

/** About me, and the resume. */
export function Backstage() {
  return (
    <section className="anchor-section screen-block relative py-section" id="backstage" aria-labelledby="backstage-title">
      {/* Where "Resume" in the menu leads: the whole block on wide screens, the button on narrow ones */}
      <span className="anchor-bottom absolute max-nav:bottom-8 nav:top-0" id="resume" />
      <div className="mx-auto flex w-full max-w-content flex-col items-center gap-8 px-6 nav:flex-row nav:px-gutter">
        {/* Replace with the photo (next/image, aspect-portrait) when it is ready. */}
        <PhotoPlaceholder />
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
            {/* Add the PDF, then give the button its href and remove "disabled". */}
            <Button variant="secondary" icon={false} disabled disabledReason="The PDF is coming soon.">
              Download résumé (PDF)
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
