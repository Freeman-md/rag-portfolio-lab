import { siteKnowledgeChunks, type SiteKnowledgeChunk } from "@/lib/site-knowledge";
import { openai } from "./openai";

type EmbeddedChunk = SiteKnowledgeChunk & {
  embedding: number[];
};

export type RetrievedChunk = SiteKnowledgeChunk & {
  score: number;
};

const EMBEDDING_MODEL =
  process.env.OPENAI_EMBEDDING_MODEL ?? "text-embedding-3-small";

let embeddedChunksPromise: Promise<EmbeddedChunk[]> | null = null;

function chunkToEmbeddingInput(chunk: SiteKnowledgeChunk) {
  return `
Title: ${chunk.title}
Category: ${chunk.category}
URL: ${chunk.url}
Keywords: ${chunk.keywords.join(", ")}
Content: ${chunk.content}
  `.trim();
}

async function createEmbedding(input: string) {
  const response = await openai.embeddings.create({
    model: EMBEDDING_MODEL,
    input,
  });

  const embedding = response.data[0].embedding;

  if (!embedding) {
    throw new Error("Failed to create embedding.");
  }

  return embedding;
}

function cosineSimilarity(a: number[], b: number[]) {
  if (a.length !== b.length) {
    throw new Error("Embedding vectors must have the same length.");
  }

  let dotProduct = 0;
  let magnitudeA = 0;
  let magnitudeB = 0;

  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i];
    magnitudeA += a[i] * a[i];
    magnitudeB += b[i] * b[i];
  }

  if (magnitudeA === 0 || magnitudeB === 0) {
    return 0;
  }

  return dotProduct / (Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB));
}

async function getEmbeddedChunks() {
  if (!embeddedChunksPromise) {
    embeddedChunksPromise = Promise.all(
      siteKnowledgeChunks.map(async (chunk) => {
        const embedding = await createEmbedding(chunkToEmbeddingInput(chunk));

        return {
          ...chunk,
          embedding,
        };
      })
    );
  }

  return embeddedChunksPromise;
}

export async function retrieveRelevantContext(
  question: string,
  limit = 4
): Promise<RetrievedChunk[]> {
  const questionEmbedding = await createEmbedding(question);
  const embeddedChunks = await getEmbeddedChunks();

  return embeddedChunks
    .map((chunk) => {
      const score = cosineSimilarity(questionEmbedding, chunk.embedding);

      const { embedding, ...chunkWithoutEmbedding } = chunk;

      return {
        ...chunkWithoutEmbedding,
        score,
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}