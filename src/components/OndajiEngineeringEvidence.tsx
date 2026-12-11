import styles from "./OndajiEngineeringEvidence.module.css";

// Fields and order verified against the actual production alert capture.
// Private values are omitted; this is a reconstruction, not an event screenshot.
export function SlackAlertEvidence() {
  const fields = [
    ["오류 유형", "API 오류"],
    ["API", "POST · 경로 비공개"],
    ["응답", "400 · 내부 응답 코드 비공개"],
    ["응답 설명", "응답 내용 비공개"],
    ["실패 유형", "HTTP 4xx"],
    ["발생 화면", "화면 경로 비공개"],
    ["환경", "production"],
    ["배포 커밋", "배포 식별자 비공개"],
  ];
  return <figure className={styles.evidence} aria-labelledby="slack-evidence-caption" data-evidence="slack">
    <figcaption id="slack-evidence-caption" className={styles.caption}>Slack Block Kit <span>실제 템플릿 기반 공개용 예시</span></figcaption>
    <div className={styles.alert}>
      <div className={styles.bot}><span className={styles.avatar} aria-hidden="true">FE</span><strong>FE 오류 알림봇</strong><span className={styles.app}>앱</span></div>
      <h4>[확인 요청] API 오류</h4>
      <p className={styles.frequency}>발생량: 24시간 안에 5건 이상</p>
      <dl className={styles.fields}>{fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <span className={styles.privateLink}>Sentry에서 확인 <span>· 비공개 링크</span></span>
    </div>
    <p className={styles.disclosure}>운영 알림의 정보 구성을 재현한 예시입니다. API 경로·응답 내용·배포 식별자는 공개하지 않습니다.</p>
    <div className={styles.thread}><span>스레드 연결 방식</span><p>원본 알림의 <code>ts</code> → Jira 티켓 조회·생성 → 같은 <code>thread_ts</code>에 티켓 링크 연결</p></div>
  </figure>;
}

export function BuildPerformanceEvidence() {
  const before = 140;
  const after = 69;
  const reduction = Math.round((1 - after / before) * 100);
  return <figure className={styles.evidence} aria-labelledby="build-evidence-caption" data-evidence="build">
    <figcaption id="build-evidence-caption" className={styles.buildHeading}><span>로컬 프로덕션 빌드 시간</span><p><strong>약 {reduction}%</strong><span>단축</span></p></figcaption>
    <dl className={styles.chart}>{[["Before · webpack", before], ["After · Next.js 16 / Turbopack", after]].map(([label, value], index) => <div key={label} className={styles.row}><dt>{label}</dt><dd><span className={styles.track} aria-hidden="true"><span className={index === 1 ? styles.after : styles.before} style={{ width: `${Number(value) / before * 100}%` }} /></span><strong>{value}초</strong></dd></div>)}</dl>
    <p className={styles.conditions}>Apple M3 Pro · 캐시 없는 로컬 프로덕션 빌드 · 변경 전후 각 2회 평균</p>
    <p className={styles.conditions}>Next.js 버전 변경과 Turbopack 전환을 함께 적용한 측정 결과입니다.</p>
  </figure>;
}
