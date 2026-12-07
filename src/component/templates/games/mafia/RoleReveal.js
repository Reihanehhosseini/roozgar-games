"use client";

import { useState } from "react";
import PlayerCard from "./PlayerCard";

export default function RoleReveal({ players, onComplete }) {
  const [gamePlayers, setGamePlayers] = useState(() =>
    players.map((player) => ({
      ...player,
      hasSeenRole: false,
    })),
  );

  const [activePlayer, setActivePlayer] = useState(null);

  const allSeen = gamePlayers.every((player) => player.hasSeenRole);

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

      <div className="relative z-10 w-full max-w-2xl">
        <h1 className="mb-2 text-center text-3xl font-black text-[#FFF8E8] [text-shadow:0_3px_0_#294F80]">
          Mafia Roles
        </h1>

        <p className="mb-3 text-center text-sm font-bold text-[#26486B] font-persianFont mt-5">
          هر بازیکن کارت خودش را باز کند
        </p>

        <p className="mb-7 text-center text-sm font-black text-[#FFF8E8] font-persianFont mt-5">
          {gamePlayers.filter((player) => player.hasSeenRole).length}
          {" / "}
          {gamePlayers.length} نقش مشاهده شده
        </p>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {gamePlayers.map((player) => (
            <button
              key={player.id}
              type="button"
              disabled={player.hasSeenRole}
              onClick={() => setActivePlayer(player)}
              className={`mafia-card flex aspect-3/4 flex-col items-center justify-center rounded-3xl border-4 border-[#ffe39a] p-4 shadow-[0_6px_0_#713d3e,0_12px_18px_rgba(24,22,52,0.25)] transition-all ${
                player.hasSeenRole
                  ? "cursor-not-allowed bg-[#53677C] opacity-50"
                  : "bg-linear-to-br from-[#59416f] via-[#293956] to-[#182b48] hover:-translate-y-1 active:translate-y-1"
              }`}
            >
              <span className="text-center text-lg font-black text-[#FFF8E8]">
                {player.name}
              </span>

              <span className="mt-4 text-xs font-bold text-[#FFE39A]">
                {player.hasSeenRole ? "SEEN" : "TAP TO REVEAL"}
              </span>
            </button>
          ))}
        </div>

        {allSeen && (
          <button
            type="button"
            onClick={() => onComplete(gamePlayers)}
            className="mafia-button mt-8 flex min-h-14 w-full items-center justify-center gap-3 rounded-full border-[3px] border-[#ffeaa8] p-4 text-lg font-black bg-[#f68a08] text-white shadow-[0_6px_0_#a84632] transition-all hover:brightness-105 active:translate-y-1"
          >
            ▶ START GAME
          </button>
        )}
      </div>

      {activePlayer && <PlayerCard player={activePlayer} onSeen={handleSeen} />}
    </main>
  );
}
