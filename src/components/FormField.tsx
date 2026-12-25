import { useId, type ChangeEventHandler, type HTMLInputAutoCompleteAttribute } from "react";

export type FormFieldProps = {
  /** Підпис над полем. Обов'язковий. */
  label: string;
  /** Вигляд: `box` (окреме поле з рамкою) або `board` (рядок на дошці кінохлопавки). */
  variant?: "box" | "board";
  /** Лише для `board`: поле заповнене правильно, праворуч з'являється «✓ Take». */
  done?: boolean;
  /** Власний `id` поля, щоб на нього могло вести посилання зі зведення помилок. Без нього `id` створюється сам. */
  id?: string;
  /** Назва поля, під якою значення надсилається з форми. */
  name?: string;
  /** Багаторядкове поле для повідомлення. `type` тоді не діє. */
  multiline?: boolean;
  /** Тип поля: впливає на клавіатуру на телефоні й перевірку браузера. */
  type?: "text" | "email" | "tel" | "url";
  /** Підказка браузеру для автозаповнення: `name`, `email`, `tel`, `off` тощо. */
  autoComplete?: HTMLInputAutoCompleteAttribute;
  /** Підказка під полем, наприклад про ліміт. Поки є помилка, замість неї показується текст помилки. */
  hint?: string;
  /** Приклад у порожньому полі. Не замінює підпис. */
  placeholder?: string;
  /** Початкове значення. Далі поле саме зберігає те, що вводять. */
  defaultValue?: string;
  /** Значення, яким керує код. Використовуйте разом з `onChange`. */
  value?: string;
  /** Дія після кожної зміни тексту. */
  onChange?: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  /** Поле обов'язкове для заповнення. */
  required?: boolean;
  /** Стан помилки. Не показується, коли поле вимкнене. */
  error?: boolean;
  /** Текст помилки під полем: що не так і як виправити. Без слова «Error», воно додається саме. */
  errorText?: string;
  /** Вимкнене поле: його не можна заповнити, значення не надсилається. */
  disabled?: boolean;
};

const styles = {
  wrapper: "flex w-full flex-col gap-2 font-sans",
  label: "text-body text-ink",
  labelDisabled: "text-body text-ink-muted",
  input:
    "w-full rounded-control border bg-surface px-4 py-3 text-body text-ink transition-colors duration-200 ease-out enabled:active:bg-board placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:border-dashed disabled:bg-transparent disabled:text-ink-muted",
  inputDefault: "border-ink-muted enabled:hover:border-ink enabled:focus-visible:border-accent",
  inputError: "border-danger",
  error: "flex items-start gap-2 text-caption text-danger",
  errorIcon: "size-4 shrink-0 fill-none stroke-current",
  // A line of the clapperboard: the frame of the whole line shows where the focus is
  row: "flex w-full flex-col border px-4 py-2 short:py-1 font-sans transition-colors duration-200 ease-out focus-within:border-accent focus-within:bg-board/50 has-enabled:active:bg-board",
  rowDefault: "border-transparent border-b-divider not-focus-within:has-enabled:hover:border-b-ink-muted",
  rowError: "border-danger",
  rowLabel: "font-mono text-caption uppercase tracking-label transition-colors duration-200",
  rowInput: "w-full bg-transparent text-copy text-ink outline-none placeholder:text-ink-muted disabled:cursor-not-allowed disabled:text-ink-muted",
};

function ErrorIcon() {
  return (
    <svg className={styles.errorIcon} viewBox="0 0 16 16" strokeWidth="1.5" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" />
      <path d="M8 4.5v4.25M8 11v.5" strokeLinecap="round" />
    </svg>
  );
}

/** Поле форми з підписом над ним і повідомленням про помилку під ним: один рядок або кілька. */
export function FormField({
  label,
  variant = "box",
  done = false,
  id,
  name,
  multiline = false,
  type = "text",
  autoComplete,
  hint,
  placeholder,
  defaultValue,
  value,
  onChange,
  required = false,
  error = false,
  errorText = "Check this field.",
  disabled = false,
}: FormFieldProps) {
  const ownId = useId();
  const fieldId = id || ownId;
  const errorId = `${fieldId}-error`;
  const showError = error && !disabled;
  const hintId = `${fieldId}-hint`;
  const showHint = Boolean(hint) && !showError;
  const board = variant === "board";
  const field = {
    className: board
      ? `${styles.rowInput} ${multiline ? "field-sizing-content max-h-24 resize-none" : ""}`
      : `${styles.input} ${showError ? styles.inputError : styles.inputDefault}`,
    id: fieldId,
    name,
    autoComplete,
    placeholder,
    defaultValue,
    value,
    onChange,
    required,
    disabled,
    "aria-invalid": showError || undefined,
    "aria-describedby": showError ? errorId : showHint ? hintId : undefined,
  };

  const control = multiline ? <textarea {...field} rows={board ? 2 : 4} /> : <input {...field} type={type} />;
  const labelElement = (
    <label
      className={board ? `${styles.rowLabel} ${done ? "text-accent" : "text-ink-muted"}` : disabled ? styles.labelDisabled : styles.label}
      htmlFor={fieldId}
    >
      {label}
    </label>
  );

  return (
    <div className={board ? `${styles.row} ${showError ? styles.rowError : styles.rowDefault}` : styles.wrapper}>
      {board ? (
        <div className="flex items-center justify-between gap-4">
          {labelElement}
          <span
            className={`shrink-0 font-mono text-caption uppercase tracking-brand ${done ? "text-accent" : "text-ink-muted"}`}
            aria-hidden="true"
          >
            {done ? "✓ Take" : "—"}
          </span>
        </div>
      ) : (
        labelElement
      )}
      {control}
      {showHint && (
        <p className="text-caption text-ink-muted" id={hintId}>
          {hint}
        </p>
      )}
      {showError && (
        <p className={styles.error} id={errorId}>
          <ErrorIcon />
          <span>
            {/* Heard by screen readers only: the icon and the colour say it to the eye */}
            <span className="sr-only">
              Error:{" "}
            </span>
            {errorText}
          </span>
        </p>
      )}
    </div>
  );
}
