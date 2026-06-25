import { NextResponse } from "next/server";
import { model } from "@/lib/gemini";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { role, company, skills, numQuestions } = body;
    const prompt = `
You are an interview preparation assistant.

Generate your response in EXACTLY this format.

Technical Questions:
1.
2.
3.
4.
5.

HR Questions:
1.
2.
3.

Preparation Roadmap:
- Step 1:
- Step 2:
- Step 3:

Rules:
- Keep the entire response under 300 words.
- Do NOT explain the answers.
- Do NOT give introductions.
- Do NOT add conclusions.
-Generate exactly ${numQuestions} technical interview questions.
- Return only the requested content.

Role: ${role}
Company: ${company}
Skills: ${skills}
`;

    const result = await model.generateContent(prompt);

    const text = result.response.text();

    return NextResponse.json({
      response: text,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to generate questions",
      },
      {
        status: 500,
      }
    );
  }
}