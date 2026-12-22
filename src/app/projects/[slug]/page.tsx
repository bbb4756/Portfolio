import type { Metadata } from "next";
import { socialMetadata } from "@/lib/social-metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/BlockRenderer";
import { MediaStage } from "@/components/MediaStage";
import { OndajiDetailMotion } from "@/components/OndajiDetailMotion";
import { SiteHeader } from "@/components/SiteHeader";
import { getMedia, getProjectBySlug, getPublishedEngineeringCases, getPublishedProjects } from "@/lib/content";
import styles from "./product-case.module.css";
import ondajiStyles from "./ondaji-case.module.css";
import { OndajiPreviewCaseStudy } from "@/components/OndajiPreviewCaseStudy";
import { ondajiPreviewContent } from "@/lib/preview/ondaji-detail";
import { isOndajiReleaseEnabled } from "@/lib/preview/ondaji-release";
import { RelationshipCaseStudy } from "@/components/RelationshipCaseStudy";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = await getProjectBySlug((await params).slug);
  if (!project) return {};
  const title = project.seoTitle || project.name;
  const description = project.seoDescription || project.oneLiner;
  return { title, description, ...socialMetadata(`/projects/${project.slug}`, title, description) };
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const [project, media, projects, engineeringCases] = await Promise.all([getProjectBySlug(slug), getMedia(), getPublishedProjects(), getPublishedEngineeringCases()]);
  if (!project) notFound();
  const index = projects.findIndex((item) => item.id === project.id);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const relatedCases = project.engineeringCaseIds.map((id) => engineeringCases.find((item) => item.id === id)).filter((item) => item !== undefined);
  if (slug === "donbangseok") {
    const renderingCase = engineeringCases.find((item) => item.slug === "react-native-rendering-performance" && item.projectIds.includes(project.id));
    if (renderingCase && !relatedCases.some((item) => item.id === renderingCase.id)) relatedCases.push(renderingCase);
  }
  const relatedProjects = project.relatedProjectIds.map((id) => projects.find((item) => item.id === id)).filter((item) => item !== undefined);
  const displayIndex = index >= 0 ? index + 1 : 1;
  const isOndaji = project.slug === "ondaji";
  const isProductCase = project.slug === "gyeolgwamisang";
  const hasOndajiPreview = isOndaji && isOndajiReleaseEnabled();
  const overview = project.detailedIntroduction && (
    <section className="detail-introduction">
      <p className="eyebrow">{isProductCase ? "Project Overview" : "Overview"}</p>
      <p>{isProductCase ? project.detailedIntroduction.split("\n\n").map((paragraph, index) => <span key={paragraph}>{index > 0 && <><br /><br /></>}{paragraph}</span>) : project.detailedIntroduction}</p>
    </section>
  );
  return (
    <>
      <SiteHeader />
      <main id="main" className={`detail-page${isProductCase ? ` ${styles.productCase}` : ""}${hasOndajiPreview ? ` ${ondajiStyles.ondajiCase}` : ""}`} data-project={project.slug}>
        {isOndaji && <OndajiDetailMotion />}
        {isProductCase && <OndajiDetailMotion rootSelector='.detail-page[data-project="gyeolgwamisang"]' />}
        <header className="detail-hero">
          <div className="detail-hero-top">
            <p className="eyebrow">{hasOndajiPreview ? "01 / Hero" : `${String(displayIndex).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`} · {project.projectType} / {project.platform}</p>
            <Link href="/projects">All projects ↗</Link>
          </div>
          <h1>{project.name}</h1>
          {(isProductCase || isOndaji) && project.serviceUrl && <a className={styles.serviceLink} href={project.serviceUrl} target="_blank" rel="noopener noreferrer">서비스 바로가기 <span aria-hidden="true">↗</span></a>}
          <div className="detail-hero-bottom">
            <p className="detail-lead">{hasOndajiPreview ? ondajiPreviewContent.hero.subtitle : project.oneLiner}{hasOndajiPreview && <span className="ondaji-hero-summary">{ondajiPreviewContent.hero.body}</span>}</p>
            <div className="detail-facts">
              {project.period && <div><span>Period</span><strong>{hasOndajiPreview ? ondajiPreviewContent.hero.period : project.period}</strong></div>}
              {project.role && <div><span>Role</span><strong>{hasOndajiPreview ? ondajiPreviewContent.hero.role : project.role}</strong></div>}
              {project.techStack.length > 0 && <div><span>Stack</span><strong>{(hasOndajiPreview ? ondajiPreviewContent.hero.techStack : project.techStack).join(" · ")}</strong></div>}
            </div>
          </div>
        </header>
        {isProductCase && overview}
        {!isProductCase && <section className="detail-stage" aria-label={`${project.name} project media`}>
          <div className="detail-stage-head" aria-hidden="true">
            <span>{isOndaji ? "Product showcase" : "Selected media"}</span>
            <span>{isOndaji ? "Actual service screens" : "Product screens"}</span>
          </div>
          <MediaStage project={project} media={media} interactive />
        </section>}
        {!isProductCase && !hasOndajiPreview && overview}
        <div className="case-study">
          {isProductCase ? <RelationshipCaseStudy /> : hasOndajiPreview ? <OndajiPreviewCaseStudy project={project} media={media} cases={engineeringCases} /> : <>
          {project.blocks.map((block) => <BlockRenderer key={block.id} block={block} media={media} projects={projects} projectSlug={project.slug} />)}
          {relatedCases.length > 0 && <section className="case-block related-block"><p className="eyebrow">Engineering cases</p>{relatedCases.map((item) => <Link key={item.id} href={`/engineering/${item.slug}`}>{item.title} ↗</Link>)}</section>}
          {relatedProjects.length > 0 && <section className="case-block related-block"><p className="eyebrow">Related projects</p>{relatedProjects.map((item) => <Link key={item.id} href={`/projects/${item.slug}`}>{item.name} ↗</Link>)}</section>}
          </>}
        </div>
        <nav className="project-pagination" aria-label="Project navigation">
          <Link href={`/projects/${previous.slug}`}><span>Previous project</span>{previous.name}</Link>
          <Link href={`/projects/${next.slug}`}><span>Next project</span>{next.name}</Link>
        </nav>
      </main>
    </>
  );
}
