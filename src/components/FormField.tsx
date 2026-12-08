import { useId, type ChangeEventHandler } from "react";

export type FormFieldProps = {
  /** Підпис над полем. Обов'язковий. */
  label: string;
  /** Назва поля, під якою значення надсилається з форми. */
  name?: string;
  /** Тип поля: впливає на клавіатуру на телефоні й перевірку браузера. */
  type?: "text" | "email" | "tel" | "url";
  /** Приклад у порожньому полі. Не замінює підпис. */
  placeholder?: string;
  /** Початкове значення. Далі поле саме зберігає те, що вводять. */
  defaultValue?: string;
  /** Значення, яким керує код. Використовуйте разом з `onChange`. */
  value?: string;
  /** Дія після кожної зміни тексту. */
  onChange?: ChangeEventHandler<HTMLInputElement>;
  /** Поле обов'язкове для заповнення. */
  required?: boolean;
  /** Стан помилки. Не показується, коли поле вимкнене. */
  error?: boolean;
  /** Текст помилки під полем: що не так і як виправити. */
  errorText?: string;
  /** Вимкнене поле: його не можна заповнити, значення не надсилається. */
  disabled?: boolean;
};

const styles = {
  wrapper: "flex w-full flex-col gap-2 font-sans",
  label: "text-body text-ink",
  labelDisabled: "text-body text-ink-muted",
  input:
    "w-full rounded-control border bg-surface px-4 py-3 text-body text-ink transition-colors placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:border-dashed disabled:bg-transparent disabled:text-ink-muted",
  inputDefault: "border-ink-muted enabled:hover:border-ink",
  inputError: "border-danger",
  error: "flex items-start gap-2 text-caption text-danger",
  errorIcon: "size-4 shrink-0 fill-none stroke-current",
};

function ErrorIcon() {
  return (
    <svg className={styles.errorIcon} viewBox="0 0 16 16" strokeWidth="1.5" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" />
      <path d="M8 4.5v4.25M8 11v.5" strokeLinecap="round" />
    </svg>
  );
}

/** Текстове поле форми з підписом над ним і повідомленням про помилку під ним. */
export function FormField({
  label,
  name,
  type = "text",
  placeholder,
  defaultValue,
  value,
  onChange,
  required = false,
  error = false,
  errorText = "Check this field.",
  disabled = false,
}: FormFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const showError = error && !disabled;

  return (
    <div className={styles.wrapper}>
      <label className={disabled ? styles.labelDisabled : styles.label} htmlFor={id}>
        {label}
      </label>
      <input
        className={`${styles.input} ${showError ? styles.inputError : styles.inputDefault}`}
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        defaultValue={defaultValue}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        aria-invalid={showError || undefined}
        aria-describedby={showError ? errorId : undefined}
      />
      {showError && (
        <p className={styles.error} id={errorId}>
          <ErrorIcon />
          <span>{errorText}</span>
        </p>
      )}
    </div>
  );
}
