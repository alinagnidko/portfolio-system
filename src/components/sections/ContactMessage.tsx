import { ContactForm } from "@/app/_home/ContactForm";
import { SectionTitle } from "@/components/SectionTitle";

/** The same message form as on the home page, with its heading beside it on wide screens. */
export function ContactMessage() {
  return (
    <section className="py-section nav:scroll-mt-bar" id="contact-form" aria-labelledby="contact-form-title">
      <div className="mx-auto grid w-full max-w-content gap-8 px-6 nav:grid-cols-3 nav:px-gutter">
        <div lang="uk">
          <SectionTitle id="contact-form-title">Або напишіть тут</SectionTitle>
        </div>
        <div className="min-w-0 nav:col-span-2">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
