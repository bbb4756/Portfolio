import type { CaseStudyBlock, MediaItem } from "@/lib/schema";
import { DeviceShowcase } from "./MediaStage";

type DeviceBlock = Extract<CaseStudyBlock, { type: "device-showcase" }>;

export function ProductMediaSequence({ block, media }: { block: DeviceBlock; media: MediaItem[] }) {
  const items = block.mediaIds.flatMap((id) => {
    const item = media.find((entry) => entry.id === id);
    return item ? [item] : [];
  });
  const showcase = block.preset === "editorial-split";
  return <section className={`case-block product-media-section${showcase ? " product-showcase" : " product-flow"}`}>
    <header className="product-section-heading"><p className="eyebrow">{showcase ? "Product Showcase" : "Core User Flow"}</p><h2>{block.title}</h2><p>{block.body}</p></header>
    <ol className="product-screen-list">{items.map((item, index) => <li key={item.id}>
      <p className="product-screen-label"><span>{String(index + 1).padStart(2, "0")}</span>{item.title.replace(/^결과미상\s*/, "")}</p>
      <DeviceShowcase mediaIds={[item.id]} media={media} preset="single-phone" interactive />
    </li>)}</ol>
  </section>;
}
