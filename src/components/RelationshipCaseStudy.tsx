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
};

export function RelationshipCaseStudy() {
  return <>
    <section className={`case-block ${styles.showcase}`} aria-labelledby="relationship-showcase">
      <header className="product-section-heading"><p className="eyebrow">Product Showcase</p><h2 id="relationship-showcase">응답에서 결과 확인까지</h2><p>서비스 시작부터 문항 응답, 무료 결과 확인까지의 흐름입니다.</p></header>
      <ol className={styles.screens}>{relationshipScreens.map((screen, index) => <li key={screen.id}>
        <p className={styles.screenTitle}><span>{String(index + 1).padStart(2, "0")}</span>{screen.title}</p>
        <a href={screen.file} target="_blank" rel="noopener noreferrer" aria-label={`${screen.title} — 화면 크게 보기 · 새 탭`}><DeviceShowcase mediaIds={[screen.id]} media={relationshipScreens} preset="single-phone" /></a>
        <p className={styles.caption}>{content.screens[index].caption}</p>
      </li>)}</ol>
      <ol className={styles.flow} aria-label="서비스 이용 흐름">{content.flow.map((step) => <li key={step}>{step}</li>)}</ol>
    </section>
    <section className={`case-block ${styles.evidence}`} aria-labelledby="relationship-evidence">
      <header className="product-section-heading"><p className="eyebrow">Report Preview</p><h2 id="relationship-evidence">유료 리포트와 결과물</h2><p>예시 응답으로 생성한 유료 리포트와 PDF입니다.</p></header>
      <ol className={styles.evidenceGrid}>{content.evidence.map((item) => <li key={item.id}>
        <h3>{item.title}</h3><a href={item.file} target="_blank" rel="noopener noreferrer" aria-label={`${item.title} — 화면 크게 보기 · 새 탭`}><Image unoptimized src={item.file} alt={item.caption} width={item.width} height={item.height} loading="lazy" /></a><p className={styles.caption}>{item.caption}</p>
      </li>)}</ol>
      <a className={styles.back} href="/media/relationship-pattern-test/paid-report-test.pdf" target="_blank" rel="noopener noreferrer">PDF 전체 보기 <span aria-hidden="true">↗</span></a>
      <div className={styles.mobileReport}><h3>{content.mobileReport.title}</h3>{content.mobileReport.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        <div className={styles.mobileReportScreens}>{content.mobileReport.screens.map(screen => <figure key={screen.file}><a href={screen.file} target="_blank" rel="noopener noreferrer" aria-label={`${screen.caption} — 화면 크게 보기 · 새 탭`}><Image unoptimized src={screen.file} alt={screen.caption} width={screen.width} height={screen.height} loading="lazy" /></a><figcaption className={styles.caption}>{screen.caption}</figcaption></figure>)}</div>
      </div>
    </section>
    <section className={`case-block ${styles.index}`} aria-labelledby="relationship-cases">
      <header className="product-section-heading"><p className="eyebrow">Engineering / 06 Cases</p><h2 id="relationship-cases">핵심 기술 사례</h2></header>
      <ol>{content.cases.map((item) => <li key={item.id}><span>{item.number}</span><a href={`#${item.id}`}><h3>{item.title}</h3><p>{item.result}</p><span className={styles.readCase}>사례 읽기 <span aria-hidden="true">↘</span></span></a></li>)}</ol>
    </section>
    {content.cases.map((item) => <section className={`case-block ${styles.article}`} id={item.id} aria-labelledby={`${item.id}-title`} key={item.id}>
      <header className={styles.caseHeading}><p className="eyebrow">{item.number} / Engineering Case</p><h2 id={`${item.id}-title`}>{item.title}</h2><p className={styles.result}>{item.result}</p><p className={styles.technology}>{item.technologies.join(" · ")}</p></header>
      <div className={styles.prose}>
        <section><h3>문제와 제약</h3>{item.problem.split("\n\n").map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>
        <section><h3>선택한 방식과 구현</h3>{item.implementation.map((paragraph) => <EngineeringProse key={paragraph}>{paragraph}</EngineeringProse>)}</section>
        {item.id in technicalFlows && (() => {
          const flow = technicalFlows[item.id as keyof typeof technicalFlows];
          return <figure className={styles.technicalFlow}><figcaption>{flow.title}</figcaption><ol>{flow.steps.map(([label, detail]) => <li key={label}><strong>{label}</strong><span>{detail}</span></li>)}</ol><p className={styles.flowSource}>실제 코드 흐름 · {flow.source}</p></figure>;
        })()}
        {item.id === "report-composition" && <figure className={styles.technicalFlow}>
          <figcaption>응답 분석과 승인 원고 조합</figcaption>
          <ol>
            <li><strong>22개 상황형 문항 응답</strong><span>동일한 응답을 각 분석 영역의 입력으로 사용</span></li>
            <li><strong>독립된 분석 영역</strong><span>같은 응답을 기준으로 각 영역의 값을 산출</span><ul className={styles.analysisBranches}>
              <li><strong>성향·캐릭터</strong><span>성향 점수 계산 → 유형 분류와 판단 근거 확인</span></li>
              <li><strong>세부 지표·행동 패턴</strong><span>지표와 행동 패턴 산출 · 근거 부족 시 판단 보류</span></li>
              <li><strong>관계 능력치</strong><span>개별 능력치와 종합 점수 계산</span></li>
            </ul></li>
            <li><strong>유형·지표·행동 패턴별 승인 원고 선택</strong><span>원고 가용성과 승인 상태 확인 · 미준비 유형 구매 제한</span></li>
            <li><strong>개인별 유료 리포트 구성</strong><span>총 5개 챕터 · 구매 시점의 분석과 표현 데이터 저장</span></li>
          </ol>
          <p className={styles.flowSource}>실제 코드 흐름 · buildRelationshipHybridFreeResult · composePaidReportVNext3 · composePaidReportAbilitiesV3</p>
        </figure>}
        {item.comparison && <figure className={styles.measurements}>
          <figcaption>합성·대표 응답의 산식 비교 사례 · 실제 사용자 통계가 아닙니다.</figcaption>
          <table className={styles.comparison}><thead><tr><th scope="col">검증 사례</th><th scope="col">기존 산술평균</th><th scope="col">변경 후 종합 점수</th></tr></thead><tbody>{item.comparison.map(row => <tr key={row.label}><th scope="row">{row.label}</th><td>{row.before}점</td><td>{row.after}점</td></tr>)}</tbody></table>
        </figure>}
        {item.measurements && <figure className={styles.measurements}><figcaption>브라우저 PDF의 과거 측정 · 서로 다른 측정 기준</figcaption><dl>{item.measurements.map((measurement) => <div key={measurement.label}><dt>{measurement.label}</dt><dd><strong>{measurement.value}</strong><p>{measurement.condition}</p></dd></div>)}</dl></figure>}
        <section><h3>{item.id === "pdf-rendering" ? "서버 PDF와 데이터 일관성" : "검증과 결과"}</h3><p>{item.verification.split("\n\n").map((paragraph, index) => <span key={paragraph}>{index > 0 && <><br /><br /></>}{paragraph}</span>)}</p></section>
        <a className={styles.back} href="#relationship-cases">기술 사례 목록으로 <span aria-hidden="true">↑</span></a>
      </div>
    </section>)}
  </>;
}
