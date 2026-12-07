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

  const handleSeen = () => {
    setIsRevealed(false);
    onSeen(player.id);
  };

  return (
    <div className="mafia-scene fixed inset-0 z-50 flex items-center justify-center bg-[#201b37]/85 px-5 backdrop-blur-sm">
      <div className="w-full max-w-sm">
        {/* Card */}
        <div
          className="mafia-card relative aspect-3/4 w-full cursor-pointer"
          style={{ perspective: "1200px" }}
        >
          <div
            className="relative h-full w-full transition-transform duration-700"
            style={{
              transformStyle: "preserve-3d",
              transform: isRevealed ? "rotateY(180deg)" : "rotateY(0deg)",
            }}
            onClick={handleReveal}
          >
            {/* Back Side */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center  rounded-4xl border-4 border-[#F5C56C] bg-[#FFF4DE] p-6 text-center shadow-[0_8px_0_#C78942] "
              style={{ backfaceVisibility: "hidden" }}
            >
              {/* <span className="mb-8 text-6xl text-[#FFE39A]">✦</span> */}
              <Image
                src={"/images/spycat.png"}
                alt="catmafia"
                width={250}
                height={250}
                className="absolute top-17 right-15"
              />

              {/* <h2 className="text-3xl font-black text-[#FFF8E8]">
                {player.name}
              </h2> */}

              <p className="w-[90%] py-5 flex justify-center items-center mt-70 text-sm rounded-full border-[3px] border-[#FFEAA8] bg-linear-to-br from-[#FFCA32] via-[#FFA719] to-[#F07808] px-4 font-black text-white shadow-[0_5px_0_#B95E0A]">
                برای دیدن نقش لمس کن
              </p>
            </div>

            {/* Front Side */}
            <div
              className="mafia-panel absolute inset-0 flex flex-col items-center justify-center rounded-[2.4rem] border-[5px] border-[#F5C56C] bg-[#FFF4DE] p-6 shadow-[0_8px_0_#C78942]"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
            >
              <h2 className="mb-4 text-3xl font-black text-[#243F68] font-persianFont">
                {player.role.name}
              </h2>

              <p className="text-center text-sm font-bold leading-7 text-[#526B83] font-persianFont">
                {player.role.description}
              </p>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  handleSeen();
                }}
                className="font-persianFont mt-8 min-h-12 w-full rounded-full border-[3px] border-[#FFEAA8] bg-linear-to-br from-[#FFCA32] via-[#FFA719] to-[#F07808] px-4 font-black text-white shadow-[0_5px_0_#B95E0A] active:translate-y-1"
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
