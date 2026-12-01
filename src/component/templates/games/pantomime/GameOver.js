"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import confetti from "canvas-confetti";

export default function GameOver({ teamScores, onRestart }) {
  const winner =
    teamScores[1] > teamScores[2] ? 1 : teamScores[2] > teamScores[1] ? 2 : 0;

  const pageRef = useRef(null);
  const mascotRef = useRef(null);
  const titleRef = useRef(null);
  const winnerRef = useRef(null);
  const scoresRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const fireConfetti = () => {
      confetti({
        particleCount: 90,
        spread: 90,
        startVelocity: 35,
        origin: { x: 0.5, y: 0.3 },
        colors: ["#FFD34A", "#F68A08", "#FFFFFF", "#7EB2CC", "#243F68"],
      });
    };

    const timeline = gsap.timeline();

    timeline
      .fromTo(
        mascotRef.current,
        { y: 100, opacity: 0, scale: 0.7, rotation: -8 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.9,
          ease: "back.out(1.7)",
        },
      )
      .call(fireConfetti)
      .fromTo(
        titleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5 },
        "-=0.3",
      )
      .fromTo(
        winnerRef.current,
        { scale: 0.7, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: "back.out(1.8)",
        },
      )
      .fromTo(
        scoresRef.current?.children || [],
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.5,
        },
      )
      .fromTo(
        buttonRef.current,
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5 },
      );

    return () => timeline.kill();
  }, []);

  return (
    <main
      ref={pageRef}
      className="relative flex min-h-screen flex-col items-center overflow-hiddenbg-linear-to-b from-[#75ACCD] via-[#A5CFE3] to-[#EAF1E9] px-5 py-8 bg-[url(/images/bglight.PNG)] bg-no-repeat bg-cover bg-center"
    >
      {/* Decorative elements */}
      <div className="pointer-events-none absolute -left-17.5 top-40 h-48 w-48 rounded-full bg-white/15 blur-2xl" />
      <div className="pointer-events-none absolute -right-17.5] top-96 h-52 w-52 rounded-full bg-[#FFD34A]/20 blur-3xl" />

      {/* Mascot */}
      <div
        ref={mascotRef}
        className="relative z-10 -mb-5 flex h-67.5 w-full max-w-82.5 items-center justify-center"
      >
        <Image
          src="/images/IMG_1055.PNG"
          alt="Rozegar mascot"
          width={480}
          height={480}
          priority
          className="h-full w-full object-contain drop-shadow-[0_15px_15px_rgba(25,54,85,0.25)]"
        />
      </div>

      {/* Game Over title */}
      <div
        ref={titleRef}
        className="relative z-20 -mt-1 w-full max-w-sm -rotate-2 rounded-[25px] border-4 border-[#FFD34A] bg-[#243F68] px-5 py-4 text-center shadow-[0_8px_0_#183252]"
      >
        <h1 className="text-4xl font-black tracking-wide text-white drop-shadow-md">
          Game Over!
        </h1>
      </div>

      {/* Winner */}
      <div
        ref={winnerRef}
        className="relative z-10 mt-9 w-full max-w-sm rounded-[25px] border-[3px] border-[#F5D99B] bg-[#FFF8E9] px-4 py-5 text-center shadow-[0_7px_0_rgba(140,105,55,0.2)]"
      >
        <div className="absolute -top-7 left-1/2 -translate-x-1/2 text-5xl drop-shadow-md">
          {winner === 0 ? "🤝" : "👑"}
        </div>

        <h2 className="mt-3 text-2xl font-black text-[#243F68]">
          {winner === 0 ? "It's a Tie!" : `Team ${winner} Wins!`}
        </h2>
      </div>

      {/* Team scores */}
      <div
        ref={scoresRef}
        className="mt-9 grid w-full max-w-sm grid-cols-2 gap-4"
      >
        <div className="rounded-[27px] border-[3px] border-[#A7C9F5] bg-linear-to-b from-white to-[#DCEBFF] p-5 text-center shadow-[0_7px_0_rgba(36,63,104,0.12)]">
          <div className="mb-2 text-2xl">🐾</div>
          <h3 className="text-lg font-extrabold text-[#24558B]">Team 1</h3>
          <p className="mt-2 text-5xl font-black text-[#243F68]">
            {teamScores[1]}
          </p>
        </div>

        <div className="rounded-[27px] border-[3px] border-[#F3D29B] bg-linear-to-b from-white to-[#FFF0D6] p-5 text-center shadow-[0_7px_0_rgba(36,63,104,0.12)]">
          <div className="mb-2 text-2xl">🐾</div>
          <h3 className="text-lg font-extrabold text-[#9A6724]">Team 2</h3>
          <p className="mt-2 text-5xl font-black text-[#243F68]">
            {teamScores[2]}
          </p>
        </div>
      </div>

      {/* Play Again */}
      <button
        ref={buttonRef}
        onClick={onRestart}
        className="mt-10 w-full max-w-sm rounded-[22px] border-b-[5px] border-[#C66A08] bg-linear-to-b from-[#FFD34A] to-[#F68A08] px-6 py-4 text-xl font-black text-white shadow-lg transition-all duration-200 hover:brightness-105 active:translate-y-1 active:border-b-0"
      >
        <span className="mr-2 text-3xl">↻</span>
        Play Again
      </button>

      <div className="mt-7 text-sm font-bold tracking-widest text-[#365D7A]/70">
        ROOZEGAR • PARTY GAMES
      </div>
    </main>
  );
}
