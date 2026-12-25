"use client";

import Link from "next/link";
import { useId, type MouseEvent, type MouseEventHandler, type ReactNode } from "react";

export type ButtonProps = {
  /** Текст кнопки. */
  children: ReactNode;
  /** Вигляд: `primary` (основна) для головної дії, `secondary` (другорядна) для решти, `action` (кадр плівки, що світиться) і `action-idle` (темний кадр) для «Action!» на хлопавці. */
  variant?: "primary" | "secondary" | "action" | "action-idle";
  /** Розмір: `md` (звичайний) або `lg` (великий). */
  size?: "md" | "lg";
  /** Значок кінохлопавки перед текстом. */
  icon?: boolean;
  /** На екрані, вужчому за `breakpoint-nav`, кнопка займає всю ширину. Батьківський блок має бути flex-колонкою. */
  stretch?: boolean;
  /** Вимкнений стан (`aria-disabled`): кнопка лишається у фокусі, але натискання нічого не робить. */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою: чому вона недоступна. Показується лише разом із `disabled`. */
  disabledReason?: string;
  /** Адреса переходу. Якщо задана й кнопка не вимкнена, це посилання. */
  href?: string;
  /** `href` веде на файл, який треба завантажити. */
  download?: boolean;
  /** Тип кнопки у формі. Не діє, коли задано `href`. */
  type?: "button" | "submit";
  /** Дія після натискання. Не викликається, коли кнопка вимкнена. */
  onClick?: MouseEventHandler<HTMLElement>;
};

const base =
  "group relative inline-flex items-center justify-center gap-3 rounded-control border font-display font-medium text-body uppercase tracking-label whitespace-nowrap transition duration-200 ease-out motion-safe:not-aria-disabled:active:scale-95 before:pointer-events-none before:absolute before:inset-frame before:rounded-frame before:border before:border-current before:opacity-35 aria-disabled:before:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-disabled:cursor-not-allowed aria-disabled:border-dashed aria-disabled:border-ink-muted aria-disabled:bg-transparent aria-disabled:text-ink-muted";

const variants = {
  primary:
    "border-accent bg-accent text-canvas not-aria-disabled:hover:border-accent-hover not-aria-disabled:hover:bg-accent-hover not-aria-disabled:focus-visible:border-accent-hover not-aria-disabled:focus-visible:bg-accent-hover",
  secondary:
    "border-ink-muted text-ink not-aria-disabled:hover:border-accent not-aria-disabled:hover:text-accent not-aria-disabled:focus-visible:border-accent not-aria-disabled:focus-visible:text-accent not-aria-disabled:active:bg-accent/15",
  // A film frame: holes above and below the label. Dark while idle, gold when ready.
  action: "border-transparent bg-accent text-canvas before:hidden not-aria-disabled:hover:bg-accent-hover not-aria-disabled:focus-visible:bg-accent-hover",
  "action-idle": "border-transparent bg-board text-ink-muted before:hidden not-aria-disabled:hover:text-ink not-aria-disabled:focus-visible:text-ink not-aria-disabled:active:text-accent",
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
        className="origin-bottom-left transform-fill motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-not-aria-disabled:group-hover:-rotate-12 motion-safe:group-not-aria-disabled:group-focus-visible:-rotate-12"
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
  stretch = false,
  disabled = false,
  disabledReason = "This action is not available yet.",
  href,
  download = false,
  type = "button",
  onClick,
}: ButtonProps) {
  const reasonId = useId();
  // A film frame brings its own padding.
  const frame = variant === "action" || variant === "action-idle";
  const width = stretch ? "max-nav:self-stretch" : "";
  const className = `${base} ${variants[variant]} ${frame ? "px-2" : sizes[size]} ${width}`;
  const holes = <span className={`film-sprockets block w-full ${variant === "action" ? "text-canvas" : "text-paper-muted"}`} aria-hidden="true" />;
  const content = frame ? (
    <span className="flex flex-col">
      {holes}
      <span className={`rounded-frame px-6 py-2 ${variant === "action" ? "bg-ink group-aria-disabled:bg-transparent" : ""}`}>{children}</span>
      {holes}
    </span>
  ) : (
    <>
      {icon && <ClapperIcon compact={size === "md"} />}
      <span>{children}</span>
    </>
  );

  // The wrapper is always there, so the button keeps keyboard focus when it becomes disabled.
  return (
    <span className={`inline-flex flex-col items-center gap-2 ${width}`}>
      {href && !disabled && download ? (
        // A file, not a page: a plain link, so that the router does not try to open it
        <a className={className} href={href} download onClick={onClick}>
          {content}
        </a>
      ) : href && !disabled ? (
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
