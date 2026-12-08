"use client";

import { useState, type FormEvent, type ReactNode } from "react";

export type ClapperValues = {
  name: string;
  contact: string;
  notes: string;
};

export type ClapperFormProps = {
  /** Дія після натискання «Action!», коли всі три поля заповнені. */
  onSend?: (values: ClapperValues) => void;
};

const empty: ClapperValues = { name: "", contact: "", notes: "" };
const statuses = ["Waiting", "Lights", "Camera", "Ready"];
const STRIPES = 11;

const control =
  "w-full bg-transparent text-copy text-ink outline-none placeholder:text-ink-muted";

/** A clapper stick: slanted stripes, the first `lit` of them gold. */
function Stick({ lit }: { lit: number }) {
  return (
    <svg className="block h-auto w-full bg-surface" viewBox="0 0 880 56" aria-hidden="true">
      {Array.from({ length: STRIPES }, (_, index) => (
        <polygon
          className={`transition-colors duration-300 ${index < lit ? "fill-accent" : "fill-stripe"}`}
          key={index}
          points={`${index * 80},0 ${index * 80 + 40},0 ${index * 80 + 80},56 ${index * 80 + 40},56`}
        />
      ))}
    </svg>
  );
}

/** One line of the board. The line in use gets a gold frame. */
function Row({ label, done, children }: { label: string; done: boolean; children: ReactNode }) {
  return (
    <label className="group flex items-center justify-between gap-4 border border-transparent border-b-divider px-4 py-1 focus-within:border-accent">
      <span className="flex min-w-0 flex-1 flex-col">
        <span
          className={`font-mono text-caption uppercase tracking-label group-focus-within:text-accent ${done ? "text-accent" : "text-ink-muted"}`}
        >
          {label}
        </span>
        {children}
      </span>
      <span
        className={`shrink-0 font-mono text-caption uppercase tracking-brand ${done ? "text-accent" : "text-ink-muted"}`}
        aria-hidden="true"
      >
        {done ? "✓ Take" : "—"}
      </span>
    </label>
  );
}

/** Форма повідомлення у вигляді кінохлопавки: що більше заповнено, то нижче опускається планка. */
export function ClapperForm({ onSend }: ClapperFormProps) {
  const [values, setValues] = useState(empty);

  const done = {
    name: values.name.trim() !== "",
    contact: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.contact.trim()),
    notes: values.notes.trim() !== "",
  };
  const count = Object.values(done).filter(Boolean).length;
  const ready = count === 3;
  const lit = Math.ceil((count / 3) * STRIPES);

  const set = (key: keyof ClapperValues) => (event: { target: { value: string } }) =>
    setValues((current) => ({ ...current, [key]: event.target.value }));

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (ready) onSend?.(values);
  }

  return (
    <form className="mx-auto w-full max-w-clapper text-left" onSubmit={submit}>
      {/* The room above is where the open stick stands: its far end rises by a quarter of the width */}
      <div className="flex flex-col gap-1 pt-[26%]">
        <div
          className="origin-bottom-left transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ rotate: `${((3 - count) * -16) / 3}deg` }}
        >
          <Stick lit={lit} />
        </div>
        <Stick lit={lit} />
      </div>
      <div className="mt-1 border-2 border-ink bg-surface px-3 pt-2 pb-3 phone:px-6">
        <Row label="Director" done={done.name}>
          <input
            className={control}
            name="name"
            autoComplete="name"
            placeholder="Your name"
            value={values.name}
            onChange={set("name")}
          />
        </Row>
        <Row label="Contact" done={done.contact}>
          <input
            className={control}
            name="contact"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            value={values.contact}
            onChange={set("contact")}
          />
        </Row>
        <Row label="Notes" done={done.notes}>
          <textarea
            className={`${control} field-sizing-content max-h-24 resize-none`}
            name="notes"
            rows={1}
            placeholder="What is the story?"
            value={values.notes}
            onChange={set("notes")}
          />
        </Row>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
          <p
            className={`font-mono text-caption uppercase tracking-brand ${ready ? "text-accent" : "text-ink-muted"}`}
            role="status"
          >
            Scene {count} / 3 · {statuses[count]}
          </p>
          <button
            className="cursor-pointer rounded-control bg-curtain px-8 py-2 font-display text-lead font-bold uppercase tracking-brand text-ink transition-colors hover:bg-curtain-shade focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-disabled:cursor-not-allowed aria-disabled:bg-board aria-disabled:text-ink-muted"
            type="submit"
            aria-disabled={!ready}
          >
            Action!
          </button>
        </div>
      </div>
    </form>
  );
}
