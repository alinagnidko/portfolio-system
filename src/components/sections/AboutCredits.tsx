import { CreditList } from "@/components/CreditList";
import { SectionTitle } from "@/components/SectionTitle";

const credits = [
  { role: "Training", lines: ["IT School GoIT — UI/UX Design, 2026"] },
  { role: "Education", lines: ["Dnipro College of Technology and Economics", "Software Development, 2026"] },
  { role: "Main tool", lines: ["Figma"] },
  { role: "Languages", lines: ["Ukrainian, Russian — native", "English, Bulgarian — elementary"] },
];

/** Training, education, tool and languages, set like closing credits. */
export function AboutCredits() {
  return (
    <section id="credits" className="anchor-section screen-block screen-fill bg-surface py-section" aria-labelledby="credits-title">
      <div className="mx-auto flex w-full max-w-content flex-col items-center gap-8 px-6 nav:px-gutter">
        <SectionTitle id="credits-title">Credits</SectionTitle>
        <CreditList items={credits} />
      </div>
    </section>
  );
}
