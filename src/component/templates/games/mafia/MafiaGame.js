"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { IoClose } from "react-icons/io5";

import MafiaSettings from "./MafiaSettings";
import GameSummaryModal from "./GameSummaryModal";
import RoleReveal from "./RoleReveal";
import MafiaCountdown from "./MafiaCountdown";
import PlayerRoles from "./PlayerRoles";
import MafiaGameOver from "./MafiaGameOver";

import getMafiaCount from "@/utils/mafia/getMafiaCount";
import assignRoles from "@/utils/mafia/assignRoles";

export default function MafiaGame() {
  const router = useRouter();

  const [players, setPlayers] = useState([]);
  const [showSummary, setShowSummary] = useState(false);
  const [assignedPlayers, setAssignedPlayers] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [showCountdown, setShowCountdown] = useState(false);
  const [gameResult, setGameResult] = useState(null);

  const mafiaCount = getMafiaCount(players.length);
  const citizenCount = players.length - mafiaCount;

  // خروج و پاک کردن تمام اطلاعات بازی
  const handleExit = () => {
    setPlayers([]);
    setShowSummary(false);
    setAssignedPlayers(null);
    setGameStarted(false);
    setShowCountdown(false);
    setGameResult(null);

    router.replace("/home");
  };

  // دکمه خروج مشترک برای تمام مراحل بازی
  const withExitButton = (content) => (
    <>
      <button
        type="button"
        onClick={handleExit}
        className="fixed left-4 top-4 z-9999 flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-[#315B89] active:translate-y-1 active:shadow-none"
      >
        <IoClose className="text-xl" size={24}/>
      </button>

      {content}
    </>
  );

  const handleStart = () => {
    if (players.length < 6) return;
    setShowSummary(true);
  };

  const handleConfirm = () => {
    const result = assignRoles(players);
    setAssignedPlayers(result);
    setShowSummary(false);
  };

  const handleGameStart = (finalPlayers) => {
    setAssignedPlayers(finalPlayers);
    setShowCountdown(true);
  };

  const handleCountdownComplete = () => {
    setShowCountdown(false);
    setGameStarted(true);
  };

  const handleGameOver = (result) => {
    setGameResult(result);
  };

  const handleNewGame = () => {
    setPlayers([]);
    setAssignedPlayers(null);
    setGameStarted(false);
    setShowCountdown(false);
    setShowSummary(false);
    setGameResult(null);
  };

  if (assignedPlayers && !showCountdown && !gameStarted) {
    return withExitButton(
      <RoleReveal players={assignedPlayers} onComplete={handleGameStart} />,
    );
  }

  if (showCountdown) {
    return withExitButton(
      <MafiaCountdown onComplete={handleCountdownComplete} />,
    );
  }

  if (gameResult) {
    return withExitButton(
      <MafiaGameOver
        players={gameResult.players}
        winner={gameResult.winner}
        onNewGame={handleNewGame}
      />,
    );
  }

  if (gameStarted) {
    return withExitButton(
      <PlayerRoles players={assignedPlayers} onGameOver={handleGameOver} />,
    );
  }

  return withExitButton(
    <main>
      <MafiaSettings
        players={players}
        setPlayers={setPlayers}
        onStart={handleStart}
      />

      {showSummary && (
        <GameSummaryModal
          playersCount={players.length}
          mafiaCount={mafiaCount}
          citizenCount={citizenCount}
          onConfirm={handleConfirm}
          onClose={() => setShowSummary(false)}
        />
      )}
    </main>,
  );
}
