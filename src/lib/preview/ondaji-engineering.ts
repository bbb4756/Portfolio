import { z } from "zod";
import source from "../../../content/preview/ondaji-engineering.json";
import { isOndajiReleaseEnabled } from "./ondaji-release";

const section = z.object({ title: z.string(), body: z.string() });
const caseSchema = z.object({
  key: z.string(), slug: z.string(), title: z.string(), technologies: z.array(z.string()),
  summary: z.string(), intro: z.string(),
  chapters: z.array(z.object({ title: z.string(), sections: z.array(section) })),
  flow: z.object({ title: z.string(), nodes: z.array(z.string()), mode: z.enum(["conditions"]).optional() }),
  relatedSlugs: z.array(z.string()), measurementNote: z.string(),
});

// Approved versioned articles; other URLs keep the existing CMS path.
const articles = z.array(caseSchema).parse(source);
export type OndajiEngineeringArticle = z.infer<typeof caseSchema>;

export function getOndajiEngineeringCase(slug: string) {
  return isOndajiReleaseEnabled()
    ? articles.find((article) => article.slug === slug)
    : undefined;
}
