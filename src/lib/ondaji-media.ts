import content from "../../content/case-studies/ondaji-media.json";
import { mediaSchema, type Project } from "./schema";

export const ondajiRepresentativeMedia = content.screens.map((screen) => mediaSchema.parse({
  ...screen,
  kind: "image",
  aspectRatio: `${screen.originalWidth}/${screen.originalHeight}`,
}));

// Display-only media selection; preserve CMS records, layout and publication state.
export function presentOndajiMedia(project: Project): Project {
  if (project.slug !== content.projectSlug) return project;
  return {
    ...project,
    presentation: {
      ...project.presentation,
      featuredMediaId: content.featuredMediaId,
      mediaIds: ondajiRepresentativeMedia.map((screen) => screen.id),
    },
  };
}
