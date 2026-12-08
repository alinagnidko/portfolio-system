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
        <Stick lit={lit} />
      </div>
      <div className="mt-2">
        <Stick lit={lit} />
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
