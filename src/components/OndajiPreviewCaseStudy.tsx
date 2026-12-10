import Link from "next/link";
import Image from "next/image";
import type { EngineeringCase, MediaItem, Project } from "@/lib/schema";
import { ondajiPreviewContent as content } from "@/lib/preview/ondaji-detail";
import { DeviceShowcase } from "./MediaStage";
import { EngineeringProse } from "./EngineeringProse";
import { EditorialCaseSection } from "./EditorialCaseSection";

export function OndajiPreviewCaseStudy({ project, media, cases }: { project: Project; media: MediaItem[]; cases: EngineeringCase[] }) {
  const findCase = (id: string) => cases.find((item) => item.id === id && item.status === "published" && project.engineeringCaseIds.includes(id));
  const automationCase = cases.find((item) => item.status === "published" && item.projectIds.includes(project.id) && item.title.includes("Sentry") && `${item.summary} ${item.implementation}`.includes("fingerprint") && `${item.summary} ${item.implementation}`.includes("Jira Automation"));
  const caseLink = (id: string, label: string) => {
    const item = findCase(id);
    return item ? <Link className="case-detail-link" href={`/engineering/${item.slug}`}>{label} ↗</Link> : <span className="case-unavailable">상세 준비 중</span>;
  };
  const { overview, highlights } = content;
  const maxBuild = Math.max(...highlights.migration.visual.items.map((item) => Number.parseFloat(item.value)));
  return <>
    <EditorialCaseSection number="02" label="Product Overview" title={overview.intro.title}>
      <div className="case-overview-copy"><EngineeringProse>{overview.intro.body}</EngineeringProse></div>
      <div className="case-user-flow"><span>{overview.flow.title}</span><ol>{overview.flow.body.split(" → ").map((step) => <li key={step}>{step}</li>)}</ol></div>
      <div className="case-responsibilities" aria-label="My Responsibilities">{overview.responsibilities.items.map((item) => <article key={item.period}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
    </EditorialCaseSection>
    <EditorialCaseSection number="03" label="Selected Features" title="주요 기능">
      <div className="case-features">{content.features.map((feature, index) => {
        const mediaBlock = project.blocks.find((block) => block.id === feature.mediaBlockId && block.type === "device-showcase");
        return <article className={`case-feature case-feature-${index + 1}`} key={feature.block.id}>
          <div className="case-feature-copy"><p className="case-category">{feature.platform}</p><h3>{feature.block.title}</h3><p>{feature.block.context}</p><ul>{feature.block.options.map((option) => <li key={option}>{option}</li>)}</ul><p className="case-verification"><strong>검증 범위</strong>{feature.block.decision}</p><small>{feature.block.rationale}</small></div>
          {mediaBlock?.type === "device-showcase" && <figure className="case-feature-media"><DeviceShowcase mediaIds={mediaBlock.mediaIds} media={media} preset={mediaBlock.preset} /><figcaption>{feature.mediaCaption}</figcaption></figure>}
          {feature.steps && <ol className="case-document-flow" aria-label="증빙서류 검증 흐름">{feature.steps.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, "0")}</span>{step}</li>)}</ol>}
          {feature.evidence && <div className="case-evidence" aria-label={`${feature.block.title} 구현 검증 자료`}>{feature.evidence.map((item) => <figure key={item.id} className={item.width < item.height ? "case-evidence-portrait" : "case-evidence-landscape"}>
            {item.type === "video" ? <video width={item.width} height={item.height} poster={item.poster} controls playsInline preload="none" aria-label={item.alt} aria-describedby={`${item.id}-caption`}><source src={item.src} type="video/mp4" /><a href={item.src}>검증 영상 열기</a></video> : <a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={`${item.alt} — 원본 이미지 새 탭에서 보기`}><Image src={item.src} width={item.width} height={item.height} alt={item.alt} unoptimized /></a>}
            <figcaption id={`${item.id}-caption`}>{item.caption}{item.type === "image" && <a className="case-evidence-original" href={item.src} target="_blank" rel="noopener noreferrer">원본 이미지 보기 ↗</a>}</figcaption>
          </figure>)}</div>}
        </article>;
      })}</div>
    </EditorialCaseSection>
    <EditorialCaseSection number="04" label="Engineering Highlights" title="주요 기술 개선">
      <div className="case-highlights">
        <article className="case-highlight"><header><span className="case-category">WebView / Rendering</span><h3>{highlights.map.intro.title}</h3></header><EngineeringProse>{highlights.map.intro.body}</EngineeringProse><div className="case-map-comparison"><div><span>문제</span><p>{highlights.map.visual.problem}</p></div><div><span>선택</span><p>{highlights.map.visual.solution}</p></div></div>{caseLink(highlights.map.caseId, "지도 렌더링 사례")}</article>
        <article className="case-highlight"><header><span className="case-category">Observability / Operations</span><h3>{highlights.sentry.intro.title}</h3></header><EngineeringProse>{highlights.sentry.intro.body}</EngineeringProse><ol className="case-automation-flow" aria-label="오류 대응 자동화 단계">{highlights.sentry.visual.items.map((item) => <li key={item.period}><span>{item.period}</span><strong>{item.title}</strong><p>{item.body}</p></li>)}</ol>{automationCase ? <Link className="case-detail-link" href={`/engineering/${automationCase.slug}`}>오류 대응 자동화 사례 ↗</Link> : caseLink(highlights.sentry.relatedCaseId, "기존 오류 수집·Source Map·Slack 사례")}</article>
        <article className="case-highlight"><header><span className="case-category">Platform / Migration</span><h3>{highlights.migration.intro.title}</h3></header><EngineeringProse>{highlights.migration.intro.body}</EngineeringProse><figure className="case-build-chart" aria-label="로컬 프로덕션 빌드 시간 비교"><div className="case-build-bars">{highlights.migration.visual.items.map((item) => <div key={item.label}><span>{item.label}</span><div className="case-build-track"><span style={{ width: `${Number.parseFloat(item.value) / maxBuild * 100}%` }} /></div><strong>{item.value}</strong></div>)}</div><figcaption>{highlights.migration.conditions}</figcaption></figure>{caseLink(highlights.migration.caseId, "마이그레이션 사례")}</article>
      </div>
    </EditorialCaseSection>
    <EditorialCaseSection number="05" label="Additional Contributions" title="추가 개발 기여">
      <div className="case-additional-grid">{content.additional.items.map((item) => <article key={item.period}><span className="case-category">{item.period}</span><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
    </EditorialCaseSection>
    <EditorialCaseSection number="06" label="Explore Technical Cases" title="기술 사례 더 보기">
      <div className="case-explore-list">{content.explore.map((entry) => {
        const item = entry.caseId ? findCase(entry.caseId) : automationCase;
        const body = <><span className="case-category">{entry.category}</span><h3>{entry.title}</h3><p>{entry.summary}</p><span className="case-explore-action">{item ? "Read case ↗" : entry.pending || "상세 준비 중"}</span></>;
        return item ? <Link key={entry.title} href={`/engineering/${item.slug}`}>{body}</Link> : <article key={entry.title} className="case-explore-pending">{body}</article>;
      })}</div>
      <Link className="case-detail-link" href="/engineering">All Engineering Cases ↗</Link>
    </EditorialCaseSection>
  </>;
}
