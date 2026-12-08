"use client";

import Link from "next/link";
import { useId, type MouseEvent, type MouseEventHandler, type ReactNode } from "react";

export type ButtonProps = {
  /** Текст кнопки. */
  children: ReactNode;
  /** Вигляд: `primary` (основна) для головної дії, `secondary` (другорядна) для решти, `action` (кремовий кіноквиток) для «Action!» на хлопавці. */
  variant?: "primary" | "secondary" | "action";
  /** Розмір: `md` (звичайний) або `lg` (великий). */
  size?: "md" | "lg";
  /** Значок кінохлопавки перед текстом. */
  icon?: boolean;
  /** Вимкнений стан (`aria-disabled`): кнопка лишається у фокусі, але натискання нічого не робить. */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою: чому вона недоступна. Показується лише разом із `disabled`. */
  disabledReason?: string;
  /** Адреса переходу. Якщо задана й кнопка не вимкнена, це посилання. */
  href?: string;
  /** Тип кнопки у формі. Не діє, коли задано `href`. */
  type?: "button" | "submit";
  /** Дія після натискання. Не викликається, коли кнопка вимкнена. */
  onClick?: MouseEventHandler<HTMLElement>;
};

const base =
  "group relative inline-flex items-center justify-center gap-3 rounded-control border font-display font-medium text-body uppercase tracking-label whitespace-nowrap transition-colors before:pointer-events-none before:absolute before:inset-frame before:rounded-frame before:border before:border-current before:opacity-35 aria-disabled:before:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-disabled:cursor-not-allowed aria-disabled:border-dashed aria-disabled:border-ink-muted aria-disabled:bg-transparent aria-disabled:text-ink-muted";

const variants = {
  primary:
    "border-accent bg-accent text-canvas not-aria-disabled:hover:border-accent-hover not-aria-disabled:hover:bg-accent-hover",
  secondary:
    "border-ink-muted text-ink not-aria-disabled:hover:border-accent not-aria-disabled:hover:text-accent",
  // The ticket itself is a layer behind the text: its notches would cut off the focus outline
  action: "isolate border-transparent text-canvas before:hidden",
};

const sizes = {
  md: "px-6 py-3 max-phone:px-3 max-phone:text-caption",
  lg: "px-8 py-4",
};

/** A disabled button stays focusable, so the click (and a form submit) is cancelled here. */
function ignoreClick(event: MouseEvent) {
  event.preventDefault();
  event.stopPropagation();
}

/** The clapperboard: its top bar lifts when an active button is hovered or focused. */
function ClapperIcon({ compact }: { compact: boolean }) {
  return (
    <svg
      className={`size-icon shrink-0 overflow-visible fill-current ${compact ? "max-phone:hidden" : ""}`}
      viewBox="0 0 22 20"
      aria-hidden="true"
    >
      <rect x="1.5" y="8.5" width="19" height="10" rx="1.6" />
      <path
        className="origin-bottom-left transform-fill motion-safe:transition-transform motion-safe:group-not-aria-disabled:group-hover:-rotate-12 motion-safe:group-not-aria-disabled:group-focus-visible:-rotate-12"
        fillRule="evenodd"
        d="M1.5 4.1a1.6 1.6 0 0 1 1.6-1.6h15.8a1.6 1.6 0 0 1 1.6 1.6V7.5H1.5zM6.2 2.5h2.6l-2.6 5h-2.6zM11.9 2.5h2.6l-2.6 5h-2.6zM17.6 2.5h2.5v5h-.2z"
      />
    </svg>
  );
}

/** Кнопка сайту: основна або другорядна дія, звичайна кнопка або посилання. */
export function Button({
  children,
  variant = "primary",
  size = "md",
  icon = true,
  disabled = false,
  disabledReason = "This action is not available yet.",
  href,
  type = "button",
  onClick,
}: ButtonProps) {
  const reasonId = useId();
  const className = `${base} ${variants[variant]} ${sizes[size]}`;
  const content = (
    <>
      {variant === "action" && (
        <span
          className="ticket-notches absolute inset-0 -z-10 bg-ink transition-colors group-hover:bg-accent-hover group-aria-disabled:hidden"
          aria-hidden="true"
        />
      )}
      {icon && <ClapperIcon compact={size === "md"} />}
      <span>{children}</span>
    </>
  );

  // The wrapper is always there, so the button keeps keyboard focus when it becomes disabled.
  return (
    <span className="inline-flex flex-col items-center gap-2">
      {href && !disabled ? (
        <Link className={className} href={href} onClick={onClick}>
          {content}
        </Link>
      ) : (
        <button
          className={className}
          type={type}
          aria-disabled={disabled || undefined}
          aria-describedby={disabled ? reasonId : undefined}
          onClick={disabled ? ignoreClick : onClick}
        >
          {content}
        </button>
      )}
      {disabled && (
        <span id={reasonId} className="font-sans text-caption text-ink-muted">
          {disabledReason}
        </span>
      )}
    </span>
  );
}
