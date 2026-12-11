/** Heading of the contact page. The text is in Ukrainian, so the block says so. */
export function ContactIntro() {
  return (
    <section className="py-section" id="contact-intro" aria-labelledby="contact-intro-title" lang="uk">
      <div className="mx-auto flex w-full max-w-content flex-col gap-4 px-6 nav:px-gutter">
        <h1 className="font-display text-title font-bold uppercase text-ink" id="contact-intro-title">
          Контакти
        </h1>
        <p className="text-lead text-ink">
          Розкажіть про проєкт або просто напишіть. Відповідаю протягом одного робочого дня
        </p>
      </div>
    </section>
  );
}
