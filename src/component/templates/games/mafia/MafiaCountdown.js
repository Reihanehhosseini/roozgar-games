"use client";

import { useEffect, useState } from "react";

export default function MafiaCountdown({ onComplete }) {
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (count === 0) {
      onComplete();
      return;
    }

    const timer = setTimeout(() => {
      setCount((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [count, onComplete]);

  return (
    <main className="mafia-scene relative flex min-h-screen items-center justify-center overflow-hidden bg-[#101820] px-5">
      <div className="mafia-sparkles absolute inset-0" />

      <div className="relative z-10 flex flex-col items-center">
        {count > 0 && (
          <div
            key={count}
            className="mafia-card relative flex h-64 w-64 items-center justify-center animate-pulse"
          >
            <div className="absolute inset-0 rounded-full border-[5px] border-[#ffe69a]/80 shadow-[0_0_35px_rgba(255,230,154,.25)]" />

            <div className="absolute inset-5 rounded-full border-2 border-dashed border-[#ffe69a]/50" />

            <span className="text-[150px] font-black leading-none text-[#FFF4DE] [text-shadow:0_0_25px_rgba(255,215,140,0.4)]">
              {count}
            </span>
          </div>
        )}

        <h1 className="mt-10 text-xl font-black text-[#FFF4DE] font-persianFont">
          بازی مافیا شروع شد!
        </h1>

        <p className="mt-3 text-xs font-bold tracking-[0.3em] text-[#D8B66A]">
          ROOZEGAR
        </p>
      </div>
    </main>
  );
}
