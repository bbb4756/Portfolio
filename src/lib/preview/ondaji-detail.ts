import { z } from "zod";
import source from "../../../content/preview/ondaji-detail.json";

// Versioned Preview presentation only; CMS records remain unchanged.
const article = z.object({ title: z.string(), tech: z.string(), paragraphs: z.array(z.string()) });
const evidence = z.object({ id: z.string(), type: z.enum(["image", "video"]), src: z.string().startsWith("/media/ondaji-evidence/"), poster: z.string().optional(), width: z.number().positive(), height: z.number().positive(), alt: z.string(), caption: z.string() });
export const ondajiPreviewContent = z.object({
  source: z.string(),
  hero: z.object({ role: z.string(), techStack: z.array(z.string()), period: z.string(), subtitle: z.string(), body: z.string() }),
  overview: z.object({ title: z.string(), body: z.string(), flow: z.array(z.string()), responsibilities: z.array(z.object({ title: z.string(), body: z.string() })) }),
  features: z.array(article), highlights: z.array(article), additional: z.array(article),
  evidence: z.record(z.string(), evidence), buildConditions: z.string(), mapNotionUrl: z.string().url().nullable(),
}).parse(source);
export const ondajiPendingCase = { slug: "sentry-jira-slack-automation", title: source.highlights[1].title };
