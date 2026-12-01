"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { IoPaw } from "react-icons/io5";
import { GiStarShuriken } from "react-icons/gi";

export default function GameTimer({ duration, onEnd }) {
  const [timeLeft, setTimeLeft] = useState(duration * 60);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused, timeLeft]);

  useEffect(() => {
    if (timeLeft === 0) {
      onEnd();
    }
  }, [timeLeft, onEnd]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const formatTime = (value) => String(value).padStart(2, "0");

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-start  bg-[url(/images/bglight.PNG)] bg-no-repeat bg-cover bg-center">
      <IoPaw className="fill-primary/20 text-2xl absolute top-35 left-20 rotate-325 z-30 paw" />
      <GiStarShuriken className="fill-primary/20 text-2xl absolute top-14 left-7  z-30 paw" />
      <IoPaw className="fill-primary/20 text-2xl absolute top-10 right-10 rotate-45 z-30 paw" />
      <GiStarShuriken className="fill-primary/20 text-2xl absolute top-35 right-20 rotate-45 z-30 paw" />
      <GiStarShuriken className="fill-primary/20 text-2xl absolute top-180 left-14 rotate-45 z-30 paw" />
      <Image
        src="/images/IMG_0800.PNG"
        alt="clock"
        width={300}
        height={100}
        className="absolute top-60"
      />

      <div className="text-6xl font-extrabold tabular-nums z-100 absolute text-white top-89">
        {formatTime(minutes)}:{formatTime(seconds)}
      </div>

      <p className="text-[#1a2447] absolute top-40 text-4xl">Find the Spy!</p>

      <button
        onClick={() => setIsPaused((prev) => !prev)}
        className="rounded-xl border-[#FFE17B] bg-linear-to-b from-[#FFD34A] via-[#FFB21B] to-[#F68A08] shadow-[0_4px_0_#BD690C,0_15px_15px_rgba(90,50,0,0.2)] px-10 py-4 font-bold text-white absolute top-130"
      >
        {isPaused ? "Resume" : "Pause"}
      </button>
    </div>
  );
}
