"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { mendStub, tearStub } from "@/app/_motion/tear";
import { SectionTitle } from "@/components/SectionTitle";
import { Ticket } from "@/components/Ticket";
import { ContactForm } from "./ContactForm";
import { behance, email, linkedin, telegram } from "./contacts";

const rows = [{ label: "Email", text: email, href: `mailto:${email}` }, telegram, linkedin, behance];

/** Contacts, drawn as a cinema ticket. Its button opens the message form in a window over the page. */
type BoxOfficeProps = {
  id?: string;
  subtitle?: string;
  /** The block is the whole page: it fills the window under the header, which stays there. */
  alone?: boolean;
  /** What stands under the ticket. */
  children?: ReactNode;
};

/** Without props it is the block of the home page; other pages give their own. */
export function BoxOffice({ id = "box-office", subtitle, alone = false, children }: BoxOfficeProps) {
  const place = alone ? "nav:min-h-below-header nav:snap-start nav:justify-center nav:scroll-mt-bar" : "anchor-section screen-block screen-fill";
  const dialog = useRef<HTMLDialogElement>(null);
  const sent = useRef(false);
  const ticket = useRef<HTMLDivElement>(null);
  const torn = useRef<HTMLElement>(null);
  // A new number gives a fresh, empty form.
  const [take, setTake] = useState(0);

  /** The stub is torn off the ticket first, then the window opens. */
  function open() {
    const stub = ticket.current?.querySelector("button")?.parentElement;
    if (!stub) return dialog.current?.showModal();
    torn.current = stub;
    tearStub(stub, () => dialog.current?.showModal());
  }

  /** A click on the dimmed page around the window closes it. */
  function closeOutside(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === dialog.current) dialog.current?.close();
  }

  /** What was typed stays for the next opening, until it has been sent. */
  function closed() {
    if (torn.current) mendStub(torn.current);
    if (!sent.current) return;
    sent.current = false;
    setTake((number) => number + 1);
  }

  return (
    <section
      className={`${place} flex flex-col items-center gap-8 px-4 py-section text-center phone:px-6 short:gap-4 short:py-4`}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <SectionTitle id={`${id}-title`} subtitle={subtitle} subtitleFont="serif">
        Get a ticket
      </SectionTitle>
      <div className="w-full text-left" ref={ticket}>
        <Ticket
          eyebrow="Admit one · open to work"
          name="Alina Hnidko"
          rows={rows}
          stubLabel="Showtime"
          stubTitle="Today"
          stubText="open to full-time UX/UI roles"
          actionLabel="Write a message"
          onAction={open}
        />
      </div>
      {children}
      <dialog
        className="m-auto max-h-dvh w-full max-w-box-office rounded-card border border-line bg-canvas text-ink backdrop:bg-surface/97"
        ref={dialog}
        aria-label="Write a message"
        onClick={closeOutside}
        onClose={closed}
      >
        <div className="relative flex flex-col gap-2 p-4">
          <button
            className="cursor-pointer self-end rounded-control nav:absolute nav:top-4 nav:left-4 nav:z-10 font-mono text-caption uppercase tracking-label text-ink-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            type="button"
            onClick={() => dialog.current?.close()}
          >
            Close ✕
          </button>
          <ContactForm key={take} onSent={() => (sent.current = true)} />
        </div>
      </dialog>
    </section>
  );
}
