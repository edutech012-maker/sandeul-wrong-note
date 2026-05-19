"use client";

import { GenerateResponse } from "@/types";
import { useState } from "react";

interface Props {
  result: GenerateResponse;
}

export default function ResultDisplay({ result }: Props) {
  const [openAnswers, setOpenAnswers] = useState<Set<number>>(new Set());
  const [openFillBlanks, setOpenFillBlanks] = useState<Set<number>>(new Set());

  const toggleAnswer = (i: number) => {
    setOpenAnswers((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  const toggleFillBlank = (i: number) => {
    setOpenFillBlanks((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  return (
    <div className="space-y-5 mt-6 animate-pop-in">
      {/* 주제 분석 */}
      <section className="bg-white rounded-3xl p-5 border-2 border-pink-200 shadow-md">
        <h2 className="text-pink-500 font-bold text-lg mb-3 flex items-center gap-2">
          <span className="animate-twinkle inline-block">🔍</span> 주제 분석
        </h2>
        <p className="text-amber-800 leading-relaxed text-sm">{result.topicAnalysis}</p>
      </section>

      {/* 핵심 개념 */}
      <section className="bg-white rounded-3xl p-5 border-2 border-purple-200 shadow-md">
        <h2 className="text-purple-500 font-bold text-lg mb-3 flex items-center gap-2">
          <span className="animate-twinkle inline-block">💡</span> 핵심 개념
        </h2>
        <p className="text-amber-800 leading-relaxed text-sm whitespace-pre-line">{result.keyConcepts}</p>
      </section>

      {/* 유사 문제 */}
      <section className="bg-white rounded-3xl p-5 border-2 border-blue-200 shadow-md">
        <h2 className="text-blue-500 font-bold text-lg mb-4 flex items-center gap-2">
          <span className="animate-wiggle inline-block">📝</span> 유사 문제
        </h2>
        <div className="space-y-4">
          {result.similarProblems.map((p, i) => (
            <div key={i} className="bg-blue-50 rounded-2xl p-4 border-2 border-blue-100">
              <p className="text-amber-900 font-semibold mb-3 text-sm leading-relaxed">
                <span className="text-blue-500 font-bold mr-2 text-base">{p.number}.</span>
                {p.question}
              </p>
              {p.choices && (
                <ul className="space-y-1 mb-3 ml-2">
                  {p.choices.map((c, ci) => (
                    <li key={ci} className="text-amber-700 text-sm">{c}</li>
                  ))}
                </ul>
              )}
              <button
                onClick={() => toggleAnswer(i)}
                className="text-xs px-4 py-1.5 rounded-full bg-amber-100 border-2 border-amber-300 text-amber-600 hover:bg-amber-200 transition-colors font-bold"
              >
                {openAnswers.has(i) ? "정답 숨기기 ▲" : "정답 보기 ▼"}
              </button>
              {openAnswers.has(i) && (
                <div className="mt-3 p-3 bg-amber-50 rounded-xl border-l-4 border-amber-400 animate-pop-in">
                  <p className="text-amber-600 font-bold text-sm">✅ 정답: {p.answer}</p>
                  <p className="text-amber-700 text-xs mt-1 leading-relaxed">{p.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 빈칸 채우기 */}
      <section className="bg-white rounded-3xl p-5 border-2 border-green-200 shadow-md">
        <h2 className="text-green-600 font-bold text-lg mb-4 flex items-center gap-2">
          <span className="animate-wiggle inline-block">✏️</span> 빈칸 채우기 (핵심 개념 10개)
        </h2>
        <div className="space-y-3">
          {result.fillBlanks.map((fb, i) => (
            <div key={i} className="bg-green-50 rounded-2xl p-4 border-2 border-green-100">
              <p className="text-amber-900 text-sm leading-relaxed">
                <span className="text-green-600 font-bold mr-2">{fb.number}.</span>
                {fb.sentence}
              </p>
              <button
                onClick={() => toggleFillBlank(i)}
                className="mt-2 text-xs px-4 py-1.5 rounded-full bg-amber-100 border-2 border-amber-300 text-amber-600 hover:bg-amber-200 transition-colors font-bold"
              >
                {openFillBlanks.has(i) ? "정답 숨기기 ▲" : "정답 보기 ▼"}
              </button>
              {openFillBlanks.has(i) && (
                <p className="mt-2 text-green-600 font-bold text-sm animate-pop-in">
                  → {fb.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
