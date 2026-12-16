import content from "../../content/case-studies/relationship-pattern-test.json";
import { mediaSchema, type Project } from "./schema";

export const relationshipCaseStudy = content;

export const relationshipScreens = content.screens.map((screen) => mediaSchema.parse({
  ...screen,
  kind: "image",
  aspectRatio: "390/844",
}));

// Presentation only: retain CMS records; serve reviewed, local product screens.
export function presentRelationshipProject(project: Project): Project {
  if (project.slug !== content.slug) return project;
  return {
    ...project,
    presentation: { ...project.presentation, featuredMediaId: relationshipScreens[0].id, mediaIds: relationshipScreens.map((screen) => screen.id) },
    name: content.name,
    subtitle: content.subtitle,
    role: content.role,
    period: content.period,
    organization: "",
    oneLiner: content.oneLiner,
    shortIntroduction: content.oneLiner,
    detailedIntroduction: content.detailedIntroduction,
    listDescription: content.listDescription,
    techStack: content.techStack,
    serviceUrl: content.serviceUrl,
    seoTitle: content.name,
    seoDescription: content.oneLiner,
  };
}
