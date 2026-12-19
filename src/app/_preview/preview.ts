import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import { cookies, draftMode } from "next/headers";
import keystaticConfig from "../../../keystatic.config";
import { readWork } from "../_work/work";

// Keystatic puts the GitHub token of the signed-in editor in this cookie after the login.
const tokenCookie = "keystatic-gh-access-token";

const storage = keystaticConfig.storage;
const repo = storage.kind === "github" ? storage.repo : null;

/** The GitHub token from the cookie of the admin, or `undefined` if nobody is signed in there. */
export async function getEditorToken() {
  return (await cookies()).get(tokenCookie)?.value;
}

/** Does this token belong to someone who may change the repository? Only then drafts are shown. */
export async function canEditRepo(token: string) {
  if (typeof repo !== "string") return false;
  const response = await fetch(`https://api.github.com/repos/${repo}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
    cache: "no-store",
  });
  if (!response.ok) return false;
  const data = (await response.json()) as { permissions?: { push?: boolean } };
  return data.permissions?.push === true;
}

/** Is preview mode on right now? */
export async function isPreview() {
  return (await draftMode()).isEnabled;
}

/**
 * The case as it is saved now, drafts included, or `null` outside the preview mode.
 * On the live site it is read from GitHub (so a change shows before the next deploy),
 * on this computer from the files.
 */
export async function getPreviewWork(slug: string) {
  if (!(await isPreview())) return null;

  if (typeof repo === "string") {
    const token = await getEditorToken();
    if (!token) return null;
    return readWork(createGitHubReader(keystaticConfig, { repo: repo as `${string}/${string}`, token }) as never, slug, true);
  }
  // Local mode: the files on this computer are always fresh. Never in production.
  if (process.env.NODE_ENV === "production") return null;
  return readWork(createReader(process.cwd(), keystaticConfig), slug, true);
}
