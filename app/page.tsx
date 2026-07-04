"use client";

import { useState } from "react";

type Source = {
  id: string;
  title: string;
  url: string;
  score: number;
};

export default function HomePage() {
  const [message, setMessage] = useState("");
  const [answer, setAnswer] = useState("");
  const [sources, setSources] = useState<Source[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    setIsLoading(true);
    setAnswer("");
    setSources([]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: trimmedMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setAnswer(data.error ?? "Something went wrong.");
        return;
      }

      setAnswer(data.answer);
      setSources(data.sources ?? []);
    } catch {
      setAnswer("Failed to reach the chat API.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-12">
      <h1 className="text-3xl font-semibold">Portfolio Chatbot Lab</h1>

      <p className="mt-3 text-sm text-gray-600">
        Phase 2.5: hardcoded chunk retrieval. Still no embeddings.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Ask about Freeman's projects, skills, or background..."
          rows={5}
          className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-black"
        />

        <button
          type="submit"
          disabled={isLoading}
          className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          {isLoading ? "Thinking..." : "Ask"}
        </button>
      </form>

      {answer && (
        <section className="mt-8 rounded-lg border border-gray-200 p-4">
          <h2 className="text-sm font-semibold">Answer</h2>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-6">{answer}</p>
        </section>
      )}

      {sources.length > 0 && (
        <section className="mt-4 rounded-lg border border-gray-200 p-4">
          <h2 className="text-sm font-semibold">Retrieved sources</h2>

          <ul className="mt-2 space-y-2 text-sm">
            {sources.map((source) => (
              <li key={source.id}>
                <span className="font-medium">{source.title}</span>{" "}
                <span className="text-gray-500">
                  ({source.url}, score: {source.score})
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}