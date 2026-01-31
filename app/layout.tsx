import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Maahiti — AI Knowledge Base",
  description:
    "Learn AI and technical concepts in plain language. Interactive explainer and daily articles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="min-h-screen antialiased font-sans">
        <header className="border-b border-[var(--border)] bg-[var(--card)]">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-semibold hover:opacity-80">
              Maahiti
            </Link>
            <nav className="flex gap-6">
              <Link
                href="/"
                className="text-sm text-[var(--muted)] hover:text-[var(--foreground)]"
              >
                Explainer
              </Link>
              <Link
                href="/articles"
                className="text-sm text-[var(--muted)] hover:text-[var(--foreground)]"
              >
                Articles
              </Link>
              <Link
                href="/admin/articles/new"
                className="text-sm text-[var(--muted)] hover:text-[var(--foreground)]"
              >
                Write
              </Link>
            </nav>
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
