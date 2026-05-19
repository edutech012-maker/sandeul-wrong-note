"use client";

interface Props {
  size?: number;
}

export default function SandeulIcon({ size = 80 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* 몸통 (둥근 구름 모양) */}
      <ellipse cx="50" cy="62" rx="32" ry="24" fill="#FFF176" stroke="#FFD600" strokeWidth="2.5" />
      {/* 얼굴 (동그란 원) */}
      <circle cx="50" cy="44" r="26" fill="#FFF9C4" stroke="#FFD600" strokeWidth="2.5" />
      {/* 귀 왼쪽 */}
      <ellipse cx="30" cy="24" rx="8" ry="12" fill="#FFF9C4" stroke="#FFD600" strokeWidth="2.5" />
      <ellipse cx="30" cy="24" rx="4" ry="7" fill="#FFB3BA" />
      {/* 귀 오른쪽 */}
      <ellipse cx="70" cy="24" rx="8" ry="12" fill="#FFF9C4" stroke="#FFD600" strokeWidth="2.5" />
      <ellipse cx="70" cy="24" rx="4" ry="7" fill="#FFB3BA" />
      {/* 눈 왼쪽 */}
      <ellipse cx="41" cy="43" rx="4" ry="5" fill="#5D4037" />
      <circle cx="42.5" cy="41.5" r="1.5" fill="white" />
      {/* 눈 오른쪽 */}
      <ellipse cx="59" cy="43" rx="4" ry="5" fill="#5D4037" />
      <circle cx="60.5" cy="41.5" r="1.5" fill="white" />
      {/* 볼터치 */}
      <ellipse cx="36" cy="50" rx="6" ry="4" fill="#FFCDD2" opacity="0.7" />
      <ellipse cx="64" cy="50" rx="6" ry="4" fill="#FFCDD2" opacity="0.7" />
      {/* 코 */}
      <ellipse cx="50" cy="49" rx="3" ry="2" fill="#FFB3BA" />
      {/* 입 */}
      <path d="M44 54 Q50 59 56 54" stroke="#F06292" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* 꼬리 */}
      <circle cx="82" cy="66" r="8" fill="#FFF9C4" stroke="#FFD600" strokeWidth="2" />
    </svg>
  );
}
