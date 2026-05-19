"use client";

import { useState } from "react";
import SandeulIcon from "@/components/SandeulIcon";
import SubjectSelector from "@/components/SubjectSelector";
import ImageUpload from "@/components/ImageUpload";
import ProblemCountSelector from "@/components/ProblemCountSelector";
import ResultDisplay from "@/components/ResultDisplay";
import { Subject, GenerateResponse } from "@/types";

export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [problemCount, setProblemCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!imageBase64) return setError("문제 사진을 먼저 업로드해주세요 📸");
    if (!subject) return setError("과목을 선택해주세요 ✨");

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64, subject, problemCount }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "오류가 발생했습니다.");
      }
      const data: GenerateResponse = await res.json();
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "문제 생성에 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="min-h-screen px-4 py-8"
      style={{ background: "linear-gradient(160deg, #FFFDE7 0%, #FFF9C4 40%, #FFFDE7 100%)" }}
    >
      {/* 배경 별 장식 */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {["⭐", "✨", "🌟", "💫", "⭐", "✨", "🌟", "💫"].map((star, i) => (
          <span
            key={i}
            className="absolute text-xl animate-float-up"
            style={{
              left: `${8 + i * 12}%`,
              bottom: `${5 + (i % 4) * 18}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${3 + i * 0.4}s`,
              opacity: 0.25,
            }}
          >
            {star}
          </span>
        ))}
      </div>

      <div className="relative max-w-2xl mx-auto">
        {/* 헤더 */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <span className="text-5xl animate-bounce-slow inline-block" style={{ animationDelay: "0.2s" }}>🐰</span>
          <div className="flex flex-col items-center gap-2">
            <SandeulIcon size={80} />
            <h1 className="text-3xl font-black text-amber-700 tracking-tight drop-shadow-sm">
              산들이의 오답노트
            </h1>
            <p className="text-amber-500 text-sm text-center">
              문제 사진을 올리면 AI가 유사 문제를 만들어 드려요! ✨
            </p>
          </div>
          <span className="text-5xl animate-bounce-slow inline-block" style={{ animationDelay: "0.8s" }}>🌸</span>
        </div>

        {/* 메인 카드 */}
        <div
          className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border-2 shadow-xl space-y-6"
          style={{ borderColor: "#FFE082", boxShadow: "0 8px 32px rgba(255, 193, 7, 0.18)" }}
        >
          {/* 과목 선택 */}
          <section>
            <h2 className="text-amber-600 font-bold text-sm mb-3 flex items-center gap-1">
              <span className="text-lg">1️⃣</span> 과목 선택
            </h2>
            <SubjectSelector selected={subject} onSelect={setSubject} />
          </section>

          {/* 사진 업로드 */}
          <section>
            <h2 className="text-amber-600 font-bold text-sm mb-3 flex items-center gap-1">
              <span className="text-lg">2️⃣</span> 문제 사진 업로드
            </h2>
            <ImageUpload
              onImageSelect={(b64, prev) => {
                setImageBase64(b64);
                setImagePreview(prev);
                setResult(null);
              }}
              preview={imagePreview}
            />
            {imagePreview && (
              <button
                onClick={() => { setImageBase64(null); setImagePreview(null); setResult(null); }}
                className="mt-2 text-xs text-amber-400 hover:text-amber-600 transition-colors"
              >
                ✕ 사진 제거
              </button>
            )}
          </section>

          {/* 문제 수 선택 + 생성 버튼 */}
          <section className="flex flex-col sm:flex-row items-center gap-4 justify-between">
            <div>
              <h2 className="text-amber-600 font-bold text-sm mb-2 flex items-center gap-1">
                <span className="text-lg">3️⃣</span> 생성 개수
              </h2>
              <ProblemCountSelector count={problemCount} onChange={setProblemCount} />
            </div>
            <button
              onClick={handleGenerate}
              disabled={loading || !imageBase64 || !subject}
              className={`
                flex items-center gap-2 px-7 py-3.5 rounded-2xl font-black text-lg
                transition-all duration-200 shadow-lg
                ${loading || !imageBase64 || !subject
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-amber-400 text-white hover:bg-amber-500 hover:scale-105 active:scale-95 shadow-amber-300/60"
                }
              `}
            >
              {loading ? (
                <>
                  <span className="animate-wiggle inline-block text-xl">⭐</span>
                  문제 만드는 중...
                </>
              ) : (
                <>✨ 문제 생성하기</>
              )}
            </button>
          </section>

          {/* 에러 */}
          {error && (
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-3 text-red-500 text-sm font-bold">
              ⚠️ {error}
            </div>
          )}
        </div>

        {/* 결과 */}
        {result && <ResultDisplay result={result} />}

        {/* 푸터 */}
        <p className="text-center text-amber-300 text-xs mt-8">
          산들이의 오답노트 — Powered by GPT-4o 🐰✨
        </p>
      </div>
    </main>
  );
}
