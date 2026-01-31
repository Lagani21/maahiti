import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const existing = await prisma.article.findFirst();
  if (existing) {
    console.log("Database already has articles, skipping seed.");
    return;
  }

  await prisma.article.create({
    data: {
      title: "What is AI? A Gentle Introduction",
      slug: "what-is-ai",
      summary:
        "AI isn't magic—it's software that learns from examples. Here's what you need to know to understand and use it.",
      content: `## What is AI?

Artificial Intelligence (AI) is software that can learn from examples and make decisions without being explicitly programmed for every scenario. Think of it like teaching a child: you show many examples, and they learn the pattern.

## Why it matters for you

- **Chatbots** that answer customer questions
- **Summaries** of long documents in seconds
- **Image generation** from text descriptions
- **Recommendations** (like Netflix or Spotify)

## Getting started

You don't need to be a programmer. Tools like ChatGPT, Claude, and Gemini let you interact with AI through simple conversations. Start by asking questions or describing what you want—the AI will respond in plain language.

## What to watch out for

AI can make mistakes (we call this "hallucination"). Always verify important information. Use AI as a helpful assistant, not a source of truth.`,
    },
  });

  console.log("Seed complete: created sample article.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
