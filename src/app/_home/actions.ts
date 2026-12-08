"use server";

import { Resend } from "resend";
import { TRAP_NAME, initialState, isValid, texts, type FormState } from "./contact-form";
import { email as ownerEmail } from "./contacts";

type Letter = { name: string; email: string; message: string };

/** Sends the letter to the owner of the site. Returns false on any failure and logs it. */
async function deliver({ name, email, message }: Letter): Promise<boolean> {
  try {
    const key = process.env.RESEND_API_KEY;
    if (!key) throw new Error("RESEND_API_KEY is not set");

    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from: "Портфоліо <onboarding@resend.dev>",
      // The address from the settings; without it, the one shown on the site.
      to: process.env.CONTACT_EMAIL || ownerEmail,
      replyTo: email,
      subject: `Заявка з сайту від ${name.replace(/\s+/g, " ")}`,
      text: `Ім'я: ${name}\nПошта: ${email}\n\nПовідомлення:\n${message}`,
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);

    return true;
  } catch (error) {
    // Only the reason is logged: never the key.
    console.error("Contact form: the letter was not sent.", error instanceof Error ? error.message : error);
    return false;
  }
}

/** Checks the contact form and sends it as a letter. */
export async function sendMessage(_previous: FormState, formData: FormData): Promise<FormState> {
  const read = (key: string) => {
    const value = formData.get(key);
    // A textarea sends line breaks as two characters; a person counts them as one.
    return typeof value === "string" ? value.replace(/\r\n/g, "\n") : "";
  };
  const success: FormState = { ...initialState, status: "success" };

  // A bot filled in the trap: answer as if all went well and do nothing.
  if (read(TRAP_NAME) !== "") return success;

  const values = { name: read("name"), email: read("email"), message: read("message") };
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  const errors: FormState["errors"] = {};

  if (!name) errors.name = texts.errors.nameEmpty;
  if (!email) errors.email = texts.errors.emailEmpty;
  else if (!isValid.email(email)) errors.email = texts.errors.emailFormat;
  if (!message) errors.message = texts.errors.messageEmpty;
  else if (!isValid.message(message)) errors.message = texts.errors.messageLong;

  if (Object.keys(errors).length > 0) return { status: "invalid", values, errors };

  if (!(await deliver({ name, email, message }))) return { status: "failed", values, errors: {} };

  return success;
}
