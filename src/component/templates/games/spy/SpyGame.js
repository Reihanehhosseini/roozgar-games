"use client";

import { useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import SpySettingModal from "./SpySettingModal";
import PlayerTurn from "./PlayerTurn";
import RoleReveal from "./RoleReveal";
import createPlayers from "@/utils/spy/createPlayers";
import GameTimer from "./GameTimer";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function SpyGame() {
 const router = useRouter();
  
  const [isSettingsOpen, setIsSettingsOpen] = useState(true);
  

  const [gameSettings, setGameSettings] = useState(null);
  const [timerFinished, setTimerFinished] = useState(false);

  const [players, setPlayers] = useState([]);

  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);

  const [isRoleVisible, setIsRoleVisible] = useState(false);

  const [gameStarted, setGameStarted] = useState(false);

  // شروع بازی بعد از تأیید تنظیمات
  const handleStartGame = (settings) => {
    const newPlayers = createPlayers(settings.players, settings.spies);

    setGameSettings(settings);
    setPlayers(newPlayers);
    setCurrentPlayerIndex(0);
    setIsRoleVisible(false);
    setGameStarted(false);
    setIsSettingsOpen(false);
  };

  // نمایش نقش بازیکن
  const handleShowRole = () => {
    setIsRoleVisible(true);
  };

  // مخفی کردن نقش و رفتن به بازیکن بعدی
  const handleHideAndPass = () => {
    setIsRoleVisible(false);
    setCurrentPlayerIndex((prev) => prev + 1);
  };

  // ورود به مرحله اصلی بازی
  const handleStartRound = () => {
    setTimerFinished(false);
    setGameStarted(true);
  };

  const currentPlayer = players[currentPlayerIndex];

    const goToHome = () => {
      router.replace("/home");
      setIsSettingsOpen(true)
    };
    const playAgain = ()=>{
      // router.refresh()
      setIsSettingsOpen(true)
      router.replace("/home")
    }
  return (
    <main className="relative min-h-screen">
      {/* <Back /> */}

      <div className="w-full flex absolute justify-start px-5 items-center top-5 z-100">
        <div className=" w-8 h-8 flex items-center justify-center rounded-full  ">
          <button onClick={goToHome}>
            <IoClose className="fill-white" size={30} />
          </button>
        </div>
      </div>
      {isSettingsOpen && <SpySettingModal onStart={handleStartGame} />}

      {/* Player Turn */}
      {!isSettingsOpen && !gameStarted && !isRoleVisible && currentPlayer && (
        <PlayerTurn
          playerNumber={currentPlayer.id}
          onShowRole={handleShowRole}
        />
      )}

      {/* Role Reveal */}
      {!isSettingsOpen && !gameStarted && isRoleVisible && currentPlayer && (
        <RoleReveal
          player={currentPlayer}
          isLastPlayer={currentPlayerIndex === players.length - 1}
          onHideAndPass={handleHideAndPass}
          onStartGame={handleStartRound}
        />
      )}

      {/* Game Started */}
      {gameStarted && !timerFinished && (
        <GameTimer
          duration={gameSettings.time}
          onEnd={() => setTimerFinished(true)}
        />
      )}

      {timerFinished && (
        <div className="relative flex min-h-screen flex-col items-center justify-center gap-6 bg-[url(/images/bglight.PNG)] bg-no-repeat bg-cover bg-center">
          <div className="absolute' w-60 h-60 bg-[#fae4c4] drop-shadow-[1px_1px_3px_#F5E8D0] rounded-full absolute top-50"></div>
          <Image
            src="/images/IMG_1367.PNG"
            alt="spy"
            width={250}
            height={250}
            className="absolute z-10 top-30 left-18"
          />
          <h1 className="text-4xl font-bold text-button mt-30">GAME OVER!</h1>
          <button
            onClick={playAgain}
            className="px-7 py-2 items-center justify-center rounded-xl border-[#FFE17B] bg-linear-to-b from-[#FFD34A] via-[#FFB21B] to-[#F68A08] shadow-[0_4px_0_#BD690C,0_15px_15px_rgba(90,50,0,0.2)] p-3 font-bold text-white"
          >
            Refresh
          </button>
        </div>
      )}
    </main>
  );
}
