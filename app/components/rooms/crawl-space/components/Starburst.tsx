"use client";

export default function Starburst() {
  return (
    <div className="relative w-full h-[40vh] flex items-center justify-center">
      <svg viewBox="0 0 200 200" className="w-[60%] h-[60%]">
        <g stroke="#ffffff" strokeWidth="1">
          {Array.from({ length: 32 }).map((_, i) => {
            const angle = (i / 32) * Math.PI * 2;
            const x = 100 + Math.cos(angle) * 90;
            const y = 100 + Math.sin(angle) * 90;
            return <line key={i} x1="100" y1="100" x2={x} y2={y} />;
          })}
        </g>
      </svg>
    </div>
  );
}
