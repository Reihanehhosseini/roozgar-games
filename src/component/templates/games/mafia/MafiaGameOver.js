"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import confetti from "canvas-confetti";

export default function MafiaGameOver({ players, winner, onNewGame }) {
  const aliveMafia = players.filter(
    (player) => player.isAlive && player.role.team === "mafia",
  ).length;
  const aliveCitizens = players.filter(
    (player) => player.isAlive && player.role.team === "citizen",
  ).length;

  const mascotRef = useRef(null);
  const titleRef = useRef(null);
  const winnerRef = useRef(null);
  const statsRef = useRef(null);
  const playersRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const timeline = gsap.timeline();
    timeline
      .fromTo(
        mascotRef.current,
        { y: 80, opacity: 0, scale: 0.72, rotation: -8 },
        { y: 0, opacity: 1, scale: 1, rotation: 0, duration: 0.85, ease: "back.out(1.7)" },
      )
      .call(() => {
        confetti({
          particleCount: 110,
          spread: 100,
          startVelocity: 36,
          origin: { x: 0.5, y: 0.3 },
          colors: winner === "mafia"
            ? ["#FFD34A", "#F68A08", "#FFF8E8", "#8E5666", "#243F68"]
            : ["#FFD34A", "#F68A08", "#FFF8E8", "#7EB2CC", "#243F68"],
        });
      })
      .fromTo(titleRef.current, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, "-=0.2")
      .fromTo(winnerRef.current, { scale: 0.75, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(1.8)" })
      .fromTo(statsRef.current?.children || [], { y: 25, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.4 })
      .fromTo(playersRef.current?.children || [], { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.045, duration: 0.35 })
      .fromTo(buttonRef.current, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 });

    return () => timeline.kill();
  }, [winner]);

  const mafiaWon = winner === "mafia";

  return (
    <main className="mafia-scene relative flex min-h-screen flex-col items-center overflow-hidden bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-4 py-6 sm:py-9">
      <div className="mafia-sparkles pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-16 top-36 h-48 w-48 rounded-full bg-white/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-14 top-80 h-52 w-52 rounded-full bg-[#FFD34A]/20 blur-3xl" />

      <div
        ref={mascotRef}
        className="relative z-10 -mb-5 flex h-48 w-full max-w-64 items-center justify-center sm:h-60 sm:max-w-72"
      >
        <Image
          src="/images/3-bgremove.png"
          alt="ماسکات روزگار"
          width={420}
          height={420}
          priority
          className="h-full w-full object-contain drop-shadow-[0_15px_15px_rgba(25,54,85,0.25)]"
        />
      </div>

      <section className="relative z-10 w-full max-w-xl">
        <div
          ref={titleRef}
          className="mx-auto w-fit -rotate-2 rounded-[22px] border-4 border-[#FFD34A] bg-[#243F68] px-7 py-3 text-center shadow-[0_7px_0_#183252]"
        >
          <h1 className="text-3xl font-black tracking-wide text-white sm:text-4xl">
            GAME OVER!
          </h1>
        </div>

        <div
          ref={winnerRef}
          className="relative mt-8 rounded-[28px] border-[3px] border-[#F5D99B] bg-[#FFF8E9] px-5 py-6 text-center shadow-[0_8px_0_rgba(36,63,104,0.18)] sm:px-8"
        >
          <div
            className="absolute -top-7 left-1/2 -translate-x-1/2 text-5xl drop-shadow-md"
            aria-hidden="true"
          >
            {mafiaWon ? "🕵️" : "🏆"}
          </div>
          <p className="mt-3 text-xs font-black tracking-[0.22em] text-[#71869A]">
            THE WINNER IS
          </p>
          <h2
            className="mt-2 font-persianFont text-2xl font-black text-[#243F68] sm:text-3xl"
            dir="rtl"
          >
            {mafiaWon ? "مافیا برنده شد!" : "شهروندها برنده شدند!"}
          </h2>
          <p
            className="mt-2 font-persianFont text-sm font-bold text-[#71869A]"
            dir="rtl"
          >
            شب تموم شد و رازها فاش شدند!
          </p>
        </div>

        <div ref={statsRef} className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
          <div className="rounded-3xl border-[3px] border-[#E8B6B8] bg-linear-to-b from-white to-[#F8E2DF] p-4 text-center shadow-[0_6px_0_rgba(36,63,104,0.12)]">
            <div className="text-2xl" aria-hidden="true">
              🕵️
            </div>
            <h3
              className="mt-1 font-persianFont text-sm font-black text-[#9A4551]"
              dir="rtl"
            >
              مافیای زنده
            </h3>
            <p className="mt-1 text-4xl font-black text-[#243F68]">
              {aliveMafia}
            </p>
          </div>
          <div className="rounded-3xl border-[3px] border-[#A7C9F5] bg-linear-to-b from-white to-[#DCEBFF] p-4 text-center shadow-[0_6px_0_rgba(36,63,104,0.12)]">
            <div className="text-2xl" aria-hidden="true">
              🛡️
            </div>
            <h3
              className="mt-1 font-persianFont text-sm font-black text-[#24558B]"
              dir="rtl"
            >
              شهروند زنده
            </h3>
            <p className="mt-1 text-4xl font-black text-[#243F68]">
              {aliveCitizens}
            </p>
          </div>
        </div>

        <h3
          className="mb-3 mt-8 text-center font-persianFont text-lg font-black text-white [text-shadow:0_2px_0_#294F80]"
          dir="rtl"
        >
          نقش همه‌ی بازیکن‌ها
        </h3>
        <div ref={playersRef} className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {players.map((player) => (
            <div
              key={player.id}
              className={`rounded-[20px] border-[3px] p-3 text-center shadow-[0_5px_0_rgba(36,63,104,0.13)] ${player.isAlive ? "border-[#F5C56C] bg-[#FFF4DE]" : "border-[#8A9AAA] bg-[#D7E0E7] opacity-75"}`}
            >
              <p
                className="truncate font-persianFont text-sm font-black text-[#243F68]"
                dir="rtl"
              >
                {player.name}
              </p>
              <p
                className="mt-1 font-persianFont text-sm font-extrabold text-[#9A4551]"
                dir="rtl"
              >
                {player.role.name}
              </p>
              <p
                className="mt-1 font-persianFont text-[11px] font-bold text-[#71869A]"
                dir="rtl"
              >
                {player.isAlive ? "زنده" : "حذف شده"}
              </p>
            </div>
          ))}
        </div>

        <button
          ref={buttonRef}
          type="button"
          onClick={onNewGame}
          className="mt-7 w-full rounded-[22px] border-b-[5px] border-[#C66A08] bg-linear-to-b from-[#FFD34A] to-[#F68A08] px-6 py-4 font-persianFont text-xl font-black text-white shadow-lg transition-all duration-200 hover:brightness-105 active:translate-y-1 active:border-b-0"
        >
          <span className="ml-2 text-2xl" aria-hidden="true">
            ↻
          </span>
          بازی جدید
        </button>

        <div className="mt-6 text-center text-xs font-bold tracking-[0.2em] text-[#365D7A]/75">
          ROOZEGAR • PARTY GAMES
        </div>
      </section>
    </main>
  );
}
