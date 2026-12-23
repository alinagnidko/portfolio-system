import type { Metadata } from "next";
import { ContactTicket } from "@/components/sections/ContactTicket";
import { Motion } from "../../_motion/Motion";

export const metadata: Metadata = {
  title: "Contacts — Alina Hnidko",
  description: "Write to me about a full-time UI/UX role or a project.",
};

export default function Contact() {
  return (
    <main>
      <ContactTicket />
      <Motion />
    </main>
  );
}
