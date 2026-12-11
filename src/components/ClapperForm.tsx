"use client";

import type { ComponentProps, ReactNode } from "react";
import { Button } from "./Button";

export type ClapperFormProps = {
  /** Рядки дошки: поля `FormField` з `variant="board"`. */
  children: ReactNode;
  /** Скільки полів уже заповнено правильно. */
  done: number;
  /** Скільки полів усього. */
  total?: number;
  /** Текст кнопки. */
  submitLabel?: string;
  /** Форма надсилається: кнопка вимкнена. */
  pending?: boolean;
  /** Текст кнопки під час надсилання. */
  pendingLabel?: string;
  /** Пояснення під вимкненою кнопкою. */
  pendingReason?: string;
  /** Серверна функція або дія форми. */
  action?: ComponentProps<"form">["action"];
  /** Дія перед надсиланням. */
  onSubmit?: ComponentProps<"form">["onSubmit"];
};

const STRIPES = 11;

/** The corners of a stripe. With `flush` the first and the last one fill the end of the stick up to its edge. */
function stripePoints(index: number, flush: boolean) {
  const x = index * 80;
  if (flush && index === 0) return "0,0 40,0 80,56 0,56";
  if (flush && index === STRIPES - 1) return `${x},0 ${x + 80},0 ${x + 80},56 ${x + 40},56`;
  return `${x},0 ${x + 40},0 ${x + 80},56 ${x + 40},56`;
}

/** A clapper stick: slanted stripes, the first `lit` of them gold. */
export function ClapperStick({ lit, flush = false }: { lit: number; flush?: boolean }) {
  return (
    <svg className="block h-auto w-full bg-surface" viewBox="0 0 880 56" aria-hidden="true">
      {Array.from({ length: STRIPES }, (_, index) => (
        <polygon
          className={`transition-colors duration-300 ${index < lit ? "fill-accent" : "fill-stripe"}`}
          key={index}
          points={stripePoints(index, flush)}
        />
      ))}
    </svg>
  );
}

/** Форма у вигляді кінохлопавки: що більше заповнено, то нижче опускається планка. */
export function ClapperForm({
  children,
  done,
  total = 3,
  submitLabel = "Action!",
  pending = false,
  pendingLabel = "Sending…",
  pendingReason = "Your message is on its way.",
  action,
  onSubmit,
}: ClapperFormProps) {
  const share = Math.min(1, Math.max(0, done / total));
  const ready = share === 1;
  const status = ready ? "Ready" : done === 0 ? "Waiting" : done === 1 ? "Lights" : "Camera";
  const lit = Math.ceil(share * STRIPES);

  return (
    <form className="w-full text-left" action={action} onSubmit={onSubmit} noValidate>
      {/* The open stick stands in this room */}
      <div className="aspect-clap-rise w-full" />
      <div
        className="origin-bottom-left transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ rotate: `${(share - 1) * 16}deg` }}
      >
        <ClapperStick lit={lit} />
      </div>
      <div className="mt-2">
        <ClapperStick lit={lit} />
      </div>
      <div className="mt-2 border-2 border-ink bg-surface px-3 py-3 phone:px-6">
        {children}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
          <p className={`font-mono text-caption uppercase tracking-brand ${ready ? "text-accent" : "text-ink-muted"}`}>
            Scene {done} / {total} · {status}
          </p>
          <Button
            type="submit"
            variant={ready ? "action" : "action-idle"}
            icon={false}
            disabled={pending}
            disabledReason={pendingReason}
          >
            {pending ? pendingLabel : submitLabel}
          </Button>
        </div>
      </div>
    </form>
  );
}
