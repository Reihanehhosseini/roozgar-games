"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function RoundPlay({
  word,
  time,
  onMistake,
  onFinish,
  category,
  points,
  activeTeam = 1,
  onTimeUpdate,
}) {
  const [remainingTime, setRemainingTime] = useState(time);
  const finishCalled = useRef(false);

  useEffect(() => {
    if (remainingTime <= 0) {
      if (!finishCalled.current) {
        finishCalled.current = true;
        onFinish();
      }
      return;
    }

    onTimeUpdate(time - remainingTime);

    const timer = setTimeout(() => {
      setRemainingTime((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearTimeout(timer);
  }, [remainingTime, time, onFinish, onTimeUpdate]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const handleFinish = () => {
    if (finishCalled.current) return;

    finishCalled.current = true;
    onFinish();
  };

  const progress = time > 0 ? (remainingTime / time) * 100 : 0;
  const timerColor = remainingTime <= 10 ? "#EF5350" : "#FFD34A";

  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-hidden bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-5 py-6 sm:py-8">
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#67B5E2]/10 via-transparent to-[#DDF0FF]/40" />
      <span className="pointer-events-none absolute left-[7%] top-[20%] text-4xl text-[#FFD45A] drop-shadow-md">
        ✦
      </span>
      <span className="pointer-events-none absolute right-[8%] top-[40%] text-3xl text-white/80">
        ✦
      </span>

      <div className="relative z-10 flex w-full max-w-md flex-col items-center mt-7">
        <div className="flex min-h-18 w-[82%] mb-2 items-center justify-center gap-4 rounded-full border-[3px] border-[#FFE5A0] bg-linear-to-b from-[#315B89] via-[#1E426F] to-[#122E54] px-6 shadow-[0_4px_0_#B77A34,0_14px_24px_rgba(18,49,79,0.28),inset_0_3px_5px_rgba(255,255,255,0.25)] sm:min-h-24">
          <span className="text-3xl sm:text-4xl" aria-hidden="true">
            ⏱️
          </span>
          <span className="text-3xl font-black tracking-wider text-white tabular-nums [text-shadow:0_3px_0_#102746] sm:text-5xl">
            {formatTime(remainingTime)}
          </span>
        </div>
        <div className="mt-3 h-2.5 w-[82%] overflow-hidden rounded-full border border-white/80 bg-white/50 shadow-inner">
          <div
            className="h-full rounded-full transition-[width] duration-500"
            style={{ width: `${progress}%`, backgroundColor: timerColor }}
          />
        </div>

        <Image
          src="/images/5-bgremove.png"
          alt="Roozegar mascot"
          width={250}
          height={250}
          priority
          className="relative z-10 -mb-8 mt-2 h-56 w-56 object-contain drop-shadow-[0_10px_10px_rgba(17,52,83,0.28)] sm:h-64 sm:w-64"
        />

        <section className="relative z-20 flex gap-4 min-h-52 w-full flex-col items-center rounded-[2.5rem] border-[5px] border-[#E9B96F] bg-linear-to-b from-[#FFF9EA] via-[#FFF1D7] to-[#F9DFAF] px-5 pb-6 pt-4 shadow-[inset_0_3px_8px_rgba(255,255,255,0.95),0_8px_0_#C88B4A,0_18px_28px_rgba(20,58,88,0.25)] sm:px-7">
          <span className="rounded-full font-persianFont border-2 border-[#FFE7AA] bg-linear-to-b from-[#315B89] to-[#17375F] px-8 py-1 text-sm font-black text-white ">
            {category?.title || "Pantomime"}
          </span>
          <h1 className="mt-5 wrap-break-word text-center text-2xl font-black leading-relaxed text-[#193D68] sm:text-3xl font-persianFont">
            {word}
          </h1>
          <p className="mt-2 text-xs font-extrabold tracking-wide text-[#74869A]">
            TEAM {activeTeam} • ACT IT OUT!
          </p>
        </section>

        <div className="relative z-20 mt-6 flex w-full gap-3">
          <button
            onClick={onMistake}
            className="flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full border-[3px] border-[#C7DDF0] bg-linear-to-b from-[#315B89] to-[#17375F] px-3 py-3 text-base font-black text-white shadow-[0_4px_0_#10294A,0_10px_16px_rgba(30,55,80,0.2)] transition-all hover:brightness-110 active:translate-y-1 active:shadow-[0_2px_0_#10294A]"
          >
            <span aria-hidden="true">✕</span> Mistake
          </button>
          <button
            onClick={handleFinish}
            className="flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full border-[3px] border-[#FFE9A9] bg-linear-to-b from-[#FFD84D] via-[#FFB622] to-[#F27B08] px-3 py-3 text-base font-black text-white shadow-[0_4px_0_#B95E0A,0_10px_16px_rgba(40,59,70,0.2)] transition-all hover:brightness-105 active:translate-y-1 active:shadow-[0_2px_0_#B95E0A]"
          >
            <span aria-hidden="true">✓</span> Finish
          </button>
        </div>
        <p className="relative z-10 mt-5 text-[10px] font-black tracking-[0.25em] text-[#254C73]/70">
          ROOZEGAR • PARTY GAMES
        </p>
      </div>
    </main>
  );
}
