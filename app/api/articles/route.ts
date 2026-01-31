import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET - List all articles (newest first)
export async function GET() {
  try {
    const articles = await prisma.article.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        slug: true,
        summary: true,
        createdAt: true,
      },
    });
    return NextResponse.json(articles);
  } catch (error) {
    console.error("Articles list error:", error);
    return NextResponse.json(
      { error: "Failed to fetch articles" },
      { status: 500 }
    );
  }
}

// POST - Create new article (admin)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, content, summary } = body;

    if (!title || !content) {
      return NextResponse.json(
        { error: "Title and content are required" },
        { status: 400 }
      );
    }

    const slug = generateSlug(title);

    const existing = await prisma.article.findUnique({ where: { slug } });
    const finalSlug = existing
      ? `${slug}-${Date.now().toString(36)}`
      : slug;

    const article = await prisma.article.create({
      data: {
        title,
        slug: finalSlug,
        content,
        summary: summary || content.slice(0, 200),
      },
    });

    return NextResponse.json(article);
  } catch (error) {
    console.error("Article create error:", error);
    return NextResponse.json(
      { error: "Failed to create article" },
      { status: 500 }
    );
  }
}

function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}
