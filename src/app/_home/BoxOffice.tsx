import { SectionTitle } from "@/components/SectionTitle";
import { Ticket } from "@/components/Ticket";
import { behance, email, linkedin, telegram } from "./contacts";

const rows = [{ label: "Email", text: email, href: `mailto:${email}` }, telegram, linkedin, behance];

/** Contacts, drawn as a cinema ticket with a tear-off stub. */
export function BoxOffice() {
  return (
    <section
      className="anchor-section screen-block flex flex-col items-center gap-8 px-4 py-section text-center phone:px-6"
      id="box-office"
      aria-labelledby="box-office-title"
    >
      <SectionTitle id="box-office-title">Get a ticket</SectionTitle>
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
