"use client";

import { useState } from "react";
import { ClapperForm } from "@/components/ClapperForm";
import { TextLink } from "@/components/TextLink";
import { email } from "./contacts";

/** The clapperboard form that takes the place of the ticket. Sending is not connected yet. */
export function MessageForm({ onBack }: { onBack: () => void }) {
  const [tried, setTried] = useState(false);

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <ClapperForm onSend={() => setTried(true)} />
      {tried && (
        <p className="text-center text-body text-ink-muted" role="status">
          Sending isn’t connected yet. Write to <TextLink href={`mailto:${email}`}>{email}</TextLink>
        </p>
      )}
      <button
        className="cursor-pointer rounded-control text-body text-ink-muted underline transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        type="button"
        onClick={onBack}
      >
        Back to ticket
      </button>
    </div>
  );
}
