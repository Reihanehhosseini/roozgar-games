"use client";

import { useState , useRef , useEffect} from "react";

export default function PlayerRoles({ players , onGameOver }) {
  const [gamePlayers, setGamePlayers] = useState(players);
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const alivePlayers = gamePlayers.filter((player) => player.isAlive);

  const aliveMafia = alivePlayers.filter(
    (player) => player.role.team === "mafia",
  ).length;

  const aliveCitizens = alivePlayers.filter(
    (player) => player.role.team === "citizen",
  ).length;

  const winner = aliveMafia === 0 ? "citizen" : aliveMafia >= aliveCitizens ? "mafia" : null ;
  const gameOverReported = useRef(false);

  useEffect(() => {
    if (winner && !gameOverReported.current) {
      gameOverReported.current = true;

      onGameOver({
        players: gamePlayers,
        winner,
      });
    }
  }, [winner, gamePlayers, onGameOver]);

  return (
    <main className="mafia-scene relative min-h-screen bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] flex flex-col items-center justify-start overflow-hidden px-4 py-25">
      <div className="mafia-sparkles pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-2xl border-[5px] rounded-[2.4rem] border-[#f5c56c]  bg-[#FFF4DE] px-5 pb-6 pt-16 shadow-[0_10px_0_#a85836,0_22px_35px_rgba(22,22,44,0.35)]">
        <div className="mafia-title absolute -top-10 left-1/2 flex min-h-16 w-[calc(100%+1.25rem)] -translate-x-1/2 -rotate-1 items-center justify-center rounded-4xl border-4 border-[#FFE39A] bg-linear-to-br from-[#294F80] via-[#193B68] to-[#102B52] px-4 shadow-[0_7px_0_#713d3e]">
          <span className="text-xl font-black text-[#FFF8E8] [text-shadow:0_3px_0_#122D50]">
            Mafia Game Summary
          </span>
        </div>

        <p className="mb-5 text-center text-m font-black tracking-[0.2em] text-[#67819A]">
          مدیریت بازیکنان
        </p>

        <div className="grid grid-cols-2 gap-y-6 gap-x-3 sm:grid-cols-3">
          {gamePlayers.map((player) => (
            <button
              key={player.id}
              type="button"
              onClick={() => setSelectedPlayer(player)}
              className={`mafia-panel relative overflow-hidden rounded-2xl border-[3px] border-[#f5c56c] p-3 text-right shadow-[0_4px_0_#a85836,0_8px_14px_rgba(22,22,44,0.2)] transition-all hover:-translate-y-1 active:translate-y-1 ${
                player.isAlive ? "bg-[#FFF4DE]" : "bg-[#B8B8B8] opacity-60"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#294F80] text-xs font-black text-white">
                  {player.id}
                </span>

                <span className="min-w-0 flex-1 truncate text-sm font-black text-[#243F68]">
                  {player.name}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between">
                {!player.isAlive && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="animate-[stamp_0.4s_ease-out] rotate-[-18deg]  border-y-[5px] border-red-600 bg-red-600/10 px-3 py-1 font-black text-red-600">
                      حذف شد
                    </div>
                  </div>
                )}
                <span className="text-xs font-bold text-[#71869A]">
                  {player.isAlive ? " در بازی" : "حذف‌ شده"}
                </span>

                <span className="text-lg">{player.isAlive ? "✦" : "×"}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedPlayer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#102B52]/80 px-5 backdrop-blur-sm">
          <div className="mafia-panel mafia-cardrelative w-full max-w-sm rounded-4xl border-4 border-[#F5C56C] bg-[#FFF4DE] p-6 text-center shadow-[0_8px_0_#C78942]">
            <button
              type="button"
              onClick={() => setSelectedPlayer(null)}
              className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#FCE0D5] text-xl font-black text-[#C45132]"
              aria-label="Close"
            >
              ×
            </button>

            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#F5C56C] bg-[#FCE9C9] text-5xl">
              ✦
            </div>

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
                className={`w-full rounded-full p-3 font-black text-white shadow-[0_5px_0_#87351F] active:translate-y-1 ${
                  selectedPlayer.isAlive ? "bg-[#C45132]" : "bg-[#438B69]"
                }`}
              >
                {selectedPlayer.isAlive ? "حذف از بازی" : "بازگشت به بازی"}
              </button>

              <button
                type="button"
                onClick={() => setSelectedPlayer(null)}
                className="w-full rounded-full border-[3px] border-[#FFEAA8] bg-linear-to-br from-[#FFCA32] to-[#F07808] p-3 font-black text-white shadow-[0_5px_0_#B95E0A] active:translate-y-1"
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
              {winner === "mafia" ? "ðŸ˜ˆ" : "ðŸ†"}
            </div>

            <h2 className="mb-4 text-2xl font-black text-[#243F68]">
              {winner === "mafia"
                ? "Ù…Ø§ÙÛŒØ§ Ø¨Ø±Ù†Ø¯Ù‡ Ø´Ø¯!"
                : "Ø´Ù‡Ø±ÙˆÙ†Ø¯Ù‡Ø§ Ø¨Ø±Ù†Ø¯Ù‡ Ø´Ø¯Ù†Ø¯!"}
            </h2>

            <p className="mb-6 text-sm font-bold leading-7 text-[#526B83]">
              Ø¨Ø§Ø²ÛŒ Ø¨Ù‡ Ù¾Ø§ÛŒØ§Ù† Ø±Ø³ÛŒØ¯.
            </p>

            <div className="rounded-2xl bg-[#FCE9C9] p-4 text-sm font-black text-[#294F80]">
              <p>Ù…Ø§ÙÛŒØ§ÛŒ Ø²Ù†Ø¯Ù‡: {aliveMafia}</p>
              <p className="mt-2">Ø´Ù‡Ø±ÙˆÙ†Ø¯ Ø²Ù†Ø¯Ù‡: {aliveCitizens}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
