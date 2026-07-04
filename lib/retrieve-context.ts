import { siteKnowledgeChunks, type SiteKnowledgeChunk } from "@/lib/site-knowledge";

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "based",
  "be",
  "by",
  "can",
  "does",
  "for",
  "from",
  "has",
  "have",
  "he",
  "his",
  "i",
  "in",
  "is",
  "it",
  "me",
  "of",
  "on",
  "or",
  "that",
  "the",
  "to",
  "what",
  "with",
  "freeman",
  "chidera",
  "madudili",
]);

const QUERY_EXPANSIONS: Record<string, string[]> = {
  who: ["about", "profile", "background"],
  about: ["profile", "background"],
  project: ["projects", "portfolio"],
  projects: ["project", "portfolio"],
  frontend: ["ui", "react", "vue", "nuxt", "next.js"],
  react: ["react", "next.js"],
  nextjs: ["next.js", "react"],
  vue: ["vue", "nuxt"],
  backend: ["node.js", "express", "mongodb", "postgresql"],
  database: ["firebase", "supabase", "postgresql", "mongodb"],
  aws: ["aws", "data visualization", "forexify"],
};

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .replaceAll("next.js", "nextjs")
    .replaceAll("node.js", "nodejs")
    .replace(/[^a-z0-9+#.\s-]/g, " ");
}

function tokenize(value: string): string[] {
  return normalizeText(value)
    .split(/\s+/)
    .map((token) => token.trim())
    .filter(Boolean)
    .filter((token) => !STOP_WORDS.has(token));
}

function expandTerms(terms: string[]) {
  const expanded = new Set(terms);

  for (const term of terms) {
    const expansions = QUERY_EXPANSIONS[term] ?? [];

    for (const expansion of expansions) {
      expanded.add(expansion);
      expanded.add(normalizeText(expansion));
    }
  }

  return Array.from(expanded);
}

function scoreChunk(questionTerms: string[], chunk: SiteKnowledgeChunk) {
  const title = normalizeText(chunk.title);
  const content = normalizeText(chunk.content);
  const keywords = chunk.keywords.map(normalizeText);

  let score = 0;

  for (const term of questionTerms) {
    if (keywords.includes(term)) score += 6;
    if (title.includes(term)) score += 4;
    if (content.includes(term)) score += 1;
  }

  return score;
}

export function retrieveRelevantContext(question: string, limit = 4) {
  const baseTerms = tokenize(question);
  const questionTerms = expandTerms(baseTerms);

  const rankedChunks = siteKnowledgeChunks
    .map((chunk) => ({
      ...chunk,
      score: scoreChunk(questionTerms, chunk),
    }))
    .filter((chunk) => chunk.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return rankedChunks;
}