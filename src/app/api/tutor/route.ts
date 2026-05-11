import { NextResponse } from "next/server";
import { tutorFallback } from "@/lib/ai/tutorFallback";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as null | {
    message?: string;
    year?: number;
    lessonTitle?: string;
    persona?: string;
  };
  const message = typeof body?.message === "string" ? body.message : "";
  if (!message.trim()) {
    return NextResponse.json({ reply: "Ask a question in your own words—I will guide you step by step." }, { status: 200 });
  }

  // Optional OpenAI integration: if key exists, call it with a strict system prompt.
  const key = process.env.OPENAI_API_KEY;
  if (key) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
                "You are Nova, a child-safe AI tutor for UK primary pupils learning AI literacy. Never give direct exam answers. Use short paragraphs, guiding questions, and age-appropriate language. If asked for unsafe content, refuse and redirect to a trusted adult.",
            },
            {
              role: "user",
              content: JSON.stringify({
                year: body?.year,
                lessonTitle: body?.lessonTitle,
                persona: body?.persona,
                question: message,
              }),
            },
          ],
          temperature: 0.6,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
        const reply = data.choices?.[0]?.message?.content?.trim();
        if (reply) return NextResponse.json({ reply, source: "openai" });
      }
    } catch {
      // fall through
    }
  }

  const reply = tutorFallback(message, { year: body?.year, lessonTitle: body?.lessonTitle, persona: body?.persona });
  return NextResponse.json({ reply, source: "nova-guided" });
}
