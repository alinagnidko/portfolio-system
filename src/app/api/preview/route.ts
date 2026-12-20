import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { canEditRepo, getEditorToken } from "../../_preview/preview";
import keystaticConfig from "../../../../keystatic.config";

/**
 * Where the "Preview" button of the admin leads: /api/preview?slug=my-case.
 * It turns the preview mode on for the editor and opens the case on the site.
 */
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  // Only a slug like the ones the admin allows, so nobody can send the editor to another address.
  if (!/^[a-z0-9-]+$/.test(slug)) return new Response("Wrong case address.", { status: 400 });

  if (keystaticConfig.storage.kind === "github") {
    const token = await getEditorToken();
    if (!token) return new Response("Sign in to the admin (/keystatic) first, then open the preview again.", { status: 401 });
    if (!(await canEditRepo(token))) return new Response("This GitHub account cannot edit the site.", { status: 403 });
  } else if (process.env.NODE_ENV === "production") {
    return new Response("Preview is not available.", { status: 403 });
  }

  (await draftMode()).enable();
  redirect(`/projects/${slug}`);
}
