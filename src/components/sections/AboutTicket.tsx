import { behance, email, linkedin, telegram } from "@/app/_home/contacts";
import { SectionTitle } from "@/components/SectionTitle";
import { Ticket } from "@/components/Ticket";

const rows = [{ label: "Email", text: email, href: `mailto:${email}` }, telegram, linkedin, behance];

/** Contacts on a cinema ticket, as on the home page, but the button writes an email. */
export function AboutTicket() {
  return (
    <section id="ticket" className="anchor-section screen-block flex flex-col items-center gap-8 px-4 py-section text-center phone:px-6" aria-labelledby="ticket-title">
      <SectionTitle id="ticket-title" subtitle="I solemnly swear I’m up to good design." subtitleFont="serif">
        Get a ticket
      </SectionTitle>
      <div className="w-full text-left">
        <Ticket
          eyebrow="Admit one · open to work"
          name="Alina Hnidko"
          rows={rows}
          stubLabel="Showtime"
          stubTitle="Today"
          stubText="open to full-time UX/UI roles"
          actionLabel="Write an email"
          actionHref={`mailto:${email}`}
        />
      </div>
    </section>
  );
}
