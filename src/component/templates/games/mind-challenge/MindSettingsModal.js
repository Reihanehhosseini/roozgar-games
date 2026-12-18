"use client";

import { useState } from "react";

export default function MindSettingsModal({ onStart }) {
  const [players, setPlayers] = useState([]);
  const [playerName, setPlayerName] = useState("");
  const [totalRounds, setTotalRounds] = useState("5");

  const handleAddPlayer = () => {
    const name = playerName.trim();

    if (!name) return;

    const alreadyExists = players.some(
      (player) => player.toLowerCase() === name.toLowerCase(),
    );

    if (alreadyExists) return;

    setPlayers((prev) => [...prev, name]);
    setPlayerName("");
  };

  const handleRemovePlayer = (index) => {
    setPlayers((prev) => prev.filter((_, i) => i !== index));
  };

  const handleStart = () => {
    const rounds = Number(totalRounds);

    if (players.length < 3) return;
    if (!Number.isInteger(rounds) || rounds < 1 || rounds > 90) return;

    onStart({
      players,
      totalRounds: rounds,
    });
  };

  return (
    <div className="relative min-h-screen inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[url(/images/bglight.PNG)] bg-no-repeat bg-cover bg-center p-4">
      <div className="relative my-auto mt-10 w-full max-w-sm overflow-hidden rounded-4xl border-[5px] border-border-orange bg-[#FFFDF5] px-5 pb-6 pt-5 shadow-[0_10px_0_#B87355,0_20px_40px_rgba(0,0,0,0.2)]">
        <span className="absolute left-4 top-5 text-2xl text-border-orange">
          ✦
        </span>
        <span className="absolute right-5 top-20 text-xl text-border-orange">
          ✦
        </span>

        {/* Title */}
        <div className="mb-6 mt-3 text-center">
          <h2 className="text-2xl font-black uppercase tracking-wide text-[#243F68]">
            Mind Challenge
          </h2>

          <p className="mt-1 text-sm font-bold text-bg-orange">GAME SETTINGS</p>

          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-border-orange" />
        </div>

        <div className="relative z-10 space-y-4">
          {/* Add Players */}
          <div className="rounded-2xl border-2 border-[#DCEAF0] bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <label className="font-extrabold text-[#243F68]">
                Player Names
              </label>

              <span className="text-xl">🐾</span>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAddPlayer();
                }}
                placeholder="Enter player name"
                className="min-w-0 flex-1 rounded-xl border-2 border-[#D9E7ED] bg-[#FFFDF5] p-3 text-center font-bold text-[#243F68] outline-none placeholder:text-gray-300 focus:border-border-orange"
              />

              <button
                type="button"
                onClick={handleAddPlayer}
                disabled={!playerName.trim()}
                className="button-color shrink-0 rounded-xl px-4 font-black text-white disabled:opacity-40"
              >
                +
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm font-bold text-[#71869C]">
                Added Players
              </span>

              <span className="rounded-full bg-[#FFF3D2] px-3 py-1 text-sm font-black text-[#B87355]">
                {players.length} Players
              </span>
            </div>

            {players.length > 0 ? (
              <div className="mt-3 max-h-52 space-y-2 overflow-y-auto">
                {players.map((name, index) => (
                  <div
                    key={`${name}-${index}`}
                    className="flex items-center justify-between rounded-xl bg-[#FFFDF5] px-3 py-2"
                  >
                    <span className="font-bold text-[#243F68]">
                      {index + 1}. {name}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleRemovePlayer(index)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-red-400 transition hover:bg-red-50"
                      aria-label={`Remove ${name}`}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-center text-xs text-gray-400">
                No players added yet
              </p>
            )}

            <p className="mt-3 text-xs text-gray-400">
              Minimum 3 players required
            </p>
          </div>

          {/* Number of Rounds */}
          <div className="rounded-2xl border-2 border-[#DCEAF0] bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <label className="font-extrabold text-[#243F68]">
                Number of Rounds
              </label>

              <span className="text-xl">🔄</span>
            </div>

            <input
              type="number"
              min="1"
              max="90"
              step="1"
              value={totalRounds}
              onChange={(e) => setTotalRounds(e.target.value)}
              className="w-full rounded-xl border-2 border-[#D9E7ED] bg-[#FFFDF5] p-3 text-center text-lg font-bold text-[#243F68] outline-none focus:border-border-orange"
            />

            <p className="mt-2 text-xs text-gray-400">
              Choose between 1 and 90 rounds
            </p>
          </div>
        </div>

        {/* Start Button */}
        <button
          type="button"
          onClick={handleStart}
          disabled={players.length < 3}
          className="button-color relative z-10 mt-6 w-full rounded-2xl border-2 border-[#E8B9B9] p-4 text-lg font-black text-white transition-all hover:brightness-105 active:translate-y-1 active:shadow-[0_2px_0_#B87355] disabled:cursor-not-allowed disabled:opacity-40"
        >
          START GAME
          <span className="ml-2">✦</span>
        </button>

        <p className="mt-4 text-center text-xs font-semibold text-primary2">
          Bid, Think, Name, Win!
        </p>
      </div>
    </div>
  );
}
