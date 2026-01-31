import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function ArticlesPage() {
  const articles = await prisma.article.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-semibold mb-2">Articles</h1>
        <p className="text-[var(--muted)]">
          Plain-language explanations of AI and technical concepts, written for
          non-technical readers.
        </p>
      </section>

      {articles.length === 0 ? (
        <div className="p-8 rounded-xl border border-[var(--border)] bg-[var(--card)] text-center text-[var(--muted)]">
          No articles yet. Articles will appear here once they&apos;re published.
        </div>
      ) : (
        <ul className="space-y-4">
          {articles.map((article) => (
            <li key={article.id}>
              <Link
                href={`/articles/${article.slug}`}
                className="block p-6 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent)] transition-colors"
              >
                <h2 className="text-xl font-semibold mb-2">{article.title}</h2>
                <p className="text-[var(--muted)] text-sm mb-2 line-clamp-2">
                  {article.summary}
                </p>
                <time
                  dateTime={article.createdAt.toISOString()}
                  className="text-sm text-[var(--muted)]"
                >
                  {new Date(article.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
