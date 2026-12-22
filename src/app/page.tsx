import Link from "next/link";
import { getExperiences, getMedia, getPublishedEngineeringCases, getPublishedProjects, getSettings } from "@/lib/content";
import { SiteHeader } from "@/components/SiteHeader";
import { MagneticHero } from "@/components/MagneticHero";
import { EditorialWork } from "@/components/EditorialWork";
import { approvedPublicCopy } from "@/lib/approved-public-copy";
import { socialMetadata } from "@/lib/social-metadata";

export const metadata = socialMetadata("/");

const focusSelection = [
  { slug: "tanstack-query-cache-consistency", title: "TanStack Query 사용자별 캐시 정합성 개선", resultIndex: 0 },
  { slug: "android-webview-map-rendering", title: "Android WebView 지도 화면 깜빡임 해결", resultIndex: 0 },
  { slug: "next-react-major-migration", title: "Next.js 마이그레이션 및 빌드 최적화", resultIndex: 1 },
];

function resultLine(value: string, index: number) {
  return value.split("\n").map((line) => line.trim().replace(/^[-*]\s*/, "").replace(/\*\*|`/g, "")).filter(Boolean)[index] ?? "";
}

export default async function Home() {
  const [settings, projects, media, experiences, cases] = await Promise.all([getSettings(), getPublishedProjects(), getMedia(), getExperiences(), getPublishedEngineeringCases()]);
  const selected = settings.featuredProjectIds.length > 0
    ? settings.featuredProjectIds.map((id) => projects.find((project) => project.id === id)).filter((project) => project !== undefined).slice(0, 3)
    : projects.filter((project) => project.showOnHome).slice(0, 3);
  const focusCases = focusSelection.flatMap((selection) => {
    const item = cases.find((item) => item.slug === selection.slug);
    return item ? [{ ...selection, result: resultLine(item.result, selection.resultIndex) }] : [];
  });
  const developmentExperience = experiences.filter((experience) => experience.projectIds.some((id) => projects.some((project) => project.id === id && project.projectType === "company")));
  const buildCase = cases.find((item) => item.slug === "next-react-major-migration");
  return <>
    <SiteHeader />
    <main id="main">
      <MagneticHero name={settings.name} role={settings.role} introduction={approvedPublicCopy.introduction} stack={settings.coreStack} />
      <EditorialWork projects={selected} media={media} resultDetailsHref={buildCase ? `/engineering/${buildCase.slug}` : undefined} />
      <section className="focus-section">
        <p className="eyebrow">02 / Engineering Focus</p>
        <div className="focus-case-list">{focusCases.map((item, index) => <article key={item.slug}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{item.title}</h3><p>{item.result}</p></div><Link href={`/engineering/${item.slug}`} aria-label={`Read case — ${item.title} 상세 보기`}>Read case ↗</Link></article>)}</div>
      </section>
      <section className="experience-section" id="experience">
        <p className="eyebrow">03 / Experience</p>
        {approvedPublicCopy.experience.map((item) => <p className="about-copy" key={item.title}><strong>{item.title}</strong><br />{item.body}</p>)}
        {developmentExperience.map((experience) => <article key={experience.id}><p>{experience.period}</p><h3>{experience.company}</h3><p>{experience.role}</p></article>)}
      </section>
      <section className="contact-section" id="contact"><p className="eyebrow">04 / Contact</p><h2>Let&apos;s build<br />something useful.</h2><p>{settings.contact}</p><div className="contact-links">{settings.email && <a href={`mailto:${settings.email}`}>{settings.email} ↗</a>}{settings.githubUrl && <a href={settings.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>}{settings.resumeUrl && <a href={settings.resumeUrl} target="_blank" rel="noreferrer">Résumé ↗</a>}</div></section>
    </main>
  </>;
}
