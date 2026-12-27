import { renderMermaidSVG } from "beautiful-mermaid";
import type { MarkdownRenderer } from "vitepress";

// Render during the Markdown build so the browser only loads a zoomable image.
export function diagrams(md: MarkdownRenderer) {
  const fence = md.renderer.rules.fence!;
  md.renderer.rules.fence = (tokens, index, options, env, renderer) => {
    const token = tokens[index];
    if (token.info.trim() !== "mermaid") {
      return fence(tokens, index, options, env, renderer);
    }
    const svg = renderMermaidSVG(token.content, {
      bg: "#f3faff",
      fg: "#203651",
      accent: "#146eac",
      surface: "#ffffff",
      border: "#203651",
      font: "PingFang SC",
      padding: 20,
    }).replace(/@import[^\n]+/g, "");
    const src = Buffer.from(svg).toString("base64");
    const alt = token.content.trimStart().startsWith("sequenceDiagram") ? "时序图" : "流程图";
    return `<p><img class="diagram" alt="${alt}" loading="lazy" src="data:image/svg+xml;base64,${src}"></p>\n`;
  };
}
