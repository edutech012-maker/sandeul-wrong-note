"use client";

import { Subject } from "@/types";

const SUBJECTS: { label: Subject; emoji: string; color: string }[] = [
  { label: "국어", emoji: "📖", color: "from-pink-300 to-pink-400" },
  { label: "영어", emoji: "🌍", color: "from-blue-300 to-blue-400" },
  { label: "수학", emoji: "📐", color: "from-purple-300 to-purple-400" },
  { label: "과학", emoji: "🔬", color: "from-green-300 to-green-400" },
  { label: "역사", emoji: "🏛️", color: "from-orange-300 to-orange-400" },
];

interface Props {
  selected: Subject | null;
  onSelect: (subject: Subject) => void;
}

export default function SubjectSelector({ selected, onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {SUBJECTS.map(({ label, emoji, color }) => (
        <button
          key={label}
          onClick={() => onSelect(label)}
          className={`
            px-5 py-2.5 rounded-full font-bold text-base transition-all duration-200
            border-3 shadow-md hover:scale-110 active:scale-95
            ${selected === label
              ? `bg-gradient-to-br ${color} border-amber-400 text-white shadow-amber-300/50 scale-105`
              : "bg-white border-amber-200 text-amber-700 hover:border-amber-400 hover:bg-amber-50"
            }
          `}
          style={{ borderWidth: "2.5px" }}
        >
          <span className="mr-1">{emoji}</span> {label}
        </button>
      ))}
    </div>
  );
}
