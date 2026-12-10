"use client";

import Image from "next/image";
import { useState } from "react";

export default function PlayerCard({ player, onSeen }) {
  const [isRevealed, setIsRevealed] = useState(false);

  const handleReveal = () => {
    if (!player.hasSeenRole) {
      setIsRevealed(true);
    }
  };

  const handleSeen = (event) => {
    event.stopPropagation();
    setIsRevealed(false);
    onSeen(player.id);
  };

  return (
    <div className="mafia-scene fixed inset-0 z-50 flex items-center justify-center bg-[#201b37]/85 px-5 backdrop-blur-sm">
      <div className="w-full max-w-sm">
        <div
          className="mafia-card relative aspect-3/4 w-full cursor-pointer"
          style={{ perspective: "1200px" }}
        >
          <div
            className="relative h-full w-full transition-transform duration-700 ease-in-out"
            style={{
              transformStyle: "preserve-3d",
              transform: isRevealed ? "rotateY(180deg)" : "rotateY(0deg)",
              WebkitTransformStyle: "preserve-3d",
            }}
            onClick={handleReveal}
          >
            {/* Card front: tap to reveal */}
            <div
              className="absolute bg-cover bg-center inset-0 flex flex-col items-center justify-center overflow-hidden rounded-[2.4rem] border-4 border-[#F5C56C] bg-linear-to-br from-[#FFF8E9] via-[#FFF0D5] to-[#F3D9AF] p-6 text-center shadow-[0_8px_0_#C78942]"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                backgroundImage: `url(${player.cardImage})`,
              }}
            >
              <div className="pointer-events-none absolute inset-3 rounded-[1.8rem] border border-[#C78942]/25" />
              <div className="w-full flex items-center justify-between">
                <div className=" rounded-full bg-[#243F68] px-3 py-1 text-[10px] font-black tracking-[0.2em] text-[#FFE39A]">
                  SECRET ROLE
                </div>
                <h2
                  className="font-persianFont rounded-full bg-[#243F68] px-3 py-1 text-[15px] font-black tracking-[0.2em] text-[#FFE39A]"
                  dir="rtl"
                >
                  {player.name}
                </h2>
              </div>
              <div className="relative flex flex-1 items-center justify-center">
                <div className="absolute h-44 w-44 rounded-full bg-[#F5C56C]/30 blur-2xl" />
              </div>
              <div className="relative mb-2 flex w-full flex-col items-center">
                <p
                  className="mt-4 flex min-h-12 w-full items-center justify-center rounded-full border-[3px] border-[#FFEAA8] bg-linear-to-br from-[#FFCA32] via-[#FFA719] to-[#F07808] px-4 font-persianFont text-sm font-black text-white shadow-[0_5px_0_#B95E0A]"
                  dir="rtl"
                >
                  برای دیدن نقش لمس کن
                </p>
              </div>
            </div>

            {/* Card back: revealed role */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-[2.4rem] border-[5px] border-[#F5C56C] bg-linear-to-br from-[#FFF8E9] to-[#F8DFB5] p-6 text-center shadow-[0_8px_0_#C78942]"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
            >
              <div className="absolute inset-3 rounded-[1.8rem] border border-[#C78942]/25" />
              <div className="relative mb-3 flex h-28 w-28 items-center justify-center rounded-full bg-[#243F68]/10">
                <Image
                  src={
                    player.role.team === "mafia"
                      ? "/images/spycat.png"
                      : "/images/head-cat-anim.png"
                  }
                  alt=""
                  width={120}
                  height={120}
                  className="h-24 w-24 object-contain drop-shadow-md"
                />
              </div>
              <p
                className="relative font-persianFont text-xs font-black tracking-widest text-[#9A6724]"
                dir="rtl"
              >
                نقش تو
              </p>
              <h2
                className="relative mb-3 mt-2 font-persianFont text-3xl font-black text-[#243F68]"
                dir="rtl"
              >
                {player.role.name}
              </h2>
              <p
                className="relative font-persianFont text-sm font-bold leading-7 text-[#526B83]"
                dir="rtl"
              >
                {player.role.description}
              </p>
              <button
                type="button"
                onClick={handleSeen}
                className="relative mt-auto min-h-12 w-full rounded-full border-[3px] border-[#FFEAA8] bg-linear-to-br from-[#FFCA32] via-[#FFA719] to-[#F07808] px-4 font-persianFont font-black text-white shadow-[0_5px_0_#B95E0A] transition-transform hover:brightness-105 active:translate-y-1"
              >
                دیدم، نفر بعدی
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
