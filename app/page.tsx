"use client";

import { useState } from "react";
import type { ExplainResponse } from "@/lib/types";

export default function HomePage() {
  const [term, setTerm] = useState("");
  const [context, setContext] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ExplainResponse | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!term.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          term: term.trim(),
          context: context.trim() || undefined,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to get explanation");
      }

      const data: ExplainResponse = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-semibold mb-2">
          Understand any technical concept
        </h1>
        <p className="text-[var(--muted)]">
          Enter a term and get a clear, two-part explanation: the basics you need
          to know, and how you can use it in practice.
        </p>
      </section>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
        <div>
          <label
            htmlFor="term"
            className="block text-sm font-medium mb-1.5 text-[var(--foreground)]"
          >
            What would you like to understand? <span className="text-red-500">*</span>
          </label>
          <input
            id="term"
            type="text"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="e.g. Machine Learning, API, RAG..."
            className="w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--card)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            required
            disabled={loading}
          />
        </div>
        <div>
          <label
            htmlFor="context"
            className="block text-sm font-medium mb-1.5 text-[var(--foreground)]"
          >
            Optional: How do you want to use it?
          </label>
          <input
            id="context"
            type="text"
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder="e.g. I'm building a chatbot for my small business"
            className="w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--card)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            disabled={loading}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 rounded-lg bg-[var(--accent)] text-white font-medium hover:bg-[var(--accent-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Explaining..." : "Explain"}
        </button>
      </form>

      {error && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      {result && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">
            Understanding &quot;{term}&quot;
            {context && (
              <span className="font-normal text-[var(--muted)]">
                {" "}
                · {context}
              </span>
            )}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Left: Technical basics */}
            <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--card)] space-y-4">
              <h3 className="text-lg font-semibold text-[var(--accent)]">
                What you need to know
              </h3>
              <p className="text-[var(--foreground)] leading-relaxed">
                {result.technical_basics.what_it_is}
              </p>
              <div>
                <h4 className="text-sm font-medium mb-2 text-[var(--muted)]">
                  Key points
                </h4>
                <ul className="list-disc pl-5 space-y-1 text-[var(--foreground)]">
                  {result.technical_basics.what_you_need_to_know.map(
                    (item, i) => (
                      <li key={i}>{item}</li>
                    )
                  )}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-1 text-[var(--muted)]">
                  Simple analogy
                </h4>
                <p className="text-[var(--foreground)] italic">
                  {result.technical_basics.analogy}
                </p>
              </div>
              {result.technical_basics.common_misconceptions.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium mb-2 text-[var(--muted)]">
                    Common misconceptions
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-[var(--foreground)]">
                    {result.technical_basics.common_misconceptions.map(
                      (item, i) => (
                        <li key={i}>{item}</li>
                      )
                    )}
                  </ul>
                </div>
              )}
            </div>

            {/* Right: Applications */}
            <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--card)] space-y-4">
              <h3 className="text-lg font-semibold text-[var(--accent)]">
                How to use it
              </h3>
              <div>
                <h4 className="text-sm font-medium mb-2 text-[var(--muted)]">
                  Use cases
                </h4>
                <ul className="list-disc pl-5 space-y-1 text-[var(--foreground)]">
                  {result.applications.use_cases.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-2 text-[var(--muted)]">
                  How to get started
                </h4>
                <ul className="list-disc pl-5 space-y-1 text-[var(--foreground)]">
                  {result.applications.how_to_use.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
              {result.applications.example_prompts.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium mb-2 text-[var(--muted)]">
                    Example prompts
                  </h4>
                  <ul className="space-y-2">
                    {result.applications.example_prompts.map((item, i) => (
                      <li
                        key={i}
                        className="text-sm px-3 py-2 rounded bg-[var(--background)] border border-[var(--border)] font-mono"
                      >
                        &quot;{item}&quot;
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {result.applications.limitations.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium mb-2 text-[var(--muted)]">
                    Limitations to keep in mind
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-[var(--foreground)]">
                    {result.applications.limitations.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
