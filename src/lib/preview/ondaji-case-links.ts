import { getOndajiEngineeringCase } from "./ondaji-engineering";
import type { EngineeringCase } from "../schema";
import { ondajiPreviewContent as content } from "./ondaji-detail";

// Preview-only case presentation; CMS records remain unchanged.
export const ondajiCaseLinks = {
  sentry: { caseId: "", slug: "sentry-jira-slack-automation", ...content.highlights[1] },
  migration: { caseId: "next-react-upgrade", slug: "next-react-major-migration", ...content.highlights[2] },
  renovate: { category: "Developer Tooling", caseId: "renovate-jenkins", slug: "renovate-jenkins-dependency-automation", ...content.additional[0] },
  query: { category: "Server State", caseId: "tanstack-query-cache", slug: "tanstack-query-cache-consistency", ...content.additional[1] },
  fsd: { category: "Architecture", caseId: "fsd-refactor", slug: "member-profile-fsd-improvement", ...content.additional[2] },
  harness: { category: "AI Workflow", caseId: "", slug: "ai-harness-development-automation", ...content.additional[3] },
  document: { caseId: "", slug: "document-verification-async-consistency", ...content.features[3] },
};
export type OndajiCaseKey = keyof typeof ondajiCaseLinks;

export function resolveOndajiCase(key: OndajiCaseKey, cases: EngineeringCase[]) {
  const entry = ondajiCaseLinks[key];
  const existing = cases.find(item => item.status === "published" && (
    item.id === entry.caseId || item.slug === entry.slug
  ));
  const completedPreview = getOndajiEngineeringCase(entry.slug);
  return { href: `/engineering/${completedPreview ? entry.slug : existing?.slug || entry.slug}`, pending: !existing && !completedPreview };
}
