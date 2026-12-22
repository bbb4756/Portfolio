import Link from "next/link";
import Image from "next/image";
import type { EngineeringCase, MediaItem, Project } from "@/lib/schema";
import { ondajiPreviewContent as content } from "@/lib/preview/ondaji-detail";
import { ondajiCaseLinks, resolveOndajiCase, type OndajiCaseKey } from "@/lib/preview/ondaji-case-links";
import { EditorialCaseSection } from "./EditorialCaseSection";

const additionalCaseKeys = ["renovate", "query", "fsd", "harness"] as const;

function Evidence({ id }: { id: string }) {
  const item = content.evidence[id];
  return <figure className={`case-evidence ${item.type === "video" ? "case-video" : "case-still"}`}>
    {item.type === "video" ? <video width={item.width} height={item.height} poster={item.poster} controls playsInline preload="none" aria-label={item.alt} aria-describedby={`${item.id}-caption`}><source src={item.src} type="video/mp4" /><a href={item.src}>동작 영상 보기</a></video> : <a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={`${item.alt} — 새 탭에서 크게 보기`}><Image src={item.src} width={item.width} height={item.height} alt={item.alt} unoptimized /></a>}
    <figcaption id={`${item.id}-caption`}>{item.caption}{item.type === "image" && <a href={item.src} target="_blank" rel="noopener noreferrer">화면 크게 보기 ↗</a>}</figcaption>
  </figure>;
}

export function OndajiPreviewCaseStudy({ cases }: { project: Project; media: MediaItem[]; cases: EngineeringCase[] }) {
  const { overview } = content;
  const technicalLink = (key: OndajiCaseKey) => {
    const link = resolveOndajiCase(key, cases);
    return <div className="case-detail-action"><Link className="case-detail-link" href={link.href} aria-label={`${ondajiCaseLinks[key].title} — 기술 상세 보기${link.pending ? " · 상세 내용 준비 중" : ""}`}>기술 상세 보기 <span aria-hidden="true">↗</span></Link>{link.pending && <span className="case-pending-label">상세 내용 준비 중</span>}</div>;
  };
  const paragraphs = (items: string[]) => items.map(text => <p key={text}>{text}</p>);
  return <>
    <EditorialCaseSection number="02" label="Product Overview" title={overview.title}>
      <div className="case-overview-copy">{paragraphs([overview.body])}</div>
      <div className="case-user-flow"><span>Core User Flow</span><ol>{overview.flow.map(step => <li key={step}>{step}</li>)}</ol></div>
      <div className="case-responsibilities">{overview.responsibilities.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
    </EditorialCaseSection>
    <EditorialCaseSection number="03" label="Selected Work" title="대표 기능">
      {content.features.map((item, i) => <article className={`case-feature case-feature-${i + 1}`} key={item.title}>
        <div className="case-feature-copy"><span className="case-category">0{i + 1} / {item.tech}</span><h3>{item.title}</h3>{paragraphs(item.paragraphs)}{i === 3 && technicalLink("document")}</div>
        {i === 0 && <figure className="case-bridge" aria-label="웹 요청은 브릿지를 거쳐 네이티브로, 권한 상태와 처리 결과는 웹으로 전달됩니다.">
          <div className="case-bridge-flow">
            <div className="case-bridge-node"><span>WEB</span><strong>Next.js · WebView</strong><p>카메라 · 사진 · 위치<br />기능 요청</p></div>
            <div className="case-bridge-arrow" aria-hidden="true"><span>요청</span><b>→</b></div>
            <div className="case-bridge-node case-bridge-channel"><span>BRIDGE</span><strong>기존 Web–Native<br />Bridge</strong><p>메시지 전달</p></div>
            <div className="case-bridge-arrow" aria-hidden="true"><span>전달</span><b>→</b></div>
            <div className="case-bridge-node"><span>NATIVE</span><strong>React Native</strong><p>OS 권한 확인 · 요청</p><ul><li>허용 → 기능 사용</li><li>차단 → 사용자 확인 후 앱 설정</li></ul></div>
          </div>
          <figcaption className="case-bridge-return"><span aria-hidden="true">←</span><strong>권한 상태 · 처리 결과 응답</strong><span>Native → Bridge → Web</span></figcaption>
        </figure>}
        {i === 1 && <div className="case-map-demo"><Evidence id="recorded-region-search" /></div>}
        {i === 2 && <div className="case-editor-demo"><Evidence id="recorded-editor-divider-more" /><details className="case-supporting"><summary>링크 등록 영상과 앱·PC 미리보기 <span>3개 자료 ↗</span></summary><div className="case-supporting-gallery"><Evidence id="recorded-link-preview" /><Evidence id="recorded-app-preview" /><Evidence id="recorded-pc-preview" /></div></details></div>}
        {i === 3 && <div className="case-map-demo"><Evidence id="recorded-document-autofill" /></div>}
      </article>)}
    </EditorialCaseSection>
    <EditorialCaseSection number="04" label="Engineering Highlights" title="주요 기술 개선">
      {content.highlights.map((item, i) => <article className={`case-highlight case-highlight-${i + 1}`} key={item.title}>
        <header><span className="case-category">0{i + 1} / {item.tech}</span><h3>{item.title}</h3></header>
        <div className="case-highlight-body">{paragraphs(item.paragraphs)}
          {i === 2 && <figure className="case-build-chart"><div><span>전환 전</span><strong>140초</strong></div><div><span>Next.js 16 · Turbopack 전환 후</span><strong>69초 <small>약 51% 단축</small></strong></div><figcaption>{content.buildConditions}</figcaption></figure>}
          {i === 0 ? <div className="case-detail-action">{content.mapNotionUrl ? <a className="case-detail-link" href={content.mapNotionUrl} target="_blank" rel="noopener noreferrer" aria-label={`${item.title} — 트러블슈팅 상세 보기 · 새 탭`}>트러블슈팅 상세 보기 <span aria-hidden="true">↗</span></a> : <span className="case-pending-label">트러블슈팅 문서 · 공개 링크 확인 중</span>}</div> : technicalLink(i === 1 ? "sentry" : "migration")}
        </div>
      </article>)}
    </EditorialCaseSection>
    <EditorialCaseSection number="05" label="Additional Contributions" title="추가 개발 기여">
      <div className="case-additional-list">{content.additional.map((item, i) => {
        const caseKey = additionalCaseKeys[i];
        return <article key={item.title}><header><span className="case-category">0{i + 1} / {caseKey ? ondajiCaseLinks[caseKey].category : "Backoffice"}</span><h3>{item.title}</h3><span className="case-additional-stack">{item.tech}</span></header><div className="case-additional-body">{paragraphs(item.paragraphs)}{caseKey && technicalLink(caseKey)}</div></article>;
      })}</div>
    </EditorialCaseSection>
  </>;
}
