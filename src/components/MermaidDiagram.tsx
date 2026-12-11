"use client";

import { useEffect, useId, useState } from "react";
import Script from "next/script";

type MermaidApi = {
  initialize: (options: Record<string, unknown>) => void;
  render: (id: string, source: string) => Promise<{ svg: string }>;
};

export function MermaidDiagram({ source }: { source: string }) {
  const id = useId().replace(/:/g, "");
  const [svg, setSvg] = useState("");
  const [ready, setReady] = useState(false);
  const handleReady = () => {
    if ((window as Window & { mermaid?: MermaidApi }).mermaid) setReady(true);
  };
  useEffect(() => {
    if (!ready) return;
    let active = true;
    const render = async () => {
      const mermaid = (window as Window & { mermaid?: MermaidApi }).mermaid;
      if (!mermaid) return;
      mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: "dark" });
      try {
        const result = await mermaid.render(`diagram-${id}`, source);
        if (active) setSvg(result.svg);
      } catch {
        if (active) setSvg("");
      }
    };
    render();
    return () => { active = false; };
  }, [id, source, ready]);
  return <><Script src="/vendor/mermaid.min.js" strategy="afterInteractive" onLoad={handleReady} onReady={handleReady} />{!svg ? <pre className="diagram-fallback">{source}</pre> : <div className="diagram" aria-label="Architecture diagram" dangerouslySetInnerHTML={{ __html: svg }} />}</>;
}
