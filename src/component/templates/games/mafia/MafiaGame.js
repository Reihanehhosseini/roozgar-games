"use client";

import { useState } from "react";
import { IoClose } from "react-icons/io5";
import MafiaSettings from "./MafiaSettings";
import GameSummaryModal from "./GameSummaryModal";
import RoleReveal from "./RoleReveal";
import MafiaCountdown from "./MafiaCountdown";
import PlayerRoles from "./PlayerRoles";
import getMafiaCount from "@/utils/mafia/getMafiaCount";
import assignRoles from "@/utils/mafia/assignRoles";
import MafiaGameOver from "./MafiaGameOver";

export default function MafiaGame() {
  const [players, setPlayers] = useState([]);
  const [showSummary, setShowSummary] = useState(false);
  const [assignedPlayers, setAssignedPlayers] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [showCountdown, setShowCountdown] = useState(false);
  const [gameResult, setGameResult] = useState(null);

  const mafiaCount = getMafiaCount(players.length);
  const citizenCount = players.length - mafiaCount;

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
    return (
      <RoleReveal players={assignedPlayers} onComplete={handleGameStart} />
    );
  }

  if (showCountdown) {
    return <MafiaCountdown onComplete={handleCountdownComplete} />;
  }
  if (gameResult) {
    return (
      <MafiaGameOver
        players={gameResult.players}
        winner={gameResult.winner}
        onNewGame={handleNewGame}
      />
    );
  }

  if (gameStarted) {
    return (
      <PlayerRoles players={assignedPlayers} onGameOver={handleGameOver} />
    );
  }

  return (
    <main>
      <div className="w-full flex absolute justify-start px-5 items-center top-5 z-100">
        <div className=" w-8 h-8 flex items-center justify-center rounded-full  ">
          <button>
            <IoClose className="fill-white" size={30} />
          </button>
        </div>
      </div>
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
    </main>
  );
}
