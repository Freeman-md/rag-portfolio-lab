export type SiteKnowledgeChunk = {
  id: string;
  title: string;
  category: "profile" | "skills" | "project" | "positioning";
  url: string;
  keywords: string[];
  content: string;
};

export type EmbeddedChunk = SiteKnowledgeChunk & {
  embedding: number[];
  similarity: number
};

export type RetrievedChunk = SiteKnowledgeChunk & {
  score: number;
};