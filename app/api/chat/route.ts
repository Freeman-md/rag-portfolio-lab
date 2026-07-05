import OpenAI from "openai";
import { retrieveRelevantContext } from "@/lib/retrieve-context";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = body?.message;

    if (!message || typeof message !== "string") {
      return Response.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    const retrievedChunks = await retrieveRelevantContext(message, 4);

    if (retrievedChunks.length === 0) {
      return Response.json({
        answer: "I don't know based on the provided website context.",
        sources: [],
      });
    }

    const contextBlock = retrievedChunks
      .map((chunk, index) => {
        return `
                [Source ${index + 1}]
                Title: ${chunk.title}
                Category: ${chunk.category}
                URL: ${chunk.url}
                Similarity score: ${chunk.score.toFixed(4)}
                Content: ${chunk.content}
              `.trim();
      })
      .join("\n\n");

    const response = await openai.responses.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      instructions: `
          You are Freeman's portfolio website chatbot.

          Answer only from the retrieved website context.

          Rules:
          - If the retrieved context does not directly support the answer, say: "I don't know based on the provided website context."
          - Do not use outside knowledge.
          - Do not infer missing facts.
          - Do not mention sources that were not provided.
          - Keep answers short, factual, and useful.
      `.trim(),
      input: `
        Retrieved website context:
        ${contextBlock}

        User question:
        ${message}
      `.trim(),
    });

    return Response.json({
      answer: response.output_text,
      sources: retrievedChunks.map((chunk) => ({
        id: chunk.id,
        title: chunk.title,
        url: chunk.url,
        score: Number(chunk.score).toFixed(4),
      })),
    });
  } catch (error) {
    console.error("Chat route error:", error);

    return Response.json(
      { error: "Something went wrong while generating the answer." },
      { status: 500 }
    );
  }
}