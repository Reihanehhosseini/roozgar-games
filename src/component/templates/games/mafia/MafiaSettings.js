"use client";

import { useState } from "react";

export default function MafiaSettings({ players, setPlayers, onStart }) {
  const [playerName, setPlayerName] = useState("");

  const handleAddPlayer = () => {
    const name = playerName.trim();

    if (!name) return;

    const isDuplicate = players.some(
      (player) => player.toLowerCase() === name.toLowerCase(),
    );

    if (isDuplicate) {
      alert("نام بازیکن تکراری است");
      return;
    }

    setPlayers((prev) => [...prev, name]);
    setPlayerName("");
  };

  const handleRemovePlayer = (index) => {
    setPlayers((prev) =>
      prev.filter((_, playerIndex) => playerIndex !== index),
    );
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleAddPlayer();
    }
  };

  return (
    <main className="mafia-scene relative flex min-h-screen items-start justify-center overflow-hidden px-4 py-14 bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center">
      <div className="mafia-sparkles pointer-events-none absolute inset-0" />

      <div className="relative z-10 w-full max-w-md sm:pt-28">
        <section className="mafia-panel relative rounded-[2.4rem] border-[5px] border-[#F5C56C] bg-[#FFF4DE] px-5 pb-6 pt-20 shadow-[0_10px_0_#a85836,0_22px_35px_rgba(22,22,44,0.35)] sm:px-7 sm:pt-24">
          {/* Title */}
          <div className="mafia-title absolute -top-1 left-1/2 flex min-h-18 w-[calc(100%+1.25rem)] -translate-x-1/2 -rotate-1 items-center justify-center rounded-4xl border-4 border-[#FFE39A] bg-linear-to-br from-[#294F80] via-[#193B68] to-[#102B52] px-4 shadow-[0_7px_0_#713d3e,0_12px_18px_rgba(24,22,52,0.25)] sm:min-h-20">
            <span className="text-2xl font-black tracking-wide text-[#FFF8E8] [text-shadow:0_3px_0_#122D50] sm:text-3xl">
              Mafia Settings
            </span>
          </div>

          <p className="mb-5 text-center text-xs font-black tracking-[0.22em] text-[#67819A]">
            ROOZEGAR MAFIA
          </p>

          <div className="relative z-10 space-y-4">
            {/* Add Player */}
            <div className="mafia-inset rounded-3xl border-2  border-[#eccb89] p-4 shadow-[inset_0_2px_5px_rgba(255,255,255,0.9),0_4px_0_#d4ad70]">
              <div className="mb-3 flex items-center justify-between">
                <label className="font-extrabold text-[#243F68]">
                  Player Name
                </label>

                <span className="text-2xl" aria-hidden="true">
                  👥
                </span>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={playerName}
                  onChange={(event) => setPlayerName(event.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Enter player name..."
                  className="min-w-0 flex-1 font-persianFont rounded-2xl border-2 border-[#e8c99d] bg-white/80 px-3 py-3 text-sm font-bold text-[#342a46] outline-none placeholder:text-[#a69a85] focus:border-[#f68a08]"
                />

                <button
                  type="button"
                  onClick={handleAddPlayer}
                  className="mafia-button min-w-12 rounded-2xl border-2 bg-[#f68a08] border-[#ffe39a] text-2xl font-black text-white shadow-[0_4px_0_#a84632] transition-all hover:brightness-110 active:translate-y-1"
                  aria-label="Add player"
                >
                  +
                </button>
              </div>
            </div>

            {/* Player List */}
            <div className="mafia-inset rounded-3xl border-2 border-[#eccb89] p-4 shadow-[inset_0_2px_5px_rgba(255,255,255,0.9),0_4px_0_#d4ad70]">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-extrabold text-[#243F68]">
                  Players List
                </span>

                <span className="rounded-xl bg-[#294F80] px-3 py-1 text-sm font-black text-white">
                  {players.length}
                </span>
              </div>

              {players.length === 0 ? (
                <p className="py-5 text-center text-sm font-bold text-[#A69A85]">
                  No players added yet!
                </p>
              ) : (
                <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
                  {players.map((player, index) => (
                    <div
                      key={`${player}-${index}`}
                      className="mafia-player-row flex items-center justify-between rounded-2xl border border-[#e8c99d] px-3 py-2 shadow-[0_2px_0_#e4c393]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#294F80] text-xs font-black text-white">
                          {index + 1}
                        </span>

                        <span className="font-bold text-[#26486B] font-persianFont">
                          {player}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemovePlayer(index)}
                        className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FCE0D5] font-black text-[#C45132] transition hover:bg-[#F7C5B3] active:scale-95"
                        aria-label={`Remove ${player}`}
                      >
                      -
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <p className="mt-3 text-center text-xs font-bold text-[#71869A]">
                Minimum 6 players required
              </p>
            </div>
          </div>

          {/* Start Game */}
          <button
            type="button"
            onClick={onStart}
            disabled={players.length < 6}
            className="mafia-button relative bg-[#f68a08] z-10 mt-6 flex min-h-14 w-full items-center justify-center gap-3 rounded-full border-[3px] border-[#ffeaa8] p-4 text-lg font-black text-white shadow-[0_6px_0_#a84632,0_12px_18px_rgba(90,50,0,0.2),inset_0_2px_3px_rgba(255,255,255,0.6)] transition-all hover:brightness-105 active:translate-y-1 disabled:cursor-not-allowed disabled:grayscale disabled:opacity-50"
          >
         
            START GAME
          </button>

          <p className="mt-4 text-center text-xs font-bold text-[#71869A]">
            Let the game begin!
          </p>
        </section>
      </div>
    </main>
  );
}
