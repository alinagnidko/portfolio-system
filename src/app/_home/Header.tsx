import Link from "next/link";
import { Button } from "@/components/Button";
import { Navigation } from "@/components/Navigation";

/** Site header: name on the left, menu in the middle, main action on the right. */
export function Header() {
  return (
    <header className="relative z-20 bg-canvas">
      <div className="mx-auto flex w-full max-w-content items-center gap-2 px-4 py-4 phone:gap-3 phone:px-6 nav:gap-6 nav:py-6">
        <Link
          className="mr-auto flex flex-col rounded-control whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent nav:flex-1"
          href="#top"
        >
          <span className="font-mono text-caption tracking-label text-accent max-phone:tracking-brand">DESIGN FILM STUDIO</span>
          <span className="font-display text-lead tracking-brand text-ink nav:text-heading">
            ALINA HNIDKO
          </span>
        </Link>
        <div className="max-nav:order-last">
          <Navigation />
        </div>
        <div className="flex justify-end nav:flex-1">
          <Button href="#box-office">Book a talk</Button>
        </div>
      </div>
    </header>
  );
}
