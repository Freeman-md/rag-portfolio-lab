import "dotenv/config";
import { chunkToEmbeddingInput } from "@/lib/helpers";
import { EMBEDDING_MODEL, openai } from "@/lib/openai";
import { siteKnowledgeChunks } from "@/lib/site-knowledge";
import { createClient } from "@supabase/supabase-js";
import { supabaseServer } from "@/lib/supabase-server";



async function main() {
    for (const chunk of siteKnowledgeChunks) {
        const response = await openai.embeddings.create({
            model: EMBEDDING_MODEL,
            input: chunkToEmbeddingInput(chunk)
        })

        const embedding = response.data[0]?.embedding

        if (!embedding) {
            throw new Error(`No embedding returned for ${chunk.id}`)
        }

        const { error } = await supabaseServer.from("site_chunks").upsert({
            id: chunk.id,
            title: chunk.title,
            category: chunk.category,
            url: chunk.url,
            content: chunk.content,
            keywords: chunk.keywords,
            embedding,
        });

        if (error) {
            throw error;
        }

        console.log(`Seeded: ${chunk.title}`);
    }
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});