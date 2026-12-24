import copy from "../../content/case-studies/approved-public-copy.json";
import type { EngineeringCase, Project } from "./schema";

export const approvedPublicCopy = copy;

// Public presentation only. The CMS repository and administrator records are unchanged.
export function projectIntroduction(project: Project) {
  return copy.projectIntroductions[project.slug as keyof typeof copy.projectIntroductions] ?? project.oneLiner;
}

export function presentApprovedProject(project: Project): Project {
  if (!(project.slug in copy.projectIntroductions)) return project;
  return {
    ...project,
    listDescription: projectIntroduction(project),
    techStack: project.slug === "donbangseok"
      ? Array.from(new Set([...project.techStack, ...copy.donbangseokContext.additionalTechStack]))
      : project.techStack,
    blocks: project.slug === "donbangseok" ? project.blocks.map((block) => block.id === "dbs-intro" && block.type === "text" ? {
      ...block,
      title: copy.donbangseokContext.title,
      body: copy.donbangseokContext.paragraphs.join("\n\n"),
      emphasis: "",
    } : block) : project.blocks,
  };
}

export function presentApprovedEngineering(item: EngineeringCase): EngineeringCase {
  if (item.slug === "react-native-rendering-performance") return { ...item, ...copy.engineeringOverrides[item.slug] };
  if (item.slug === "android-webview-map-rendering") {
    const presented = { ...item, ...copy.engineeringOverrides[item.slug] };
    return Object.fromEntries(Object.entries(presented).map(([key, value]) => [key,
      typeof value === "string" ? value.replaceAll("플리커", "깜빡임") : value,
    ])) as EngineeringCase;
  }
  if (item.slug !== "react-native-webview-bridge") return item;
  return {
    ...item,
    constraints: item.constraints.replace(" 전체 메시지 Router·Queue·ACK 시스템을 직접 설계한 것으로 기술하지 않습니다.", ""),
    implementation: item.implementation
      .replace(/(\*\*Android\*\*\n\n)[\s\S]*?(\n\n\*\*iOS\*\*)/, `$1${copy.bridgeNavigation.android}$2`)
      .replace(/(\*\*iOS\*\*\n\n)[\s\S]*?(\n\n\*\*Deep Link & Redirect\*\*)/, `$1${copy.bridgeNavigation.ios}$2`),
  };
}
