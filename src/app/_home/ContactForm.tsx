"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { PopcornBurst } from "@/app/_motion/PopcornBurst";
import { ClapperForm } from "@/components/ClapperForm";
import { FormField } from "@/components/FormField";
import { TextLink } from "@/components/TextLink";
import { WrapCard } from "@/components/WrapCard";
import { sendMessage } from "./actions";
import { TRAP_NAME, fieldIds, fieldNames, initialState, isValid, texts, type FieldName } from "./contact-form";
import { email } from "./contacts";

/** The browser would leave the field under the header; this brings it to the middle and focuses it. */
function goToField(event: MouseEvent, name: FieldName) {
  event.preventDefault();
  const field = document.getElementById(fieldIds[name]);
  field?.focus({ preventScroll: true });
  field?.scrollIntoView({ block: "center" });
}

/** The contact form, drawn as a clapperboard. The server checks it and sends it as a letter. */
export function ContactForm({ onSent }: { onSent?: () => void }) {
  const [state, formAction, pending] = useActionState(sendMessage, initialState);
  const summary = useRef<HTMLDivElement>(null);
  const sending = useRef(false);
  const failure = useRef<HTMLParagraphElement>(null);
  // What is typed now: it moves the clapperboard. The fields themselves keep their own values.
  const [typed, setTyped] = useState(initialState.values);

  useEffect(() => {
    sending.current = false;
    if (state.status === "invalid") summary.current?.focus();
    if (state.status === "failed") failure.current?.focus();
    if (state.status === "success") onSent?.();
    // onSent is left out on purpose: only a new answer from the server counts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  /** A second press while the first one is on its way does nothing. */
  function guard(event: FormEvent<HTMLFormElement>) {
    if (sending.current) event.preventDefault();
    else sending.current = true;
  }

  const field = (name: FieldName) => ({
    variant: "board" as const,
    done: isValid[name](typed[name]),
    placeholder: texts.placeholders[name],
    onChange: (event: { target: { value: string } }) => {
      const { value } = event.target;
      setTyped((current) => ({ ...current, [name]: value }));
    },
    id: fieldIds[name],
    name,
    label: texts.labels[name],
    defaultValue: state.values[name],
    error: Boolean(state.errors[name]),
    errorText: state.errors[name],
  });

  return (
    <div className="flex w-full flex-col items-center gap-4 text-left nav:flex-row nav:justify-center nav:gap-0">
      {/* On a wide screen the messages stand beside the clapperboard, so the window needs no scrolling */}
      <div className={`flex w-full max-w-clapper flex-col gap-4 ${state.status === "invalid" || state.status === "failed" ? "nav:mr-4 nav:w-stub nav:shrink-0" : state.status === "success" ? "py-8" : "nav:w-0"}`}>
      {/* Always on the page, so that screen readers hear the text put into it */}
      <div role="status">
        {state.status === "success" && (
          <div className="relative">
            <WrapCard message={texts.success} />
            <PopcornBurst />
          </div>
        )}
        {state.status === "failed" && (
          <p
            className="rounded-control border border-danger bg-surface p-4 text-body text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            ref={failure}
            tabIndex={-1}
          >
            {texts.failure} <TextLink href={`mailto:${email}`}>{email}</TextLink>
          </p>
        )}
      </div>
          {state.status === "invalid" && (
            <div
              className="flex flex-col gap-2 rounded-control border border-danger bg-surface p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              ref={summary}
              tabIndex={-1}
              role="group"
              aria-labelledby="contact-errors-title"
            >
              <h3 className="font-display text-lead font-medium text-danger" id="contact-errors-title">
                {texts.summaryTitle}
              </h3>
              <ul className="flex flex-col gap-2 text-body text-ink">
                {fieldNames.map(
                  (name) =>
                    state.errors[name] && (
                      <li key={name}>
                        <a
                          className="rounded-control underline transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                          href={`#${fieldIds[name]}`}
                          onClick={(event) => goToField(event, name)}
                        >
                          {state.errors[name]}
                        </a>
                      </li>
                    ),
                )}
              </ul>
            </div>
          )}
      </div>
      {state.status !== "success" && (
        <div className="w-full max-w-clapper">
          <ClapperForm
            done={fieldNames.filter((name) => isValid[name](typed[name])).length}
            total={fieldNames.length}
            submitLabel={texts.submit}
            pending={pending}
            pendingLabel={texts.sending}
            pendingReason={texts.sendingReason}
            action={formAction}
            onSubmit={guard}
          >
            <FormField {...field("name")} autoComplete="name" />
            <FormField {...field("email")} type="email" autoComplete="email" />
            <FormField {...field("message")} hint={texts.hint} multiline />
            {/* Bot trap: not on screen, not in the Tab order, not read aloud */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-trap" lang="uk">
                Не заповнюйте це поле
              </label>
              <input id="contact-trap" name={TRAP_NAME} type="text" tabIndex={-1} autoComplete="off" />
            </div>
          </ClapperForm>
        </div>
      )}
    </div>
  );
}
