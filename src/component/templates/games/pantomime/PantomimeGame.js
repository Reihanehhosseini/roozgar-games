"use client";

import { useState } from "react";
import PantomimeSettingsModal from "./PantomimeSettingsModal";
import { IoClose } from "react-icons/io5";
import CategorySelection from "./CategorySelection";
import WordReveal from "./WordReveal";
import getRandomWord from "@/utils/pantomime/getRandomWord";
import RoundPlay from "./RoundPlay";
import { useRouter } from "next/navigation";
import RoundResult from "./RoundResult";
import Scoreboard from "./Scoreboard";
import GameOver from "./GameOver";

export default function PantomimeGame() {
  const router = useRouter();

  const [mistakes, setMistakes] = useState(0);
  const [activeTeam, setActiveTeam] = useState(1);
  const [teamScores, setTeamScores] = useState({
    1: 0,
    2: 0,
  });
  const [teamCompletedWords, setTeamCompletedWords] = useState({
    1: 0,
    2: 0,
  });

  const [roundPoints, setRoundPoints] = useState(0);
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [usedCategories, setUsedCategories] = useState({
    1: {},
    2: {},
  });

  const [gamePhase, setGamePhase] = useState("settings");
  const [gameSettings, setGameSettings] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentWord, setCurrentWord] = useState("");
  const [usedWords, setUsedWords] = useState([]);

  const [hasChangedWord, setHasChangedWord] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);

  const handleStartGame = (settings) => {
    setGameSettings(settings);
    setUsedCategories({
      1:{},
      2:{}
    })
    setTeamScores({1:0 , 2:0})
    setTeamCompletedWords({1:0 , 2:0})
    setActiveTeam(1)
    setGamePhase("category");
  };

  const handleCategorySelect = (selection) => {
    const word = getRandomWord(
      selection.category.id,
      selection.points,
      usedWords,
    );

    if (!word) return;

    setUsedCategories((prev) => ({
      ...prev,
      [activeTeam]: {
        ...prev[activeTeam],
        [selection.category.id]: [
          ...(prev[activeTeam][selection.category.id] || []),
          selection.points,
        ],
      },
    }));
    setSelectedCategory(selection);
    setCurrentWord(word);
    setHasChangedWord(false);
    setGamePhase("word");
  };

  const handleChangeWord = () => {
    if (hasChangedWord) return;

    const updatedUsedWords = [...usedWords, currentWord];

    const newWord = getRandomWord(
      selectedCategory.category.id,
      selectedCategory.points,
      updatedUsedWords,
    );

    if (!newWord) return;

    setUsedWords(updatedUsedWords);
    setCurrentWord(newWord);
    setHasChangedWord(true);
  };

  const handleStartRound = () => {
    setMistakes(0);
    setElapsedTime(0);
    setEarnedPoints(selectedCategory.points);
    setGamePhase("playing");
  };

  const handleExitGame = () => {
    setGameSettings(null);
    setSelectedCategory(null);
    setCurrentWord("");
    setUsedWords([]);
    setUsedCategories({
      1: {},
      2: {},
    });

    setHasChangedWord(false);

    setActiveTeam(1);
    setTeamScores({ 1: 0, 2: 0 });
    setTeamCompletedWords({ 1: 0, 2: 0 });

    setRoundPoints(0);
    setEarnedPoints(0);
    setMistakes(0);
    setElapsedTime(0);

    setGamePhase("settings");

    router.push("/home");
  };

  const handleFinishRound = () => {
    const speedBonus = elapsedTime <= 20 ? 1 : 0;

    const finalPoints = Math.max(
      0,
      selectedCategory.points - mistakes + speedBonus,
    );

    setUsedWords((prev) =>
      prev.includes(currentWord) ? prev : [...prev, currentWord],
    );

    setRoundPoints(finalPoints);

    setTeamScores((prev) => ({
      ...prev,
      [activeTeam]: prev[activeTeam] + finalPoints,
    }));

    setTeamCompletedWords((prev) => ({
      ...prev,
      [activeTeam]: prev[activeTeam] + 1,
    }));

    setGamePhase("result");
  };

  const handleContinue = () => {
    if (activeTeam === 1) {
      setActiveTeam(2);
      setGamePhase("category");
    } else {
      setActiveTeam(1);

      const isGameOver =
        teamCompletedWords[1] >= gameSettings.wordsPerTeam &&
        teamCompletedWords[2] >= gameSettings.wordsPerTeam;

      if (isGameOver) {
        setGamePhase("gameOver");
      } else {
        setGamePhase("scoreboard");
      }
    }
  };

  const handleMistake = () => {
    setMistakes((prev) => prev + 1);
  };
  return (
    <main className="min-h-screen">
      <div className="w-full flex absolute justify-start px-5 items-center top-5 z-100">
        <div className=" w-8 h-8 flex items-center justify-center rounded-full  ">
          <button onClick={handleExitGame}>
            <IoClose className="fill-white" size={30} />
          </button>
        </div>
      </div>
      {gamePhase === "settings" && (
        <PantomimeSettingsModal onStart={handleStartGame} />
      )}

      {gamePhase === "category" && (
        <CategorySelection
          onSelect={handleCategorySelect}
          usedCategories={usedCategories[activeTeam]}
          activeTeam={activeTeam}
        />
      )}

      {gamePhase === "word" && (
        <WordReveal
          word={currentWord}
          category={selectedCategory.category}
          points={selectedCategory.points}
          canChangeWord={!hasChangedWord}
          onChangeWord={handleChangeWord}
          onStart={handleStartRound}
        />
      )}

      {gamePhase === "playing" && (
        <RoundPlay
          word={currentWord}
          category={selectedCategory.category}
          points={selectedCategory.points}
          time={gameSettings.time}
          onMistake={handleMistake}
          onFinish={handleFinishRound}
          onTimeUpdate={setElapsedTime}
        />
      )}

      {gamePhase === "result" && (
        <RoundResult
          team={activeTeam}
          roundPoints={roundPoints}
          totalScore={teamScores[activeTeam]}
          onContinue={handleContinue}
        />
      )}
      {gamePhase === "scoreboard" && (
        <Scoreboard
          teamScores={teamScores}
          onContinue={() => setGamePhase("category")}
        />
      )}
      {gamePhase === "gameOver" && (
        <GameOver
          teamScores={teamScores}
          onRestart={() => {
            setGamePhase("settings");
            setGameSettings(null);
            setSelectedCategory(null);
            setCurrentWord("");
            setUsedWords([]);
            setUsedCategories({
              1:{},
              2:{}
            })
            setHasChangedWord(false);
            setActiveTeam(1);
            setTeamScores({ 1: 0, 2: 0 });
            setTeamCompletedWords({ 1: 0, 2: 0 });
            setRoundPoints(0);
            setEarnedPoints(0);
            setMistakes(0);
            setElapsedTime(0)
          }}
        />
      )}
    </main>
  );
}
