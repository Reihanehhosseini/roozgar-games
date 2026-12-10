"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";

export default function PlayerRoles({ players, onGameOver }) {
  const [gamePlayers, setGamePlayers] = useState(players);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const alivePlayers = gamePlayers.filter((player) => player.isAlive);

  const aliveMafia = alivePlayers.filter(
    (player) => player.role.team === "mafia",
  ).length;

  const aliveCitizens = alivePlayers.filter(
    (player) => player.role.team === "citizen",
  ).length;

  const winner =
    aliveMafia === 0 ? "citizen" : aliveMafia >= aliveCitizens ? "mafia" : null;
  const gameOverReported = useRef(false);

  useEffect(() => {
    if (!winner || gameOverReported.current) return;

    const timeoutId = window.setTimeout(() => {
      gameOverReported.current = true;
      onGameOver({
        players: gamePlayers,
        winner,
      });
    }, 2500);

    return () => window.clearTimeout(timeoutId);
  }, [winner, gamePlayers, onGameOver]);

  return (
    <main className="mafia-scene relative min-h-screen bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] flex flex-col items-center justify-start overflow-hidden px-4 py-25">
      <div className="mafia-sparkles pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-3xl rounded-[2.4rem] border-[5px] border-[#f5c56c] bg-[#FFF4DE] px-5 pb-6 pt-16 shadow-[0_10px_0_#a85836,0_22px_35px_rgba(22,22,44,0.35)]">
        <div className="mafia-title absolute -top-10 left-1/2 flex min-h-16 w-[calc(100%+1.25rem)] -translate-x-1/2 -rotate-1 items-center justify-center rounded-4xl border-4 border-[#FFE39A] bg-linear-to-br from-[#294F80] via-[#193B68] to-[#102B52] px-4 shadow-[0_7px_0_#713d3e]">
          <span className="text-xl font-black text-[#FFF8E8] [text-shadow:0_3px_0_#122D50]">
            Mafia Game Summary
          </span>
        </div>

        <p
          className="mb-5 text-center font-persianFont text-sm font-black text-[#67819A]"
          dir="rtl"
        >
          برای مدیریت بازیکن روی کارت او بزن
        </p>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
          {gamePlayers.map((player) => (
            <button
              key={player.id}
              type="button"
              onClick={() => setSelectedPlayer(player)}
              style={{ backgroundImage: `url(${player.cardImage})` }}
              className={`group relative bg-cover bg-center flex aspect-[0.78] flex-col overflow-hidden rounded-[26px] border-[3px] p-3 text-right shadow-[0_7px_0_#a85836,0_14px_20px_rgba(22,22,44,0.22)] transition-all duration-300 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#FFD34A] active:translate-y-1 sm:p-4 ${
                player.isAlive
                  ? "border-[#F5C56C] bg-linear-to-br from-[#FFFDF6] via-[#FFF4DE] to-[#F2D9B3] hover:-translate-y-2 hover:rotate-1 hover:shadow-[0_10px_0_#a85836,0_20px_28px_rgba(22,22,44,0.3)]"
                  : "border-[#AAB6C2] bg-linear-to-br from-[#DCE3E9] to-[#AEBAC6] opacity-75 grayscale-[0.35]"
              }`}
            >
              <span className="pointer-events-none absolute inset-2 rounded-[20px] border border-[#C78942]/20" />
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#FFE39A] bg-[#294F80] text-xs font-black text-white shadow-sm">
                  {player.id}
                </span>

                <span
                  className="px-5 py-1 truncate font-persianFont text-sm font-black rounded-full border-2 border-[#FFE39A] bg-[#294F80] text-white shadow-sm"
                  dir="rtl"
                >
                  {player.name}
                </span>
              </div>
              <div className="relative flex flex-1 items-center justify-center">
                <div className="absolute h-24 w-24 rounded-full bg-[#F5C56C]/25 blur-2xl transition-transform duration-500 group-hover:scale-150" />
              </div>

              <div className="absolute bottom-5 z-10 mt-2 flex items-center justify-center">
                {!player.isAlive && (
                  <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center -top-38 left-10">
                    <div className="animate-[stamp_0.4s_ease-out] rotate-[-18deg] border-y-[5px] border-red-600 bg-red-600/10 px-3 py-1 font-persianFont font-black text-red-600">
                      حذف شد
                    </div>
                  </div>
                )}
                <span
                  className={`rounded-full border px-3 py-1 font-persianFont text-[11px] font-black ${player.isAlive ? "border-[#438B69]/20 bg-[#438B69]/10 text-[#438B69]" : "border-[#7E8995]/20 bg-black/5 text-[#65717D]"}`}
                  dir="rtl"
                >
                  {player.isAlive ? "در بازی" : "حذف شده"}
                </span>

              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedPlayer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#102B52]/80 px-5 backdrop-blur-sm">
          <div className="mafia-panel font-persianFont mafia-cardrelative w-full max-w-sm rounded-4xl border-4 border-[#F5C56C] bg-[#FFF4DE] p-6 text-center shadow-[0_8px_0_#C78942]">
            <button
              type="button"
              onClick={() => setSelectedPlayer(null)}
              className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#F5C56C] bg-[#FCE0D5] text-xl font-black text-[#C45132] shadow-sm transition-transform hover:rotate-90"
              aria-label="Close"
            >
              ×
            </button>

            <p className="mb-2 text-sm font-bold text-[#71869A]">
              {selectedPlayer.name}
            </p>

            <h2 className="mb-4 text-2xl font-black text-[#243F68]">
              {selectedPlayer.role.name}
            </h2>

            <p className="text-sm font-bold leading-7 text-[#526B83]">
              {selectedPlayer.role.description}
            </p>

            <div className="mt-7 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setGamePlayers((prev) =>
                    prev.map((player) =>
                      player.id === selectedPlayer.id
                        ? { ...player, isAlive: !player.isAlive }
                        : player,
                    ),
                  );

                  setSelectedPlayer(null);
                }}
                className={`w-full rounded-[18px] border-2 border-white/40 p-3 font-persianFont font-black text-white shadow-[0_5px_0_#87351F] transition-all hover:brightness-110 active:translate-y-1 ${
                  selectedPlayer.isAlive ? "bg-[#C45132]" : "bg-[#438B69]"
                }`}
              >
                {selectedPlayer.isAlive ? "حذف از بازی" : "بازگشت به بازی"}
              </button>

              <button
                type="button"
                onClick={() => setSelectedPlayer(null)}
                className="w-full rounded-[18px] border-[3px] border-[#FFEAA8] bg-linear-to-br from-[#FFCA32] to-[#F07808] p-3 font-persianFont font-black text-white shadow-[0_5px_0_#B95E0A] transition-all hover:brightness-110 active:translate-y-1"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}
      {winner && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-[#102B52]/85 px-5 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-4xl border-4 border-[#F5C56C] bg-[#FFF4DE] p-7 text-center shadow-[0_8px_0_#a85836]">
            <div className="mb-4 text-6xl">
              {winner === "mafia" ? "😈" : "🏆"}
            </div>

            <h2 className="mb-4 text-2xl font-black text-[#243F68]">
              {winner === "mafia" ? "The Mafia Wins!" : "The Citizens Win!"}
            </h2>

            <p className="mb-6 text-sm font-bold leading-7 text-[#526B83]">
              The game has ended.
            </p>

            <div className="rounded-2xl bg-[#FCE9C9] p-4 text-sm font-black text-[#294F80]">
              <p>Living Mafia: {aliveMafia}</p>
              <p className="mt-2">Living Citizens: {aliveCitizens}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
