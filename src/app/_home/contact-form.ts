/** Rules and texts of the contact form, shared by the form and the server action. */

export const MESSAGE_LIMIT = 1000;

export const fieldNames = ["name", "email", "message"] as const;
export type FieldName = (typeof fieldNames)[number];

export const fieldIds: Record<FieldName, string> = {
  name: "contact-name",
  email: "contact-email",
  message: "contact-message",
};

/** The bot trap. A neutral name, so that autofill does not fill it in. */
export const TRAP_NAME = "leave_blank";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Whether a value passes the checks of its field. Spaces around it do not count. */
export const isValid: Record<FieldName, (value: string) => boolean> = {
  name: (value) => value.trim() !== "",
  email: (value) => emailPattern.test(value.trim()),
  message: (value) => value.trim() !== "" && value.trim().length <= MESSAGE_LIMIT,
};

export const texts = {
  labels: { name: "Director", email: "Contact", message: "Notes" },
  placeholders: { name: "Your name", email: "name@company.com", message: "What is the story?" },
  hint: `Up to ${MESSAGE_LIMIT} characters.`,
  summaryTitle: "Check the form",
  errors: {
    nameEmpty: "Enter your name.",
    emailEmpty: "Enter your email.",
    emailFormat: "Enter an email address like name@example.com.",
    messageEmpty: "Enter a message.",
    messageLong: `Shorten your message to ${MESSAGE_LIMIT} characters or fewer.`,
  },
  submit: "Action!",
  sending: "Sending…",
  sendingReason: "Your message is on its way.",
  success: "Thank you! Your message has been sent. I’ll reply within one working day.",
  /** Followed by the email address. */
  failure: "Your message wasn’t sent. Try again or write to me at",
};

export type FormState = {
  status: "idle" | "invalid" | "failed" | "success";
  /** What was typed, so that the fields keep it after the form is reset. */
  values: Record<FieldName, string>;
  errors: Partial<Record<FieldName, string>>;
};

export const initialState: FormState = {
  status: "idle",
  values: { name: "", email: "", message: "" },
  errors: {},
};
