"use client";

const COUNTS = [1, 3, 5, 10];

interface Props {
  count: number;
  onChange: (count: number) => void;
}

export default function ProblemCountSelector({ count, onChange }: Props) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-amber-700 font-bold text-sm whitespace-nowrap">문제 수</span>
      <div className="flex gap-2">
        {COUNTS.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`
              w-12 h-12 rounded-full font-bold text-base transition-all duration-200
              border-2 hover:scale-110 active:scale-95 shadow-sm
              ${count === n
                ? "bg-amber-400 border-amber-500 text-white shadow-amber-300/60 scale-105"
                : "bg-white border-amber-200 text-amber-600 hover:border-amber-400 hover:bg-amber-50"
              }
            `}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
