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

    const contextBlock =
      retrievedChunks.length > 0
        ? retrievedChunks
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
            .join("\n\n")
        : "No relevant website context was retrieved.";

    const response = await openai.responses.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      instructions: `
You are Freeman's portfolio website chatbot.

You must answer using only the provided website context.

Rules:
- If the provided context contains the answer, answer concisely.
- If the provided context does not contain the answer, say: "I don't know based on the provided website context."
- Do not invent projects, dates, employers, technologies, achievements, or personal details.
- Do not use outside knowledge.
- Keep answers short and factual.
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
        score: chunk.score,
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