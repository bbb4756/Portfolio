import Link from "next/link";
import Image from "next/image";
import type { EngineeringCase, MediaItem, Project } from "@/lib/schema";
import { ondajiPreviewContent as content, ondajiPendingCase } from "@/lib/preview/ondaji-detail";
import { EditorialCaseSection } from "./EditorialCaseSection";

function Evidence({ id }: { id: string }) {
  const item = content.evidence[id];
  return <figure className={`case-evidence ${item.type === "video" ? "case-video" : "case-still"}`}>
    {item.type === "video" ? <video width={item.width} height={item.height} poster={item.poster} controls playsInline preload="none" aria-label={item.alt} aria-describedby={`${item.id}-caption`}><source src={item.src} type="video/mp4" /><a href={item.src}>동작 영상 보기</a></video> : <a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={`${item.alt} — 새 탭에서 크게 보기`}><Image src={item.src} width={item.width} height={item.height} alt={item.alt} unoptimized /></a>}
    <figcaption id={`${item.id}-caption`}>{item.caption}{item.type === "image" && <a href={item.src} target="_blank" rel="noopener noreferrer">화면 크게 보기 ↗</a>}</figcaption>
  </figure>;
}

export function OndajiPreviewCaseStudy({ project, cases }: { project: Project; media: MediaItem[]; cases: EngineeringCase[] }) {
  const { overview } = content;
  const migration = cases.find(item => item.id === "next-react-upgrade");
  const sentry = cases.find(item => item.projectIds.includes(project.id) && `${item.summary} ${item.implementation}`.includes("Jira Automation"));
  const paragraphs = (items: string[]) => items.map(text => <p key={text}>{text}</p>);
  return <>
    <EditorialCaseSection number="02" label="Product Overview" title={overview.title}>
      <div className="case-overview-copy">{paragraphs([overview.body])}</div>
      <div className="case-user-flow"><span>Core User Flow</span><ol>{overview.flow.map(step => <li key={step}>{step}</li>)}</ol></div>
      <div className="case-responsibilities">{overview.responsibilities.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
    </EditorialCaseSection>
    <EditorialCaseSection number="03" label="Selected Work" title="대표 기능">
      {content.features.map((item, i) => <article className={`case-feature case-feature-${i + 1}`} key={item.title}>
        <div className="case-feature-copy"><span className="case-category">0{i + 1} / {item.tech}</span><h3>{item.title}</h3>{paragraphs(item.paragraphs)}</div>
        {i === 0 && <figure className="case-bridge" aria-label="WebView 요청, React Native 권한 확인 및 OS 기능 연동 구조"><ol><li><span>01 / WEB</span><strong>Next.js · WebView</strong><p>카메라 · 사진 · 위치 요청</p></li><li><span>02 / NATIVE</span><strong>React Native</strong><p>OS 권한 확인 및 요청</p></li><li><span>03 / DEVICE</span><strong>OS 기능</strong><p>카메라 · 사진 · 위치</p></li></ol><figcaption>Web–Native Bridge · 권한 및 결과 전달<br />권한 차단 시 앱 설정으로 연결</figcaption></figure>}
        {i === 1 && <div className="case-map-demo"><Evidence id="recorded-region-search" /></div>}
        {i === 2 && <div className="case-editor-demo"><Evidence id="recorded-editor-divider-more" /><details className="case-supporting"><summary>링크 등록 영상과 앱·PC 미리보기 <span>3개 자료 ↗</span></summary><div className="case-supporting-gallery"><Evidence id="recorded-link-preview" /><Evidence id="recorded-app-preview" /><Evidence id="recorded-pc-preview" /></div></details></div>}
      </article>)}
    </EditorialCaseSection>
    <EditorialCaseSection number="04" label="Engineering Highlights" title="주요 기술 개선">
      {content.highlights.map((item, i) => <article className={`case-highlight case-highlight-${i + 1}`} key={item.title}>
        <header><span className="case-category">0{i + 1} / {item.tech}</span><h3>{item.title}</h3></header>
        <div className="case-highlight-body">{paragraphs(item.paragraphs)}
          {i === 2 && <figure className="case-build-chart"><div><span>전환 전</span><strong>140초</strong></div><div><span>Next.js 16 · Turbopack 전환 후</span><strong>69초 <small>약 51% 단축</small></strong></div><figcaption>{content.buildConditions}</figcaption></figure>}
        </div>
      </article>)}
    </EditorialCaseSection>
    <EditorialCaseSection number="05" label="Additional Contributions" title="추가 개발 기여">
      <div className="case-additional-list">{content.additional.map((item, i) => <article key={item.title}><header><span className="case-category">0{i + 1} / {item.tech}</span><h3>{item.title}</h3></header><div>{paragraphs(item.paragraphs)}</div></article>)}</div>
    </EditorialCaseSection>
    <EditorialCaseSection number="06" label="Explore Technical Cases" title="기술 사례 자세히 보기">
      <nav className="case-explore-list" aria-label="Engineering 상세 탐색">
        {content.mapNotionUrl ? <a href={content.mapNotionUrl} target="_blank" rel="noopener noreferrer"><span>01 / Notion</span><strong>{content.highlights[0].title}</strong><span>기술 문서 ↗</span></a> : <div><span>01 / Notion</span><strong>{content.highlights[0].title}</strong><span>기술 문서 링크 확인 중</span></div>}
        <Link href={`/engineering/${sentry?.slug || ondajiPendingCase.slug}`}><span>02 / Engineering</span><strong>{content.highlights[1].title}</strong><span>{sentry ? "Read case ↗" : "상세 내용 준비 중 ↗"}</span></Link>
        {migration && <Link href={`/engineering/${migration.slug}`}><span>03 / Engineering</span><strong>{content.highlights[2].title}</strong><span>Read case ↗</span></Link>}
      </nav>
    </EditorialCaseSection>
  </>;
}
