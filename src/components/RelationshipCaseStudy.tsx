import Image from "next/image";
import { relationshipCaseStudy as content, relationshipScreens } from "@/lib/relationship-case-study";
import { DeviceShowcase } from "./MediaStage";
import { EngineeringProse } from "./EngineeringProse";
import styles from "./RelationshipCaseStudy.module.css";

const technicalFlows = {
  "purchase-snapshots": {
    title: "구매 시 저장 → 버전별 재열람",
    steps: [
      ["구매 시점", "응답과 문항판·엔진·콘텐츠·스키마 버전 확정"],
      ["스냅샷 저장", "분석 결과·표현 데이터 저장 / canonical JSON → SHA-256"],
      ["다시 열기·PDF", "저장 버전에 맞는 reader로 digest·구조 검증"],
      ["저장 구매본 표시", "구매 당시 데이터 사용 · 최신 엔진 재계산 없음"],
    ],
    source: "paidCoreThreePurchaseSnapshot · storedPaidReportDigest · purchasedReportRepository",
  },
  "async-purchase-state": {
    title: "요청 취소와 응답 문맥 확인",
    steps: [
      ["답변·문항판 변경", "새 요청 키와 구매 문맥 생성"],
      ["이전 사전 검증 정리", "AbortController 취소 + active 가드로 상태 반영 차단"],
      ["주문 응답 도착", "제출 시 문맥과 현재 ref 비교 → 다르면 응답 폐기"],
      ["구매본 요청·서버 검증", "진행 중 Promise 재사용 / 동의 정보와 스냅샷 digest 검증"],
    ],
    source: "usePaidNarrowPreflight · usePaidRelationshipReport · paidNarrowPreflight",
  },
};

export function RelationshipCaseStudy() {
  return <>
    <section className={`case-block ${styles.showcase}`} aria-labelledby="relationship-showcase">
      <header className="product-section-heading"><p className="eyebrow">Product Showcase</p><h2 id="relationship-showcase">응답에서 결과 확인까지</h2><p>현재 공개 서비스의 실제 화면입니다. 무료 결과는 가상 샘플 응답으로 확인했습니다.</p></header>
      <ol className={styles.screens}>{relationshipScreens.map((screen, index) => <li key={screen.id}>
        <p className={styles.screenTitle}><span>{String(index + 1).padStart(2, "0")}</span>{screen.title}</p>
        <a href={screen.file} target="_blank" rel="noopener noreferrer" aria-label={`${screen.title} — 화면 크게 보기 · 새 탭`}><DeviceShowcase mediaIds={[screen.id]} media={relationshipScreens} preset="single-phone" /></a>
        <p className={styles.caption}>{content.screens[index].caption}</p>
      </li>)}</ol>
      <ol className={styles.flow} aria-label="서비스 이용 흐름">{content.flow.map((step) => <li key={step}>{step}</li>)}</ol>
    </section>
    <section className={`case-block ${styles.evidence}`} aria-labelledby="relationship-evidence">
      <header className="product-section-heading"><p className="eyebrow">Report / Test Evidence</p><h2 id="relationship-evidence">유료 리포트와 결과물</h2><p>가상 응답을 사용한 테스트 자료입니다. 실제 결제·운영 사용자 데이터는 포함하지 않았습니다.</p></header>
      <ol className={styles.evidenceGrid}>{content.evidence.map((item) => <li key={item.id}>
        <h3>{item.title}</h3><a href={item.file} target="_blank" rel="noopener noreferrer" aria-label={`${item.title} — 화면 크게 보기 · 새 탭`}><Image unoptimized src={item.file} alt={item.caption} width={item.width} height={item.height} loading="lazy" /></a><p className={styles.caption}>{item.caption}</p>
      </li>)}</ol>
      <a className={styles.back} href="/media/relationship-pattern-test/paid-report-test.pdf" target="_blank" rel="noopener noreferrer">테스트 PDF 전체 보기 <span aria-hidden="true">↗</span></a>
    </section>
    <section className={`case-block ${styles.index}`} aria-labelledby="relationship-cases">
      <header className="product-section-heading"><p className="eyebrow">Engineering / 06 Cases</p><h2 id="relationship-cases">핵심 기술 사례</h2></header>
      <ol>{content.cases.map((item) => <li key={item.id}><span>{item.number}</span><a href={`#${item.id}`}><h3>{item.title}</h3><p>{item.result}</p><span className={styles.readCase}>사례 읽기 <span aria-hidden="true">↘</span></span></a></li>)}</ol>
    </section>
    {content.cases.map((item) => <section className={`case-block ${styles.article}`} id={item.id} aria-labelledby={`${item.id}-title`} key={item.id}>
      <header className={styles.caseHeading}><p className="eyebrow">{item.number} / Engineering Case</p><h2 id={`${item.id}-title`}>{item.title}</h2><p className={styles.result}>{item.result}</p><p className={styles.technology}>{item.technologies.join(" · ")}</p></header>
      <div className={styles.prose}>
        <section><h3>문제와 제약</h3><p>{item.problem}</p></section>
        <section><h3>선택한 방식과 구현</h3>{item.implementation.map((paragraph) => <EngineeringProse key={paragraph}>{paragraph}</EngineeringProse>)}</section>
        {item.id in technicalFlows && (() => {
          const flow = technicalFlows[item.id as keyof typeof technicalFlows];
          return <figure className={styles.technicalFlow}><figcaption>{flow.title}</figcaption><ol>{flow.steps.map(([label, detail]) => <li key={label}><strong>{label}</strong><span>{detail}</span></li>)}</ol><p className={styles.flowSource}>실제 코드 흐름 · {flow.source}</p></figure>;
        })()}
        {item.measurements && <figure className={styles.measurements}><figcaption>브라우저 PDF의 과거 측정 · 서로 다른 측정 기준</figcaption><dl>{item.measurements.map((measurement) => <div key={measurement.label}><dt>{measurement.label}</dt><dd><strong>{measurement.value}</strong><p>{measurement.condition}</p></dd></div>)}</dl></figure>}
        <section><h3>{item.id === "pdf-rendering" ? "현재 서버 PDF와 데이터 일관성" : "검증과 결과"}</h3><p>{item.verification}</p></section>
        <a className={styles.back} href="#relationship-cases">기술 사례 목록으로 <span aria-hidden="true">↑</span></a>
      </div>
    </section>)}
  </>;
}
