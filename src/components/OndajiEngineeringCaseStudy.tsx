import Link from "next/link";
import { EngineeringProse } from "./EngineeringProse";
import { BuildPerformanceEvidence, SlackAlertEvidence } from "./OndajiEngineeringEvidence";
import { EngineeringReveal } from "./EngineeringReveal";
import { SiteHeader } from "./SiteHeader";
import { getOndajiEngineeringCase, type OndajiEngineeringArticle } from "@/lib/preview/ondaji-engineering";
import styles from "./OndajiEngineeringCaseStudy.module.css";

export function OndajiEngineeringCaseStudy({ article }: { article: OndajiEngineeringArticle }) {
  const related = article.relatedSlugs.map(getOndajiEngineeringCase).filter((item) => item !== undefined);
  return <><SiteHeader /><main id="main" className={`engineering-page ${styles.page}`}>
    <EngineeringReveal />
    <header className={styles.hero}>
      <div className={styles.top}><p className="eyebrow">온닫이 · Engineering Case</p><Link href="/projects/ondaji">프로젝트로 돌아가기 ↗</Link></div>
      <h1>{article.title}</h1>
      <div className={styles.intro}><p>{article.summary}</p><div><span>Technology</span><p>{article.technologies.join(" · ")}</p></div></div>
      {article.measurementNote && <p className={styles.note}>{article.measurementNote}</p>}
    </header>
    <div className={styles.body}>
      {article.intro && <div className={styles.context}><EngineeringProse>{article.intro}</EngineeringProse></div>}
      <figure className={styles.flow}>
        <figcaption>{article.flow.title}</figcaption>
        {article.flow.mode === "conditions" ? <ul>{article.flow.nodes.map((node) => <li key={node}>{node}</li>)}</ul> : <ol>{article.flow.nodes.map((node, index) => <li key={node}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{node}</li>)}</ol>}
      </figure>
      <nav className={styles.contents} aria-label="이 사례의 목차"><span>Contents</span><ol>{article.chapters.map((chapter, index) => <li key={chapter.title}><a href={`#chapter-${index + 1}`}>{chapter.title} <span aria-hidden="true">↓</span></a></li>)}</ol></nav>
      {article.chapters.map((chapter, index) => <article className={styles.chapter} id={`chapter-${index + 1}`} key={chapter.title}>
        <header className={styles.chapterHeading}><span>{String(index + 1).padStart(2, "0")}</span><h2>{chapter.title}</h2></header>
        {chapter.sections.map((section) => {
          const separator = "**② Jira 버그 티켓 생성 및 재사용**";
          const slackParts = article.key === "sentry" && index === 1 && section.title === "해결 과정" ? section.body.split(separator) : null;
          return <section className={`engineering-case-section ${styles.section}`} key={section.title}><h3>{section.title}</h3>
            {slackParts?.length === 2 ? <><EngineeringProse>{slackParts[0]}</EngineeringProse><SlackAlertEvidence /><EngineeringProse>{separator + slackParts[1]}</EngineeringProse></> : <EngineeringProse>{section.body}</EngineeringProse>}
            {article.key === "migration" && index === 1 && section.title === "결과" && <BuildPerformanceEvidence />}
          </section>;
        })}
      </article>)}
      <footer className={styles.footer}>
        {related.length > 0 && <nav aria-label="관련 기술 사례"><p className="eyebrow">Related case</p>{related.map((item) => <Link key={item.slug} href={`/engineering/${item.slug}`}>{item.title} ↗</Link>)}</nav>}
        <Link href="/projects/ondaji">온닫이 프로젝트로 돌아가기 ↗</Link>
      </footer>
    </div>
  </main></>;
}
