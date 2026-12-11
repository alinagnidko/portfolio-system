import { ContactForm } from "@/app/_home/ContactForm";
import { behance, email, linkedin, resume, telegram } from "@/app/_home/contacts";
import { Button } from "@/components/Button";
import { ContactList } from "@/components/ContactList";

const channels = [{ label: "Email", text: email, href: `mailto:${email}` }, telegram, linkedin, behance];

/** The contacts page: the channels and the resume on one side, the message clapperboard on the other. */
export function ContactTicket() {
  return (
    <section
      className="py-section nav:flex nav:min-h-below-header nav:flex-col nav:justify-center nav:scroll-mt-bar short:py-2"
      id="contact-form"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto grid w-full max-w-content items-center gap-8 px-6 nav:grid-cols-2 nav:px-gutter">
        <div className="flex w-full max-w-card flex-col items-start gap-4 short:gap-2">
          <h1 className="font-display text-title font-bold uppercase text-ink" id="contact-title">
            Get a ticket
          </h1>
          <p className="font-hand text-time font-bold text-accent">fill in the slate</p>
          <p className="font-serif text-lead text-ink-muted">I solemnly swear I’m up to good design.</p>
          <ContactList items={channels} />
          <div className="flex w-full flex-col">
            <Button variant="secondary" icon={false} stretch href={resume} download>
              Get my résumé · PDF
            </Button>
          </div>
          <p className="font-mono text-caption text-ink-muted">
            <span className="text-success" aria-hidden="true">
              ●{" "}
            </span>
            open to full-time roles
            <br />
            Bulgaria · ready to relocate
          </p>
        </div>
        <div className="min-w-0">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
