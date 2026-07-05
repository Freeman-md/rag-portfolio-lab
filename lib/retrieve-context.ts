import { EMBEDDING_MODEL, openai } from "./openai";
import { EmbeddedChunk, RetrievedChunk } from "./types";
import { chunkToEmbeddingInput } from "./helpers";
import { supabaseServer } from "./supabase-server";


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

export async function retrieveRelevantContext(
  question: string,
  limit = 4
): Promise<RetrievedChunk[]> {
  const queryEmbedding = await createEmbedding(question);
  
  const { data, error } = await supabaseServer.rpc("match_site_chunks", {
    query_embedding: queryEmbedding,
    match_count: limit,
  })

  if (error) {
    throw error
  }

  return (data ?? []).map((chunk: EmbeddedChunk) => ({
    id: chunk.id,
    title: chunk.title,
    category: chunk.category,
    url: chunk.url,
    content: chunk.content,
    keywords: chunk.keywords ?? [],
    score: chunk.similarity
  }))
}