import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

/** The button "Вийти з превʼю" sends the form here: preview mode is turned off, the visitor view comes back. */
export async function POST() {
  (await draftMode()).disable();
  redirect("/projects");
}
