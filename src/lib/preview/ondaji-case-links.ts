import type { EngineeringCase } from "../schema";
import { ondajiPreviewContent as content } from "./ondaji-detail";

// These presentation-only placeholders are served exclusively in Preview.
export const ondajiCaseLinks = {
  sentry: { caseId: "", slug: "sentry-jira-slack-automation", ...content.highlights[1] },
  migration: { caseId: "next-react-upgrade", slug: "next-react-major-migration", ...content.highlights[2] },
  renovate: { caseId: "renovate-jenkins", slug: "renovate-jenkins-dependency-automation", ...content.additional[0] },
  query: { caseId: "tanstack-query-cache", slug: "tanstack-query-cache-consistency", ...content.additional[1] },
  fsd: { caseId: "fsd-refactor", slug: "member-profile-fsd-improvement", ...content.additional[2] },
  harness: { caseId: "", slug: "ai-harness-development-automation", ...content.additional[3] },
};
export type OndajiCaseKey = keyof typeof ondajiCaseLinks;

export function resolveOndajiCase(key: OndajiCaseKey, cases: EngineeringCase[]) {
  const entry = ondajiCaseLinks[key];
  const existing = cases.find(item => item.status === "published" && (
    entry.caseId ? item.id === entry.caseId : item.slug === entry.slug
  ));
  return { href: `/engineering/${existing?.slug || entry.slug}`, pending: !existing };
}
