import { useState } from "react";
import PlayerCard from "./PlayerCard";

const cardImages = [
  "/images/IMG_1370.JPG",
  "/images/IMG_1369.JPG",
  "/images/IMG_1368.JPG",
  "/images/IMG_1363.JPG",
  "/images/IMG_1390.JPG",
  "/images/IMG_1391.JPG",
  "/images/IMG_1392.JPG",
  "/images/IMG_1393.JPG",
  "/images/IMG_1394.JPG",
  "/images/IMG_1395.JPG",
];

export default function RoleReveal({ players, onComplete }) {

  const [gamePlayers, setGamePlayers] = useState(() =>
    players.map((player) => ({
      ...player,
      hasSeenRole: false,
      cardImage: cardImages[Math.floor(Math.random() * cardImages.length)],
   
    })),
  );

  const [activePlayer, setActivePlayer] = useState(null);

  const allSeen = gamePlayers.every((player) => player.hasSeenRole);
  const seenCount = gamePlayers.filter((player) => player.hasSeenRole).length;

  const handleSeen = (playerId) => {
    setGamePlayers((prev) =>
      prev.map((player) =>
        player.id === playerId ? { ...player, hasSeenRole: true } : player,
      ),
    );

    setActivePlayer(null);
  };

  return (
    <main className="mafia-scene relative flex min-h-screen items-start justify-center overflow-hidden bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-4 py-10">
      <div className="mafia-sparkles pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-16 top-32 h-48 w-48 rounded-full bg-[#F07850]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-16 h-56 w-56 rounded-full bg-[#FFD34A]/20 blur-3xl" />

      <div className="relative z-10 w-full max-w-4xl">
        <header className="mx-auto mb-7 max-w-xl text-center">
          <h1 className="text-3xl font-black tracking-wide text-[#FFF8E8] [text-shadow:0_3px_0_#294F80] sm:text-4xl">
            SECRET ROLES
          </h1>
          <p
            className="mt-3 font-persianFont text-sm font-bold text-[#FFF4DE]/90"
            dir="rtl"
          >
            هر بازیکن کارت خودش را مخفیانه باز کند
          </p>
          <div className="mx-auto mt-5 flex max-w-xs items-center gap-3 rounded-full border border-white/25 bg-[#182B48]/40 px-4 py-2.5 shadow-inner backdrop-blur-sm">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-linear-to-r from-[#FFD34A] to-[#F07850] transition-[width] duration-500"
                style={{
                  width: `${gamePlayers.length ? (seenCount / gamePlayers.length) * 100 : 0}%`,
                }}
              />
            </div>
            <p
              className="shrink-0 font-persianFont text-xs font-black text-white"
              dir="rtl"
            >
              {seenCount} از {gamePlayers.length} نقش دیده شده
            </p>
          </div>
        </header>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {gamePlayers.map((player) => (
            <button
              key={player.id}
              type="button"
              disabled={player.hasSeenRole}
              onClick={() => setActivePlayer(player)}
              style={{
                backgroundImage: `url(${player.cardImage})`,
              }}
              className={`mafia-card bg-cover bg-center group relative flex aspect-[0.76] flex-col items-center justify-center overflow-hidden rounded-[26px] border-[3px] border-[#FFE39A] p-4 shadow-[0_7px_0_#713d3e,0_14px_24px_rgba(24,22,52,0.28)] transition-all duration-300 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#FFD34A] ${
                player.hasSeenRole
                  ? "cursor-not-allowed bg-linear-to-br from-[#53677C] to-[#34475E] opacity-75"
                  : "bg-linear-to-br from-[#75506F] via-[#354260] to-[#182B48] hover:-translate-y-2 hover:rotate-1 hover:shadow-[0_10px_0_#713d3e,0_22px_30px_rgba(24,22,52,0.35)] active:translate-y-1 active:rotate-0"
              }`}
            >
              <span className="absolute inset-2 rounded-[20px] border border-white/15" />
              <span className="absolute right-4 top-4 rounded-full border border-[#FFE39A]/50 bg-[#FFE39A] px-2.5 py-1 text-[10px] font-black tracking-[0.18em]">
                <span className=" relative mt-2 max-w-full truncate text-center font-persianFont text-lg font-black text-button [text-shadow:0_2px_4px_rgba(0,0,0,0.35)]">
                  {player.name}
                </span>
              </span>
              <span className="relative mt-3 flex h-28 w-full items-center justify-center sm:h-32">
                <span className="absolute h-20 w-20 rounded-full bg-[#FFD34A]/15 blur-xl transition-transform duration-500 group-hover:scale-150" />
              </span>

              <span
                className={`mt-3 rounded-full border px-3 py-1.5 font-persianFont text-[11px] font-black ${player.hasSeenRole ? "border-white/10 bg-white/10 text-white/70" : "border-[#FFEAA8] bg-linear-to-br from-[#FFCA32] to-[#F07808] text-white shadow-[0_3px_0_#B95E0A] group-hover:brightness-110"}`}
                dir="rtl"
              >
                {player.hasSeenRole ? "نقش دیده شد ✓" : "لمس کن و ببین"}
              </span>
            </button>
          ))}
        </div>

        {allSeen && (
          <button
            type="button"
            onClick={() => onComplete(gamePlayers)}
            className="mafia-button mx-auto mt-8 flex min-h-14 w-full max-w-md items-center justify-center gap-3 rounded-[22px] border-[3px] border-[#FFEAA8] p-4 font-persianFont text-lg font-black text-white shadow-[0_7px_0_#a84632,0_14px_24px_rgba(24,22,52,0.25)] transition-all hover:brightness-110 active:translate-y-1"
          >
            <span className="text-2xl" aria-hidden="true">
              ▶
            </span>
            شروع بازی
          </button>
        )}
      </div>

      {activePlayer && (
        <PlayerCard
          player={activePlayer}
          onSeen={handleSeen}
          
        />
      )}
    </main>
  );
}
