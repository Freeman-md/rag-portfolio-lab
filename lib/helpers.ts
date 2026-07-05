import { SiteKnowledgeChunk } from "./types";

export function chunkToEmbeddingInput(chunk: SiteKnowledgeChunk) {
  return `
Title: ${chunk.title}
Category: ${chunk.category}
URL: ${chunk.url}
Keywords: ${chunk.keywords.join(", ")}
Content: ${chunk.content}
  `.trim();
}