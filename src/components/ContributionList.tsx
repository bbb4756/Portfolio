import type { CaseStudyBlock } from "@/lib/schema";

type Timeline = Extract<CaseStudyBlock, { type: "timeline" }>;

export function ContributionList({ block }: { block: Timeline }) {
  const groups = Map.groupBy(block.items, (item) => item.group ?? "");
  return <section className="case-block contributions" aria-labelledby={`${block.id}-title`}>
    <header className="contributions-heading"><p className="eyebrow">My Contributions</p><h2 id={`${block.id}-title`}>주요 기여</h2></header>
    <div className="contributions-groups">{Array.from(groups, ([group, items]) => {
      const ItemHeading = group ? "h4" : "h3";
      return <section className="contribution-group" key={group}>
      {group && <h3>{group}</h3>}
      {items.map((item) => <article className={`contribution-item${item.result ? " contribution-item-featured" : ""}`} key={`${item.period}-${item.title}`}>
        <span className="contribution-number">{item.period}</span>
        <div className="contribution-copy"><ItemHeading>{item.title}</ItemHeading><p>{item.body}</p>
          {item.result && <div className={`contribution-result${/\d/.test(item.result.value) ? " contribution-result-numeric" : ""}`}>
            <div><strong>{item.result.value}</strong><span>{item.result.label}</span></div>
            {item.result.evidence && <p>{item.result.evidence}</p>}
          </div>}
        </div>
      </article>)}
    </section>;})}</div>
  </section>;
}
