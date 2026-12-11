"use client";

import { useState } from "react";
import { behance, linkedin } from "@/app/_home/contacts";
import { Button } from "@/components/Button";
import { TextLink } from "@/components/TextLink";

// A placeholder address: replace it with the real one.
const email = "hello@example.com";

/** The ways to reach me: in a row on wide screens, one under another on narrow ones. */
export function ContactChannels() {
  const [notice, setNotice] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setNotice("Пошту скопійовано.");
    } catch {
      setNotice("Не вдалося скопіювати. Виділіть адресу вручну.");
    }
  }

  return (
    <section className="bg-stage py-section" id="contact-channels" aria-label="Канали звʼязку" lang="uk">
      <div className="mx-auto flex w-full max-w-content flex-col gap-3 px-6 nav:px-gutter">
        <ul className="flex flex-col items-start gap-4 text-lead text-ink nav:flex-row nav:flex-wrap nav:items-center nav:justify-between">
          <li>
            <TextLink href={`mailto:${email}`}>{email}</TextLink>
          </li>
          <li className="flex flex-col self-stretch nav:self-auto">
            <Button variant="secondary" icon={false} stretch onClick={copy}>
              Скопіювати пошту
            </Button>
          </li>
          <li>
            <TextLink href={linkedin.href}>{linkedin.label}</TextLink>
          </li>
          <li>
            <TextLink href={behance.href}>{behance.label}</TextLink>
          </li>
          <li className="flex flex-col self-stretch nav:self-auto">
            {/* Add the PDF, then give the button its href and remove "disabled". */}
            <Button variant="secondary" icon={false} stretch disabled disabledReason="PDF скоро буде.">
              Резюме (PDF)
            </Button>
          </li>
        </ul>
        {/* Always on the page, so that screen readers hear the text put into it */}
        <p className="text-body text-ink-muted" role="status">
          {notice}
        </p>
      </div>
    </section>
  );
}
