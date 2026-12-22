"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { MediaItem, Project } from "@/lib/schema";
import { MediaStage } from "@/components/MediaStage";

export function EditorialWork({ projects, media, resultDetailsHref }: { projects: Project[]; media: MediaItem[]; resultDetailsHref?: string }) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const projects = Array.from(list.querySelectorAll<HTMLElement>("[data-editorial-project]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewportHeight = window.innerHeight;
      projects.forEach((project) => {
        const rect = project.getBoundingClientRect();
        const progress = reduced.matches ? 1 : Math.min(1, Math.max(0, (viewportHeight - rect.top) / (viewportHeight + rect.height)));
        project.style.setProperty("--editorial-progress", progress.toFixed(4));
      });
    };
    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    reduced.addEventListener("change", requestUpdate);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      reduced.removeEventListener("change", requestUpdate);
    };
  }, [projects]);

  return (
    <section className="editorial-work" id="work" aria-labelledby="selected-work-title">
      <header className="editorial-work-heading">
        <p className="eyebrow">01 / Selected Work</p>
        <h2 id="selected-work-title"><span>Selected</span><span>Work</span></h2>
      </header>
      <div className="editorial-work-list" ref={listRef}>
        {projects.map((project, index) => {
          const result = project.blocks.flatMap((block) => block.type === "timeline" ? block.items : []).find((item) => item.result?.summary)?.result;
          return (
          <article className={`editorial-project editorial-project-${index + 1}`} data-editorial-project key={project.id}>
            <Link href={`/projects/${project.slug}`} className="editorial-project-media" aria-label={`${project.name} 프로젝트 상세 보기`}>
              <MediaStage project={project} media={media} restrained />
            </Link>
            <div className="editorial-project-copy">
              <span>{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
              <h3><Link href={`/projects/${project.slug}`}>{project.name}</Link></h3>
              {project.subtitle && <small>{project.subtitle}</small>}
              {project.role && <p className="editorial-project-role"><span>Role</span>{project.role}</p>}
              {result?.summary && <div className="editorial-project-result"><p><strong>로컬 빌드 시간 {result.label.replace(/^[−-]/, "")} 단축</strong></p><small>{result.value} · 캐시 없는 로컬 프로덕션 빌드 기준</small>{resultDetailsHref && <Link href={resultDetailsHref} className="result-details-link">측정 조건 ↗</Link>}</div>}
              <p>{project.listDescription}</p>
              <Link href={`/projects/${project.slug}`} className="editorial-project-detail-link" aria-label={`${project.name} 프로젝트 상세 보기`}>
                프로젝트 상세 보기 <span aria-hidden="true">↗</span>
              </Link>
              <div className="tag-list">{project.techStack.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </div>
          </article>
        );})}
      </div>
      <Link href="/projects" className="text-link">View all projects ↗</Link>
    </section>
  );
}
