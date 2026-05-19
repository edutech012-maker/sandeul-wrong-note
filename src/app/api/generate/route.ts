import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { GenerateRequest, GenerateResponse } from "@/types";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const body: GenerateRequest = await req.json();
    const { imageBase64, subject, problemCount } = body;

    if (!imageBase64 || !subject || !problemCount) {
      return NextResponse.json({ error: "필수 값이 누락되었습니다." }, { status: 400 });
    }

    const prompt = `
당신은 중학교 ${subject} 과목 전문 교사입니다.
업로드된 문제 이미지를 분석하여 다음 JSON 형식으로 응답해주세요.

{
  "topicAnalysis": "문제의 주제와 핵심 개념 분석 (200자 이내)",
  "keyConcepts": "관련 단원의 중점 개념 요약 (300자 이내, 핵심 내용 정리)",
  "similarProblems": [
    {
      "number": 1,
      "question": "유사 문제 내용",
      "choices": ["①선택지1", "②선택지2", "③선택지3", "④선택지4", "⑤선택지5"],
      "answer": "정답",
      "explanation": "해설 (100자 이내)"
    }
  ],
  "fillBlanks": [
    {
      "number": 1,
      "sentence": "빈칸이 포함된 문장 (빈칸은 ___로 표시)",
      "answer": "정답"
    }
  ]
}

규칙:
- similarProblems는 정확히 ${problemCount}개 생성
- 업로드된 문제와 동일한 유형/난이도의 유사 문제 생성
- fillBlanks는 반드시 10개 생성 (핵심 개념 관련 빈칸 채우기)
- 모든 응답은 한국어로 작성
- JSON만 반환하고 다른 텍스트 없음
`.trim();

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: { url: `data:image/jpeg;base64,${imageBase64}` },
            },
            { type: "text", text: prompt },
          ],
        },
      ],
      max_tokens: 4000,
      response_format: { type: "json_object" },
    });

    const content = response.choices[0].message.content;
    if (!content) {
      return NextResponse.json({ error: "AI 응답이 없습니다." }, { status: 500 });
    }

    const result: GenerateResponse = JSON.parse(content);
    return NextResponse.json(result);
  } catch (err) {
    console.error("generate API error:", err);
    return NextResponse.json({ error: "문제 생성 중 오류가 발생했습니다." }, { status: 500 });
  }
}
