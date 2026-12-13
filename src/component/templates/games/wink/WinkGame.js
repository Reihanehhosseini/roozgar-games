"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

import WinkSettings from "./WinkSettings";
import WinkRoleReveal from "./WinkRoleReveal";
import WinkPlayerList from "./WinkPlayerList";
import WinkScoreBoard from "./WinkScoreBoard";

import { assignWinkRoles } from "@/utils/wink/assignWinkRoles";

export default function WinkGame() {
  const [gameSettings, setGameSettings] = useState(null);
  const [stage, setStage] = useState("settings");

  // Scores from completed rounds (locked)
  const [totalScores, setTotalScores] = useState({});

  // Scores for the current round (editable)
  const [currentRoundScores, setCurrentRoundScores] = useState({});

  const [currentRound, setCurrentRound] = useState(1);
  const [dealerIndex, setDealerIndex] = useState(0);
  const [roundEndInfo, setRoundEndInfo] = useState(null);

  useEffect(() => {
    if (stage !== "roundEnd") return;

    const timer = setTimeout(() => {
      setStage("scores");
    }, 3000);

    return () => clearTimeout(timer);
  }, [stage]);

  // Start game
  const handleStart = (settings) => {
    const players = settings.players.map((name, index) => ({
      id: index + 1,
      name,
    }));

    const assignedPlayers = assignWinkRoles(players);

    const initialScores = Object.fromEntries(
      players.map((player) => [player.id, 0]),
    );

    setGameSettings({
      ...settings,
      players: assignedPlayers,
    });

    setTotalScores(initialScores);
    setCurrentRoundScores(initialScores);

    setCurrentRound(1);
    setDealerIndex(0);
    setRoundEndInfo(null);
    setStage("reveal");
  };

  // Complete role reveal
  const handleRevealComplete = (revealedPlayers) => {
    const activePlayers = revealedPlayers.map((player) => ({
      ...player,
      status: "active",
    }));

    setGameSettings((prev) => ({
      ...prev,
      players: activePlayers,
    }));

    setStage("game");
  };

  // Burn a player
  const handleBurnPlayer = (selectedPlayer) => {
    if (selectedPlayer.role.id === "police") {
      const killer = gameSettings.players.find(
        (player) => player.role.id === "killer",
      );

      // Only the killer loses one point in this round.
      setCurrentRoundScores((prev) => ({
        ...prev,
        [killer.id]: (prev[killer.id] ?? 0) - 1,
      }));

      setRoundEndInfo({
        title: "قاتل باخت!",
        message: "قاتل به پلیس چشمک زد.",
        description: "این دور به پایان رسید. یک امتیاز از قاتل کم شد.",
        type: "police",
      });

      setStage("roundEnd");
      return;
    }

    // Burning a citizen does not change their score.
    setGameSettings((prev) => ({
      ...prev,
      players: prev.players.map((player) =>
        player.id === selectedPlayer.id
          ? { ...player, status: "burned" }
          : player,
      ),
    }));
  };

  // End round manually
  const handleEndGame = () => {
    setRoundEndInfo({
      title: "بازی به پایان رسید!",
      message: "قاتل شناسایی شد.",
      description: "حالا امتیاز بازیکن‌ها را ثبت کن.",
      type: "manual",
    });

    setStage("roundEnd");
  };

  // Change current round score only
  const handleChangeScore = (playerId, amount) => {
    setCurrentRoundScores((prev) => ({
      ...prev,
      [playerId]: (prev[playerId] ?? 0) + amount,
    }));
  };

  // Add current round scores to locked previous scores
  const handleNextRound = () => {
    setTotalScores((prev) => {
      const updatedScores = { ...prev };

      Object.keys(currentRoundScores).forEach((playerId) => {
        updatedScores[playerId] =
          (updatedScores[playerId] ?? 0) + (currentRoundScores[playerId] ?? 0);
      });

      return updatedScores;
    });

    // Last round: go to final results
    if (currentRound >= Number(gameSettings.rounds)) {
      setCurrentRoundScores(
        Object.fromEntries(
          gameSettings.players.map((player) => [player.id, 0]),
        ),
      );

      setStage("finalScores");
      return;
    }

    // Prepare next round
    const players = gameSettings.players.map(({ id, name }) => ({
      id,
      name,
    }));

    const assignedPlayers = assignWinkRoles(players);

    setGameSettings((prev) => ({
      ...prev,
      players: assignedPlayers,
    }));

    setCurrentRound((prev) => prev + 1);

    setDealerIndex((prev) => (prev + 1) % players.length);

    // New round starts with zero points
    setCurrentRoundScores(
      Object.fromEntries(players.map((player) => [player.id, 0])),
    );

    setRoundEndInfo(null);
    setStage("reveal");
  };

  // Reset game
  const handleExit = () => {
    setGameSettings(null);
    setTotalScores({});
    setCurrentRoundScores({});
    setCurrentRound(1);
    setDealerIndex(0);
    setRoundEndInfo(null);
    setStage("settings");
  };

  return (
    <div className="relative min-h-screen">
      {/* Exit Button */}
      {stage !== "settings" && (
        <Link
          href="/home"
          onClick={handleExit}
          className="fixed left-4 top-4 z-200 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#FFE39A] bg-[#294F80] text-3xl font-bold text-white shadow-[0_4px_0_#713d3e] transition hover:brightness-110 active:translate-y-1"
          aria-label="Exit game"
        >
          ×
        </Link>
      )}

      {/* Settings */}
      {stage === "settings" && <WinkSettings onStart={handleStart} />}

      {/* Role Reveal */}
      {stage === "reveal" && gameSettings && (
        <WinkRoleReveal
          players={gameSettings.players}
          currentRound={currentRound}
          totalRounds={Number(gameSettings.rounds)}
          onComplete={handleRevealComplete}
        />
      )}

      {/* Main Game */}
      {stage === "game" && gameSettings && (
        <div className="min-h-screen bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-4 py-20">
          <div className="relative mx-auto w-full max-w-3xl">
            <div className="mb-6 rounded-2xl border-2 border-[#FFE39A] bg-[#FFF8E9] p-4 text-center shadow-[0_5px_0_#C78942]">
              <p
                className="font-persianFont text-sm font-bold text-[#9A6724]"
                dir="rtl"
              >
                دور {currentRound} از {gameSettings.rounds}
              </p>
            </div>

            <div className="rounded-[28px] border-2 border-[#F5C56C] bg-[#FFF8E9] p-4 shadow-[0_8px_0_#C78942] sm:p-6">
              <WinkPlayerList
                players={gameSettings.players}
                onBurnPlayer={handleBurnPlayer}
                onEndGame={handleEndGame}
              />
            </div>
          </div>
        </div>
      )}

      {/* Round End Medal */}
      {stage === "roundEnd" && roundEndInfo && (
        <div className="flex min-h-screen items-center justify-center bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-5 py-20">
          <div className="w-full max-w-md rounded-4xl border-4 border-[#F5C56C] bg-[#FFF8E9] p-7 text-center shadow-[0_9px_0_#C78942]">
            <p
              className="mb-4 font-persianFont text-sm font-black text-[#9A6724]"
              dir="rtl"
            >
              دور {currentRound} از {gameSettings.rounds}
            </p>

            <img
              src="/images/IMG_1368.JPG"
              alt="روزگار"
              className="mx-auto mb-5 h-32 w-32 rounded-full border-4 border-[#FFE39A] object-cover shadow-lg"
            />

            <h2
              className="font-persianFont text-3xl font-black text-[#243F68]"
              dir="rtl"
            >
              {roundEndInfo.title}
            </h2>

            <p
              className="mt-5 font-persianFont text-xl font-black text-[#D66B22]"
              dir="rtl"
            >
              {roundEndInfo.message}
            </p>

            <p
              className="mt-3 font-persianFont text-sm font-bold leading-7 text-[#526B83]"
              dir="rtl"
            >
              {roundEndInfo.description}
            </p>

            <p
              className="mt-5 font-persianFont text-xs font-bold text-[#9A6724]"
              dir="rtl"
            >
              ورود به صفحه امتیازات...
            </p>
          </div>
        </div>
      )}

      {/* Score Board */}
      {stage === "scores" && gameSettings && (
        <WinkScoreBoard
          players={gameSettings.players}
          previousScores={totalScores}
          roundScores={currentRoundScores}
          onChangeScore={handleChangeScore}
          currentRound={currentRound}
          totalRounds={Number(gameSettings.rounds)}
          onNextRound={handleNextRound}
        />
      )}

      {/* Final Scores */}
      {stage === "finalScores" && gameSettings && (
        <div className="min-h-screen bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-4 py-20">
          <div className="mx-auto max-w-2xl rounded-[28px] border-2 border-[#F5C56C] bg-[#FFF8E9] p-6 text-center shadow-[0_8px_0_#C78942]">
            <p
              className="mb-4 font-persianFont text-sm font-black text-[#9A6724]"
              dir="rtl"
            >
              دور {currentRound} از {gameSettings.rounds}
            </p>

            <img
              src="/images/4-bgremove.png"
              alt="روزگار"
              className="mx-auto mb-4 h-32 w-32 object-contain"
            />

            <div className="mb-4 text-5xl">🏆</div>

            <h2
              className="font-persianFont text-2xl font-black text-[#243F68]"
              dir="rtl"
            >
              نتایج نهایی بازی
            </h2>

            <div className="mt-6 space-y-3">
              {[...gameSettings.players]
                .sort(
                  (a, b) => (totalScores[b.id] ?? 0) - (totalScores[a.id] ?? 0),
                )
                .map((player, index) => (
                  <div
                    key={player.id}
                    dir="rtl"
                    className="flex flex-row items-center justify-between rounded-xl border-2 border-[#F5C56C] bg-white p-4 text-right"
                  >
                    <span className="font-persianFont font-black text-[#243F68]">
                      {index + 1}. {player.name}
                    </span>

                    <span className="font-persianFont text-xl font-black text-[#D66B22]">
                      {totalScores[player.id] ?? 0}
                    </span>
                  </div>
                ))}
            </div>

            <button
              type="button"
              onClick={handleExit}
              className="mt-8 w-full rounded-2xl border-2 border-[#FFE39A] bg-[#D66B22] px-5 py-4 font-persianFont text-lg font-black text-white shadow-[0_5px_0_#9A4A1A]"
            >
              بازگشت به خانه
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
