"use client";

import Image from "next/image";

export default function WordReveal({
  word,
  points,
  canChangeWord,
  onChangeWord,
  onStart,
}) {
  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-hidden bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-5 pb-8 pt-8">
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#67B5E2]/10 via-transparent to-[#DDF0FF]/40" />
      <span className="pointer-events-none absolute left-[8%] top-[14%] text-4xl text-[#FFD45A] drop-shadow-md">
        ✦
      </span>
      <span className="pointer-events-none absolute right-[8%] top-[26%] text-3xl text-white/80">
        ✦
      </span>

      <div className="relative z-10 mt-2 flex w-full max-w-md flex-col items-center">
        <Image
          src="/images/IMG_0886.png"
          alt="Roozegar mascot"
          width={240}
          height={240}
          priority
          className="relative z-10 -mb-10 h-52 w-52 object-contain drop-shadow-[0_10px_10px_rgba(17,52,83,0.28)] sm:h-60 sm:w-60"
        />

        <section className="relative z-20 w-full rounded-[2.5rem] border-[5px] border-[#E9B96F] bg-linear-to-b from-[#FFF9EA] via-[#FFF1D7] to-[#F9DFAF] px-5 pb-5 pt-7 shadow-[inset_0_3px_8px_rgba(255,255,255,0.95),0_8px_0_#C88B4A,0_18px_28px_rgba(20,58,88,0.25)] sm:px-7">
          <h1 className="text-center text-md font-black text-primary2 sm:text-3xl">
            Your Word is...
          </h1>
          <div className="mt-5 flex min-h-32 items-center justify-center px-4 py-5 ">
            <h2 className="wrap-break-word text-center text-3xl font-black leading-relaxed text-button sm:text-4xl font-persianFont">
              {word}
            </h2>
          </div>
          <div className="mt-4 text-center text-4xl" aria-hidden="true">
            🐾
          </div>
        </section>

        <div className="relative z-20 mt-7 flex w-full flex-col gap-3">
          <button
            onClick={onStart}
            className="flex min-h-16 w-full items-center justify-center gap-3 rounded-full border-[3px] border-[#FFE9A9] bg-linear-to-b from-[#FFD84D] via-[#FFB622] to-[#F27B08] p-4 text-xl font-black text-white shadow-[0_6px_0_#B95E0A,0_12px_18px_rgba(40,59,70,0.22),inset_0_2px_3px_rgba(255,255,255,0.65)] transition-all hover:brightness-105 active:translate-y-1 active:shadow-[0_2px_0_#B95E0A]"
          >
            <span aria-hidden="true">⌛</span> Get Ready!
          </button>
          <button
            onClick={onChangeWord}
            disabled={!canChangeWord}
            className="min-h-12 w-full rounded-full border-2 border-[#ADCBE1] bg-linear-to-b from-[#315B89] to-[#17375F] px-4 py-3 text-base font-extrabold text-white shadow-[0_5px_0_#10294A,0_8px_14px_rgba(30,55,80,0.2)] transition-all hover:brightness-110 active:translate-y-1 active:shadow-[0_2px_0_#10294A] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <span className="mr-2 text-2xl">↻</span>
            Change Word
          </button>
        </div>
        <p className="relative z-10 mt-5 text-[10px] font-black tracking-[0.25em] text-[#254C73]/70">
          ROOZEGAR • PARTY GAMES
        </p>
      </div>
    </main>
  );
}
