"use client";

import Image from "next/image";
import { useState } from "react";

const cardImages = [
  "/images/IMG_1463.JPG",
  "/images/IMG_1464.JPG",
  "/images/IMG_1465.JPG",
  "/images/IMG_1466.JPG",
  "/images/IMG_1467.JPG",
  "/images/IMG_1468.JPG",
  "/images/IMG_1469.JPG",
  "/images/IMG_1462.JPG",
];

// Shuffle images randomly
const shuffleImages = () => {
  const images = [...cardImages];

  for (let i = images.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    [images[i], images[randomIndex]] = [images[randomIndex], images[i]];
  }

  return images;
};

// Assign images to players
const getCardImages = (playerCount) => {
  const shuffledImages = shuffleImages();

  return Array.from(
    { length: playerCount },
    (_, index) => shuffledImages[index % shuffledImages.length],
  );
};

export default function WinkRoleReveal({
  players,
  onComplete,
  currentRound,
  totalRounds,
}) {
  const [gamePlayers, setGamePlayers] = useState(() => {
    const images = getCardImages(players.length);

    return players.map((player, index) => ({
      ...player,
      hasSeenRole: false,
      cardImage: images[index],
    }));
  });

  const [activePlayer, setActivePlayer] = useState(null);
  const [isRevealed, setIsRevealed] = useState(false);

  const allSeen = gamePlayers.every((player) => player.hasSeenRole);

  const seenCount = gamePlayers.filter((player) => player.hasSeenRole).length;

  const handleOpenCard = (player) => {
    setActivePlayer(player);
    setIsRevealed(false);
  };

  const handleReveal = () => {
    setIsRevealed(true);
  };

  const handleSeen = () => {
    if (!activePlayer) return;

    setGamePlayers((prev) =>
      prev.map((player) =>
        player.id === activePlayer.id
          ? { ...player, hasSeenRole: true }
          : player,
      ),
    );

    setActivePlayer(null);
    setIsRevealed(false);
  };

  const getRoleIcon = (roleId) => {
    switch (roleId) {
      case "killer":
        return (
          <Image
            src={"/images/killer.jpg"}
            alt="polie"
            width={200}
            height={200}
            className="rounded-full border-2 border-white"
          />
        );
      case "police":
        return (
          <Image
            src={"/images/police.jpg"}
            alt="polie"
            width={200}
            height={200}
            className="rounded-full border-2 border-white"
          />
        );
      default:
        return (
          <Image
            src={"/images/1.jpg"}
            alt="polie"
            width={200}
            height={200}
            className="rounded-full border-2 border-white"
          />
        );
    }
  };

  return (
    <main className=" relative flex min-h-screen items-start justify-center overflow-hidden bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-4 py-10">
      <div className="mafia-sparkles pointer-events-none absolute inset-0" />

      <div className="pointer-events-none absolute -left-16 top-32 h-48 w-48 rounded-full bg-[#F07850]/20 blur-3xl" />

      <div className="pointer-events-none absolute -right-16 bottom-16 h-56 w-56 rounded-full bg-[#FFD34A]/20 blur-3xl" />

      <div className="relative z-10 w-full max-w-4xl">
        {/* Header */}
        <header className="mx-auto mb-7 max-w-xl text-center">
          <h1 className="text-3xl font-black tracking-wide text-[#FFF8E8] [text-shadow:0_3px_0_#294F80] sm:text-4xl">
            SECRET ROLES
          </h1>
          <p
            className="mt-3 font-persianFont text-sm font-black text-[#FFE39A]"
            dir="rtl"
          >
            {currentRound}   دور از {totalRounds} دور
          </p>

          <p
            className="mt-3 font-persianFont text-sm font-bold text-[#FFF4DE]/90"
            dir="rtl"
          >
            هر بازیکن کارت خودش را مخفیانه باز کند
          </p>
        </header>

        {/* Player Cards */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {gamePlayers.map((player) => (
            <button
              key={player.id}
              type="button"
              disabled={player.hasSeenRole}
              onClick={() => handleOpenCard(player)}
              style={{
                backgroundImage: `url(${player.cardImage})`,
              }}
              className={`mafia-card group relative  flex aspect-[0.76] flex-col items-center justify-between overflow-hidden rounded-[26px] border-[3px] border-[#FFE39A] bg-cover bg-center p-4 shadow-[0_7px_0_#713d3e,0_14px_24px_rgba(24,22,52,0.28)] transition-all duration-300 ${
                player.hasSeenRole
                  ? "cursor-not-allowed bg-linear-to-br from-[#53677C] to-[#34475E] opacity-75"
                  : "hover:-translate-y-2 hover:rotate-1 hover:shadow-[0_10px_0_#713d3e,0_22px_30px_rgba(24,22,52,0.35)] active:translate-y-1"
              }`}
            >
              <span className="absolute inset-2 rounded-[20px] border border-white/15" />

              <span className="relative w-full truncate  flex items-center justify-end text-center font-persianFont text-lg font-black text-[#243F68]">
                <span className="bg-[#FFEAA8] rounded-2xl  px-5 flex items-center ">
                  {player.name}
                </span>
              </span>

              {player.hasSeenRole ? (
                <span className="border-white/10 bg-white/10 text-white/80 font-persianFont rounded-full px-3">
                  نقش دیده شد ✓
                </span>
              ) : (
                <span className="font-persianFont text-sm rounded-full border border-[#FFEAA8] bg-linear-to-br from-[#FFCA32] to-[#F07808] px-3 py-1 text-white shadow-[0_3px_0_#B95E0A]">
                  لمس کن و ببین
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Start Game */}
        {allSeen && (
          <button
            type="button"
            onClick={() => onComplete(gamePlayers)}
            className="mafia-button mx-auto mt-8 flex min-h-14 w-full max-w-md items-center justify-center gap-3 rounded-[22px] border-[3px] border-[#FFEAA8] bg-[#f68a08] p-4 font-persianFont text-lg font-black text-white shadow-[0_7px_0_#a84632,0_14px_24px_rgba(24,22,52,0.25)] transition-all hover:brightness-110 active:translate-y-1"
          >
            <span className="text-2xl">▶</span>
            شروع بازی
          </button>
        )}
      </div>

      {/* Private Role Modal */}
      {activePlayer && (
        <div className=" fixed inset-0 z-110 flex items-center justify-center bg-[#201b37]/85 px-5 backdrop-blur-sm">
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
                }}
                onClick={handleReveal}
              >
                {/* Card Front */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-[2.4rem] border-4 border-[#F5C56C] bg-cover bg-center p-6 text-center shadow-[0_8px_0_#C78942]"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    backgroundImage: `url(${activePlayer.cardImage})`,
                  }}
                >
                  <div className="pointer-events-none absolute inset-3 rounded-[1.8rem] border border-[#C78942]/25" />

                  <div className="flex w-full items-center justify-between">
                    <span className="rounded-full bg-[#243F68] px-3 py-1 text-[10px] font-black tracking-widest text-[#FFE39A]">
                      SECRET ROLE
                    </span>

                    <span
                      className="rounded-full bg-[#243F68] px-3 py-1 font-persianFont text-sm font-black text-[#FFE39A]"
                      dir="rtl"
                    >
                      {activePlayer.name}
                    </span>
                  </div>

                  <div className="flex flex-1 items-center justify-center">
                    <div className="h-44 w-44 rounded-full bg-[#F5C56C]/30 blur-2xl" />
                  </div>

                  <p
                    className="mb-2 flex min-h-12 w-full items-center justify-center rounded-full border-[3px] border-[#FFEAA8] bg-linear-to-br from-[#FFCA32] via-[#FFA719] to-[#F07808] px-4 font-persianFont text-sm font-black text-white shadow-[0_5px_0_#B95E0A]"
                    dir="rtl"
                  >
                    برای دیدن نقش لمس کن
                  </p>
                </div>

                {/* Card Back */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-[2.4rem] border-[5px] border-[#F5C56C] bg-linear-to-br from-[#FFF8E9] to-[#F8DFB5] p-6 text-center shadow-[0_8px_0_#C78942]"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <div className="absolute inset-3 rounded-[1.8rem] border border-[#C78942]/25" />

                  <div className="relative mb-3 flex h-28 w-28 items-center justify-center rounded-full bg-[#243F68]/10 text-6xl">
                    {getRoleIcon(activePlayer.role.id)}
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
                    {activePlayer.role.name}
                  </h2>

                  <p
                    className="relative font-persianFont text-sm font-bold leading-7 text-[#526B83]"
                    dir="rtl"
                  >
                    {activePlayer.role.description}
                  </p>

                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleSeen();
                    }}
                    className="relative mt-auto min-h-12 w-full rounded-full border-[3px] border-[#FFEAA8] bg-linear-to-br from-[#FFCA32] via-[#FFA719] to-[#F07808] px-4 font-persianFont font-black text-white shadow-[0_5px_0_#B95E0A] transition-transform hover:brightness-105 active:translate-y-1"
                  >
                    دیدم، نفر بعدی
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
