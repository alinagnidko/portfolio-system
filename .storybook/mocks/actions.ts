import { TRAP_NAME, fieldNames, initialState, isValid, texts, type FormState } from "../../src/app/_home/contact-form";

/**
 * Stands in for "src/app/_home/actions.ts" in Storybook, which cannot run server code or send mail.
 * It checks the form like the real one, and a valid form just answers "sent": no letter goes anywhere.
 */
export async function sendMessage(_previous: FormState, formData: FormData): Promise<FormState> {
  const read = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.replace(/\r\n/g, "\n") : "";
  };
  if (read(TRAP_NAME) !== "") return { ...initialState, status: "success" };

  const values = { name: read("name"), email: read("email"), message: read("message") };
  const errors: FormState["errors"] = {};
  if (!values.name.trim()) errors.name = texts.errors.nameEmpty;
  if (!values.email.trim()) errors.email = texts.errors.emailEmpty;
  else if (!isValid.email(values.email)) errors.email = texts.errors.emailFormat;
  if (!values.message.trim()) errors.message = texts.errors.messageEmpty;
  else if (!isValid.message(values.message)) errors.message = texts.errors.messageLong;

  if (fieldNames.some((name) => errors[name])) return { status: "invalid", values, errors };
  return { ...initialState, status: "success" };
}
