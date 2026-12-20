import { collection, config, fields } from "@keystatic/core";

// Pictures of a case are saved in public/images/work/. Keystatic adds a folder named after the
// case's slug itself, so the path has no {slug} in it.
const imageDirectory = "public/images/work";
const imagePublicPath = "/images/work/";

// On the live site (a production build) Keystatic saves to GitHub, straight into main.
// Locally it saves files on this computer. To switch GitHub mode on locally (needed once, to
// create the GitHub App from the local admin), start dev with NEXT_PUBLIC_KEYSTATIC_GITHUB=1.
const useGitHub = process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export default config({
  storage: useGitHub ? { kind: "github", repo: "alinagnidko/portfolio-system" } : { kind: "local" },
  locale: "en-US",
  ui: {
    brand: { name: "Portfolio" },
    navigation: ["work"],
  },
  collections: {
    work: collection({
      label: "Work",
      // The "Preview" button of an entry opens the case on the site, drafts included (see src/app/api/preview).
      previewUrl: "/api/preview?slug={slug}",
      path: "src/content/work/*",
      // The text of the case is the big document in the middle, the other fields are on the side.
      entryLayout: "content",
      format: { contentField: "caseText" },
      slugField: "title",
      // The list in the admin shows the title plus these two columns.
      columns: ["order", "draft"],
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            description: "The name of the case. It is shown on the card and at the top of the case page.",
            validation: { isRequired: true },
          },
          slug: {
            label: "Slug",
            description:
              "The last part of the page address, for example “ali-premium-dental-care” gives /projects/ali-premium-dental-care. Type it yourself: only small English letters, numbers and hyphens, no spaces. It must be different for every case, and it is better not to change it after the case is published.",
            // Nothing is filled in automatically: the slug is typed by hand.
            generate: () => "",
            validation: {
              length: { min: 1 },
              pattern: {
                regex: /^[a-z0-9-]+$/,
                message: "Use only small English letters, numbers and hyphens (for example: my-new-case). No spaces, capitals or other symbols.",
              },
            },
          },
        }),
        role: fields.text({
          label: "Role",
          description: "What exactly you did in this project, for example “UX/UI designer”.",
          validation: { isRequired: true },
        }),
        year: fields.integer({
          label: "Year",
          description: "The year the project was made, for example 2026.",
          validation: { isRequired: true, min: 2000, max: 2100 },
        }),
        dates: fields.text({
          label: "Dates",
          description: "When the project was made, in your own words, for example “May – July 2026”.",
        }),
        order: fields.integer({
          label: "Order",
          description: "The place of the case in the list of works: 1 goes first, 2 goes second, and so on. Every case needs its own number.",
          validation: { isRequired: true, min: 1 },
        }),
        tags: fields.array(fields.text({ label: "Tag", validation: { isRequired: true } }), {
          label: "Tags",
          description: "Short labels for the platform and the industry, for example “Web” and “Healthcare”. Add each tag separately with the “Add” button. Put the screens first and the kind of project last: on the /projects page the last tag is “Format”.",
          itemLabel: (props) => props.value || "New tag",
        }),
        shortDescription: fields.text({
          label: "Short description",
          description: "One or two sentences. They are shown on the case card and in search results (for example, in Google).",
          multiline: true,
          validation: { isRequired: true, length: { max: 200 } },
        }),
        cover: fields.image({
          label: "Cover",
          description: "The picture on the case card, and at the top of the case page. Upload a wide picture (for example, WebP or JPG).",
          directory: imageDirectory,
          publicPath: imagePublicPath,
          validation: { isRequired: true },
        }),
        wideCover: fields.image({
          label: "Wide cover",
          description: "The picture on the ticket on the /projects page, about twice as wide as it is high (for example 1180 × 540). If empty, the Cover is used.",
          directory: imageDirectory,
          publicPath: imagePublicPath,
        }),
        coverAlt: fields.text({
          label: "Cover description",
          description: "Say in a few words what is on the cover. People who use a screen reader will hear it, and it is shown if the picture does not load.",
          validation: { isRequired: true },
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Tick this box to hide the case from the website. Untick it when the case is ready to be shown.",
          defaultValue: false,
        }),
        ogImage: fields.image({
          label: "Sharing image",
          description: "The picture that appears when a link to this case is shared in messengers and social networks. The best size is 1200 × 630 pixels.",
          directory: imageDirectory,
          publicPath: imagePublicPath,
        }),
        caseText: fields.markdoc({
          label: "Case text",
          description: "The main content of the case page. Write the text and add pictures between the paragraphs.",
          extension: "md",
          options: {
            image: { directory: imageDirectory, publicPath: imagePublicPath },
          },
        }),
      },
    }),
  },
});
