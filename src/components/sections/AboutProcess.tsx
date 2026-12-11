import Image from "next/image";
import arrows from "@/assets/about/popcorn-arrows.svg";
import bucket from "@/assets/about/popcorn-bucket.svg";
import character from "@/assets/about/popcorn-character.svg";
import kernels from "@/assets/about/popcorn-kernels.svg";
import pot from "@/assets/about/popcorn-pot.svg";
import { PopcornStep } from "@/components/PopcornStep";
import { SectionTitle } from "@/components/SectionTitle";

const steps = [
  { image: kernels, caption: "I collect the kernels", label: "01 · Competitor research" },
  { image: character, caption: "meet the main character", label: "02 · Persona" },
  { image: pot, caption: "let’s see if it pops", label: "03 · Prototype" },
  { image: bucket, caption: "ready to serve!", label: "04 · Finished design" },
];

/** How I work: from kernels to a full bucket of popcorn. */
export function AboutProcess() {
  return (
    <section id="process" className="anchor-section screen-block bg-surface py-section" aria-labelledby="process-title">
      <div className="mx-auto flex w-full max-w-content flex-col items-center gap-8 px-6 nav:px-gutter">
        <SectionTitle id="process-title" subtitle="every idea starts small">
          How I work
        </SectionTitle>
        <div className="relative w-full">
          <ol className="grid gap-8 phone:grid-cols-2 nav:grid-cols-4">
            {steps.map((step) => (
              <PopcornStep key={step.label} {...step} />
            ))}
          </ol>
          {/* Arrows between the drawings, only while all four stand in one row */}
          <Image className="pointer-events-none absolute inset-x-0 top-1/4 hidden h-auto w-full nav:block" src={arrows} alt="" />
        </div>
      </div>
    </section>
  );
}
