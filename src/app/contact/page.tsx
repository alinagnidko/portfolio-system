import type { Metadata } from "next";
import { ContactChannels } from "@/components/sections/ContactChannels";
import { ContactIntro } from "@/components/sections/ContactIntro";
import { ContactMessage } from "@/components/sections/ContactMessage";

export const metadata: Metadata = {
  title: "Контакти — Alina Hnidko",
  description: "Розкажіть про проєкт або просто напишіть.",
};

export default function Contact() {
  return (
    <main>
      <ContactIntro />
      <ContactChannels />
      <ContactMessage />
    </main>
  );
}
