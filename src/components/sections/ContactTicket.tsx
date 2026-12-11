import { BoxOffice } from "@/app/_home/BoxOffice";
import { resume } from "@/app/_home/contacts";
import { Button } from "@/components/Button";

/** The contacts page: the ticket with the message clapperboard, and the resume. */
export function ContactTicket() {
  return (
    <>
      <h1 className="sr-only">Call sheet</h1>
      <BoxOffice id="contact-form" subtitle="open to full-time roles · Bulgaria · ready to relocate" alone>
        <Button variant="secondary" icon={false} href={resume} download>
          Get my résumé · PDF
        </Button>
      </BoxOffice>
    </>
  );
}
