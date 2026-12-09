import { z } from "zod";
import { calloutBlockSchema, decisionBlockSchema, metricsBlockSchema, problemSolutionBlockSchema, textBlockSchema, timelineBlockSchema } from "../schema";
import source from "../../../content/preview/ondaji-detail.json";

// Versioned Preview presentation only. The connected CMS is intentionally read-only.
const schema = z.object({
  source: z.string(),
  hero: z.object({ role: z.string(), techStack: z.array(z.string()) }),
  overview: z.object({ intro: textBlockSchema, flow: calloutBlockSchema, responsibilities: timelineBlockSchema }),
  features: z.array(z.object({ platform: z.string(), block: decisionBlockSchema, mediaBlockId: z.string().optional(), mediaCaption: z.string().optional(), steps: z.array(z.string()).optional() })),
  highlights: z.object({
    map: z.object({ caseId: z.string(), intro: textBlockSchema, visual: problemSolutionBlockSchema }),
    sentry: z.object({ relatedCaseId: z.string(), intro: textBlockSchema, visual: timelineBlockSchema }),
    migration: z.object({ caseId: z.string(), intro: textBlockSchema, visual: metricsBlockSchema, conditions: z.string() }),
  }),
  additional: timelineBlockSchema,
  explore: z.array(z.object({ title: z.string(), category: z.string(), summary: z.string(), caseId: z.string(), pending: z.string() })),
});

export const ondajiPreviewContent = schema.parse(source);
