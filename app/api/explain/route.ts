import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { ExplainResponse } from "@/lib/types";

const SYSTEM_PROMPT = `You are a friendly expert who explains technical and AI concepts in plain language for non-technical users.

Given a technical term and optional application context, you MUST respond with valid JSON only, no markdown, no extra text.
Use this exact structure:

{
  "technical_basics": {
    "what_it_is": "2-3 sentence plain-language definition",
    "what_you_need_to_know": ["bullet 1", "bullet 2", "bullet 3"],
    "analogy": "A simple real-world analogy to help understand",
    "common_misconceptions": ["misconception 1", "misconception 2"]
  },
  "applications": {
    "use_cases": ["use case 1", "use case 2", "use case 3"],
    "how_to_use": ["step or tip 1", "step or tip 2"],
    "example_prompts": ["example prompt 1", "example prompt 2"],
    "limitations": ["limitation 1", "limitation 2"]
  }
}

Be concise, practical, and avoid jargon. Focus on what non-technical users can actually do with the concept.`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const term = body?.term?.trim();
    const context = body?.context?.trim() || null;

    if (!term) {
      return NextResponse.json(
        { error: "Term is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    const baseUrl = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";

    if (!apiKey) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY is not configured" },
        { status: 500 }
      );
    }

    const userPrompt = context
      ? `Explain: "${term}" in the context of: ${context}`
      : `Explain: "${term}"`;

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.5,
        response_format: { type: "json_object" },
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("OpenAI API error:", err);
      return NextResponse.json(
        { error: "Failed to generate explanation" },
        { status: 502 }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: "Empty response from AI" },
        { status: 502 }
      );
    }

    const parsed: ExplainResponse = JSON.parse(content);

    // Optional: store explanation in database
    await prisma.explanation.create({
      data: {
        term,
        context,
        technicalBasics: JSON.stringify(parsed.technical_basics),
        applications: JSON.stringify(parsed.applications),
      },
    });

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Explain API error:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
