import { getOndajiEngineeringCase } from "@/lib/preview/ondaji-engineering";
import { OndajiEngineeringCaseStudy } from "@/components/OndajiEngineeringCaseStudy";
import { ondajiCaseLinks } from "@/lib/preview/ondaji-case-links";
import pendingStyles from "./preview-pending.module.css";
import type { Metadata } from "next";
import { socialMetadata } from "@/lib/social-metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EngineeringProse } from "@/components/EngineeringProse";
import { EngineeringReveal } from "@/components/EngineeringReveal";
import { SiteHeader } from "@/components/SiteHeader";
import { DeviceShowcase } from "@/components/MediaStage";
import { MermaidDiagram } from "@/components/MermaidDiagram";
import { getMedia, getPublishedEngineeringCases, getPublishedProjects } from "@/lib/content";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const previewArticle = getOndajiEngineeringCase(slug);
  if (previewArticle) {
    const title = `${previewArticle.title} — Engineering Case`;
    return { title, description: previewArticle.summary, ...socialMetadata(`/engineering/${slug}`, title, previewArticle.summary) };
  }
  const cases = await getPublishedEngineeringCases();
  const item = cases.find((entry) => entry.slug === slug);
  const pending = process.env.CMS_ENVIRONMENT === "preview" ? Object.values(ondajiCaseLinks).find(entry => entry.slug === slug) : undefined;
  if (!item && pending) {
    const title = `${pending.title} — Engineering Case`;
    return { title, description: "상세 내용 준비 중", ...socialMetadata(`/engineering/${slug}`, title, "상세 내용 준비 중") };
  }
  if (!item) return {};
  const title = `${item.title} — Engineering Case`;
  const description = item.summary || item.background;
  return { title, description, ...socialMetadata(`/engineering/${slug}`, title, description) };
}

export default async function EngineeringDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const previewArticle = getOndajiEngineeringCase(slug);
  if (previewArticle) return <OndajiEngineeringCaseStudy article={previewArticle} />;
  const [cases, projects, media] = await Promise.all([getPublishedEngineeringCases(), getPublishedProjects(), getMedia()]);
  const index = cases.findIndex((entry) => entry.slug === slug);
  const item = cases[index];
  const pending = process.env.CMS_ENVIRONMENT === "preview" ? Object.values(ondajiCaseLinks).find(entry => entry.slug === slug) : undefined;
  if (!item && pending) return <><SiteHeader /><main id="main" className="engineering-page engineering-detail"><header className={pendingStyles.hero}><p className="eyebrow">Engineering Case</p><h1>{pending.title}</h1><div className={pendingStyles.meta}><p>상세 내용 준비 중</p><div><span>Stack</span><p>{pending.tech}</p></div></div><Link href="/projects/ondaji">온닫이 프로젝트로 돌아가기 ↗</Link></header></main></>;
  if (!item) notFound();
  const linkedProjects = projects.filter((project) => item.projectIds.includes(project.id) || project.engineeringCaseIds.includes(item.id));
  const projectCases = cases.filter((entry) => entry.slug !== "sentry-frontend-observability" && linkedProjects.some((project) => entry.projectIds.includes(project.id) || project.engineeringCaseIds.includes(entry.id)));
  const projectIndex = projectCases.findIndex((entry) => entry.slug === slug);
  const previous = projectCases[(projectIndex - 1 + projectCases.length) % projectCases.length];
  const next = projectCases[(projectIndex + 1) % projectCases.length];
  const contextSections = [
    ["Background", item.background, "background"],
    ["Constraints", item.constraints, "constraints"],
    ["Investigation", item.rootCause, "investigation"],
    [item.alternatives.length > 0 ? "Technical decision" : "Approach", item.solution, "decision"],
  ] as const;
  const outcomeSections = [
    ["Implementation", item.implementation, "implementation"],
    ["Verification", item.verification, "verification"],
    ["Result", item.result, "result"],
    ["Learnings", item.learnings, "learnings"],
  ] as const;
  const renderSections = (sections: typeof contextSections | typeof outcomeSections) => sections.map(([title, body, variant]) => body ? <section className={`engineering-case-section engineering-section-${variant}`} key={title}><p className="eyebrow">{title}</p><EngineeringProse>{body}</EngineeringProse></section> : null);
  return <><SiteHeader /><main id="main" className="engineering-page engineering-detail"><EngineeringReveal /><header className="engineering-case-hero"><div className="engineering-case-top"><p className="eyebrow">{String(projectIndex >= 0 ? projectIndex + 1 : 1).padStart(2, "0")} / {String(projectCases.length || 1).padStart(2, "0")} · Engineering Case</p><Link href={linkedProjects[0] ? `/projects/${linkedProjects[0].slug}` : "/projects"}>{linkedProjects[0] ? `${linkedProjects[0].name} 프로젝트로 돌아가기 ↗` : "Projects ↗"}</Link></div><h1>{item.title}</h1><div className="engineering-case-intro"><p>{item.summary}</p><div><span>Stack</span><p>{item.technologies.join(" · ")}</p></div>{linkedProjects.length > 0 && <div><span>Project</span>{linkedProjects.map((project) => <Link key={project.id} href={`/projects/${project.slug}`}>{project.name} ↗</Link>)}</div>}</div></header><div className="engineering-case-body">{renderSections(contextSections)}{item.alternatives.length > 0 && <section className="engineering-case-section engineering-alternatives"><p className="eyebrow">Options considered</p><ol>{item.alternatives.map((alternative, optionIndex) => <li key={alternative}><span>{String(optionIndex + 1).padStart(2, "0")}</span><EngineeringProse>{alternative}</EngineeringProse></li>)}</ol></section>}{item.diagram && <section className="engineering-case-section engineering-diagram"><p className="eyebrow">System flow</p><MermaidDiagram source={item.diagram} /></section>}{renderSections(outcomeSections)}{item.mediaIds.length > 0 && <section className="engineering-case-section engineering-media"><p className="eyebrow">Related media</p><DeviceShowcase mediaIds={item.mediaIds} media={media} preset="browser" /></section>}{item.code && <section className="engineering-case-section engineering-code"><p className="eyebrow">Code</p><pre><code>{item.code}</code></pre></section>}</div>{projectCases.length > 1 && <nav className="engineering-case-pagination" aria-label="Engineering case navigation"><Link href={`/engineering/${previous.slug}`}><span>Previous case</span>{previous.title}</Link><Link href={`/engineering/${next.slug}`}><span>Next case</span>{next.title}</Link></nav>}</main></>;
}
