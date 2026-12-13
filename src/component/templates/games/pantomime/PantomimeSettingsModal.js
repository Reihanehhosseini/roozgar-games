"use client";

import { useState } from "react";

export default function PantomimeSettingsModal({ onStart }) {
  const [wordsPerTeam, setWordsPerTeam] = useState(5);
  const [time, setTime] = useState(60);

  const handleStart = () => {
    onStart({ wordsPerTeam, time });
  };

  const OptionButton = ({ value, selected, onClick }) => (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-11 rounded-2xl border-2 px-3 py-2 text-sm font-black transition-all active:translate-y-0.5 ${
        selected
          ? "border-[#F68A08] bg-linear-to-br from-[#FFE37A] to-[#FFC234] text-[#18385D] shadow-[0_4px_0_#D68B0D]"
          : "border-[#E8C99D] bg-[#FFF9EC] text-[#26486B] shadow-[0_3px_0_#E4C393] hover:bg-white"
      }`}
    >
      {value}
    </button>
  );

  return (
    <main className="relative flex min-h-screen items-start justify-center overflow-hidden bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-4 py-14">
      <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-sky-300/10 via-transparent to-[#EAF5FF]/30" />
      <div className="relative z-10 w-full max-w-md  sm:pt-28">
        <section className="relative rounded-[2.4rem] border-[5px] border-[#F5C56C] bg-[#FFF4DE] px-5 pb-6 pt-20 shadow-[0_10px_0_#C78942,0_22px_35px_rgba(22,66,100,0.25)] sm:px-7 sm:pt-24">
          <div className="animation-title absolute -top-1 left-1/2 flex min-h-18 w-[calc(100%+1.25rem)] -translate-x-1/2 -rotate-1 items-center justify-center rounded-4xl border-4 border-[#FFE39A] bg-linear-to-br from-[#294F80] via-[#193B68] to-[#102B52] px-4 shadow-[0_7px_0_#9A652A,0_12px_18px_rgba(24,52,82,0.25)] sm:min-h-20">
            <span className="text-2xl font-black tracking-wide text-[#FFF8E8] [text-shadow:0_3px_0_#122D50] sm:text-3xl">
              ✦ Game Settings ✦
            </span>
          </div>
          <p className="mb-5 text-center text-xs font-black tracking-[0.22em] text-[#67819A]">
            PANTOMIME • ROOZEGAR
          </p>

          <div className="relative z-10 space-y-4">
            <div className="rounded-3xl border-2 border-[#E9C898] bg-linear-to-br from-[#FFFCF3] to-[#FCE9C9] p-4 shadow-[inset_0_2px_5px_rgba(255,255,255,0.9),0_4px_0_#E8C18D]">
              <div className="mb-3 flex items-center justify-between">
                <label className="font-extrabold text-[#243F68]">
                  Words Per Team
                </label>
                <span className="text-2xl" aria-hidden="true">
                  👥
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[3, 5, 7, 10, 15, 20].map((number) => (
                  <OptionButton
                    key={number}
                    value={number}
                    selected={wordsPerTeam === number}
                    onClick={() => setWordsPerTeam(number)}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-3xl border-2 border-[#E9C898] bg-linear-to-br from-[#FFFCF3] to-[#FCE9C9] p-4 shadow-[inset_0_2px_5px_rgba(255,255,255,0.9),0_4px_0_#E8C18D]">
              <div className="mb-3 flex items-center justify-between">
                <label className="font-extrabold text-[#243F68]">
                  Time Per Turn
                </label>
                <span className="text-2xl" aria-hidden="true">
                  ⏱️
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[30, 45, 60, 90, 120].map((number) => (
                  <OptionButton
                    key={number}
                    value={number}
                    selected={time === number}
                    onClick={() => setTime(number)}
                  />
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleStart}
            className="relative z-10 mt-6 flex min-h-14 w-full items-center justify-center gap-3 rounded-full border-[3px] border-[#FFEAA8] bg-linear-to-br from-[#FFCA32] via-[#FFA719] to-[#F07808] p-4 text-lg font-black text-white shadow-[0_6px_0_#B95E0A,0_12px_18px_rgba(90,50,0,0.2),inset_0_2px_3px_rgba(255,255,255,0.6)] transition-all hover:brightness-105 active:translate-y-1 active:shadow-[0_2px_0_#BD690C]"
          >
            <span aria-hidden="true">▶</span> START GAME
          </button>
          <p className="mt-4 text-center text-xs font-bold text-[#71869A]">
            Let the fun begin!
          </p>
        </section>
      </div>
    </main>
  );
}
