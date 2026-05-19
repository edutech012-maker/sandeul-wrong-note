"use client";

import { useRef, useState } from "react";

interface Props {
  onImageSelect: (base64: string, preview: string) => void;
  preview: string | null;
}

export default function ImageUpload({ onImageSelect, preview }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      const base64 = dataUrl.split(",")[1];
      onImageSelect(base64, dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith("image/")) handleFile(file);
  };

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`
        relative cursor-pointer rounded-3xl border-4 border-dashed transition-all duration-200
        flex flex-col items-center justify-center min-h-48 overflow-hidden
        ${dragging
          ? "border-amber-400 bg-amber-100 scale-[1.02]"
          : "border-amber-200 bg-white/70 hover:bg-amber-50 hover:border-amber-300"
        }
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
      />
      {preview ? (
        <img src={preview} alt="업로드된 문제" className="max-h-64 object-contain rounded-2xl p-2" />
      ) : (
        <div className="flex flex-col items-center gap-3 p-6 text-center">
          <span className="text-5xl animate-wiggle inline-block">📸</span>
          <p className="text-amber-700 font-bold text-lg">문제 사진을 올려주세요!</p>
          <p className="text-amber-400 text-sm">클릭하거나 사진을 드래그하세요 ✨</p>
        </div>
      )}
    </div>
  );
}
