import { Button } from "@/components/Button";
import { isPreview } from "./preview";

/** A bar at the top of every page while the preview mode is on. It is not shown to visitors. */
export async function PreviewBanner() {
  if (!(await isPreview())) return null;

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 bg-accent px-4 py-2 text-canvas" role="status">
      <p className="font-sans text-body font-bold">Режим превʼю: чернетки видно лише вам, відвідувачі їх не бачать.</p>
      {/* A form, not a link: Next.js would load a link before the click and turn the preview off */}
      <form action="/api/preview/exit" method="POST">
        <Button type="submit" variant="secondary">
          Вийти з превʼю
        </Button>
      </form>
    </div>
  );
}
