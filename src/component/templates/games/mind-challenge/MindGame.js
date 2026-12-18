"use client";

import { useState, useEffect } from "react";
import MindSettingsModal from "./MindSettingsModal";

import { drawRandomTopic, drawNextDealer } from "@/utils/mind/mindGameHelpers";

export default function MindGame() {
  const [gameStarted, setGameStarted] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);
  const [challengeStarted, setChallengeStarted] = useState(false);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timeExpired, setTimeExpired] = useState(false);
  const [showResultStage, setShowResultStage] = useState(false);

  const [gameData, setGameData] = useState(null);

  const [currentRound, setCurrentRound] = useState(1);
  const [currentTopic, setCurrentTopic] = useState(null);
  const [currentDealerIndex, setCurrentDealerIndex] = useState(null);

  const [selectedPlayerIndex, setSelectedPlayerIndex] = useState(null);

  const [remainingTime, setRemainingTime] = useState(0);

  const [scores, setScores] = useState([]);
  const [roundResult, setRoundResult] = useState(null);

  const [usedTopicIds, setUsedTopicIds] = useState([]);
  const [usedDealerIndices, setUsedDealerIndices] = useState([]);

  // تایمر
  useEffect(() => {
    if (!challengeStarted || !timerRunning) return;

    const timer = setInterval(() => {
      setRemainingTime((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [challengeStarted, timerRunning]);

  // تشخیص پایان زمان
  useEffect(() => {
    if (challengeStarted && timerRunning && remainingTime === 0) {
      setTimerRunning(false);
      setTimeExpired(true);
    }
  }, [remainingTime, challengeStarted, timerRunning]);

  // فرمت نمایش زمان
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  // شروع بازی
  const handleStart = (data) => {
    const topicResult = drawRandomTopic([]);
    const dealerResult = drawNextDealer(data.players, []);

    setGameData(data);

    setCurrentRound(1);
    setCurrentTopic(topicResult.topic);
    setCurrentDealerIndex(dealerResult.dealerIndex);

    setUsedTopicIds(topicResult.updatedUsedTopicIds);
    setUsedDealerIndices(dealerResult.updatedUsedDealerIndices);

    setScores(data.players.map(() => 0));

    setSelectedPlayerIndex(null);
    setChallengeStarted(false);
    setTimerRunning(false);
    setTimeExpired(false);
    setShowResultStage(false);
    setRoundResult(null);
    setGameFinished(false);
    setGameStarted(true);
  };

  // شروع چالش
  const handleStartChallenge = () => {
    if (selectedPlayerIndex === null) return;

    setRemainingTime(currentTopic.duration);
    setTimeExpired(false);
    setTimerRunning(false);
    setShowResultStage(false);
    setRoundResult(null);
    setChallengeStarted(true);
  };

  // شروع تایمر
  const handleStartTimer = () => {
    if (remainingTime > 0) {
      setTimerRunning(true);
    }
  };

  // اتمام زودهنگام چالش
  const handleEndChallenge = () => {
    setTimerRunning(false);
    setShowResultStage(true);
  };

  // رفتن به صفحه ثبت نتیجه بعد از پایان زمان
  const handleGoToResult = () => {
    setTimerRunning(false);
    setShowResultStage(true);
  };

  // ثبت نتیجه و امتیاز
  const handleSubmitResult = (success) => {
    const points = success ? 1 : -1;

    setScores((prev) =>
      prev.map((score, index) =>
        index === selectedPlayerIndex ? score + points : score,
      ),
    );

    setRoundResult(success);
  };

  // رفتن به دور بعد
  const handleNextRound = () => {
    if (currentRound >= gameData.totalRounds) {
      setGameFinished(true);
      return;
    }

    const topicResult = drawRandomTopic(usedTopicIds);
    const dealerResult = drawNextDealer(gameData.players, usedDealerIndices);

    setCurrentRound((prev) => prev + 1);

    setCurrentTopic(topicResult.topic);
    setCurrentDealerIndex(dealerResult.dealerIndex);

    setUsedTopicIds(topicResult.updatedUsedTopicIds);
    setUsedDealerIndices(dealerResult.updatedUsedDealerIndices);

    setSelectedPlayerIndex(null);
    setChallengeStarted(false);
    setTimerRunning(false);
    setTimeExpired(false);
    setShowResultStage(false);
    setRoundResult(null);
    setRemainingTime(0);
  };

  // رتبه‌بندی نهایی بازیکن‌ها
  const leaderboard = gameData
    ? gameData.players
        .map((name, index) => ({
          name,
          score: scores[index],
        }))
        .sort((a, b) => b.score - a.score)
        .map((player, index, array) => ({
          ...player,
          rank:
            index > 0 && player.score === array[index - 1].score
              ? array[index - 1].rank
              : index + 1,
        }))
    : [];

  // تنظیمات بازی
  if (!gameStarted) {
    return <MindSettingsModal onStart={handleStart} />;
  }

  // پایان بازی و رتبه‌بندی
  if (gameFinished) {
    return (
      <main className="min-h-screen bg-primary bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-4 py-10 font-persianFont">
        <div className="mx-auto w-full max-w-sm rounded-3xl border-4 border-border-orange bg-[#FFFDF5] p-5 text-center shadow-xl">
          <h1 className="text-2xl font-black text-[#243F68]">MIND CHALLENGE</h1>

          <p className="mt-5 text-xl font-black text-[#B87355]">
            GAME FINISHED!
          </p>

          <p className="mt-2 text-sm font-bold text-[#71869C]">
            FINAL LEADERBOARD
          </p>

          {/* نفر اول */}
          <div className="mt-5 rounded-2xl border-2 border-border-orange bg-white p-4">
            <p className="text-3xl">🏆</p>

            <p className="mt-2 text-lg font-black text-[#243F68]">
              {leaderboard[0]?.name}
            </p>

            <p className="mt-1 font-bold text-[#B87355]">
              {leaderboard[0]?.score} POINTS
            </p>

            {leaderboard.filter(
              (player) => player.score === leaderboard[0]?.score,
            ).length > 1 && (
              <p className="mt-2 text-sm font-bold text-[#B87355]">
                SHARED FIRST PLACE!
              </p>
            )}
          </div>

          {/* جدول رتبه‌بندی */}
          <div className="mt-5 space-y-2">
            {leaderboard.map((player, index) => (
              <div
                key={index}
                className={`flex items-center justify-between rounded-xl p-3 font-bold ${
                  player.rank === 1
                    ? "border-2 border-border-orange bg-[#FFF3CE] text-[#243F68]"
                    : "bg-white text-[#243F68]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 text-center">
                    {player.rank === 1
                      ? "🥇"
                      : player.rank === 2
                        ? "🥈"
                        : player.rank === 3
                          ? "🥉"
                          : player.rank}
                  </span>

                  <span>{player.name}</span>
                </div>

                <span className="text-[#B87355]">{player.score}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  // صفحه چالش و تایمر
 if (challengeStarted && !showResultStage) {
   return (
     <main
       dir="rtl"
       className="relative font-persianFont min-h-screen overflow-hidden bg-primary bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-4 py-8"
     >
       {/* تزئینات پس‌زمینه */}
       <div className="pointer-events-none absolute -right-20 top-20 h-56 w-56 rounded-full bg-border-orange/20 blur-3xl" />
       <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/30 blur-3xl" />

       <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-md flex-col justify-start">
         {/* سربرگ */}
         <header className="mb-6 flex items-center justify-between">
           <div>
             <p className="text-[10px] font-bold tracking-widest text-[#243F68]/70  absolute top-10 right-4">
               ROOZEGAR GAME
             </p>
             <h1 className="mt-1 text-[16px] font-black text-[#243F68] absolute top-15 right-3">
               چالش اطلاعات عمومی
             </h1>
           </div>

           <div className="flex items-center justify-center rounded-2xl absolute left-1 -top-5">
             <img
               src="/images/mind2.png"
               alt="روزگار"
               className=" object-cover rounded-2xl w-44 h-40"
             />
           </div>
         </header>

         {/* کارت اصلی */}
         <div className="overflow-hidden font-persianFont rounded-2xl border border-white/70 bg-[#FFFDF5] p-5 shadow-[0_15px_40px_rgba(36,63,104,0.18)] mt-21">
           {/* بازیکن */}
           <div className="rounded-2xl bg-border-orange px-4 py-5 text-center border-4 border-border-orange  p-5 shadow-[0_3px_0_#D68B0D]">
             <p className="text-xs font-bold tracking-widest text-white/60">
               بازیکن این چالش
             </p>

             <h2 className="mt-2 text-2xl font-black text-button">
               {gameData.players[selectedPlayerIndex]}
             </h2>
           </div>

           {/* موضوع */}
           <div className="mt-5 rounded-2xl border-2  p-5 text-center border-border-orange bg-[#FFFDF5]  shadow-[0_3px_0_#D68B0D]">
             <p className="mt-3 text-xs font-black text-[#71869C]">
               موضوع چالش
             </p>

             <p className="mt-2 text-xl font-black leading-relaxed text-[#243F68]">
               {currentTopic?.title}
             </p>
           </div>

           {/* تایمر */}
           <div className="mt-5 rounded-3xl border-2 px-4 py-6 text-center border-border-orange bg-[#FFFDF5]  shadow-[0_3px_0_#D68B0D]">
             <p className="text-sm font-black text-[#71869C]">
               زمان باقی‌مانده
             </p>

             <div
               className={`mx-auto mt-3 flex h-36 w-36 items-center justify-center rounded-full border-[9px] ${
                 remainingTime <= 10
                   ? "border-red-600 bg-red-50 text-red-600"
                   : "border-border-orange bg-[#FFFDF5] text-[#243F68]"
               }`}
             >
               <span className="text-4xl font-black tabular-nums">
                 {formatTime(remainingTime)}
               </span>
             </div>

             {remainingTime <= 10 && remainingTime > 0 && (
               <p className="mt-3 text-sm font-black text-red-500">
                 فرصت رو به پایان است!
               </p>
             )}
           </div>

           {/* شروع تایمر */}
           {!timerRunning && !timeExpired && (
             <button
               type="button"
               onClick={handleStartTimer}
               className="mt-6 w-full rounded-2xl bg-border-orange p-4 text-lg font-black text-white shadow-[0_5px_0_#D68B0D] transition active:translate-y-1 active:shadow-none"
             >
               شروع زمان چالش
             </button>
           )}

           {/* اتمام زودهنگام */}
           {timerRunning && (
             <button
               type="button"
               onClick={handleEndChallenge}
               className="mt-6 w-full rounded-2xl bg-[#243F68] p-4 text-lg font-black text-white shadow-[0_5px_0_#172B49] transition active:translate-y-1 active:shadow-none"
             >
               پایان چالش و ثبت نتیجه
             </button>
           )}

           {/* پایان زمان */}
           {timeExpired && (
             <div className="mt-6 rounded-2xl border-2 border-red-200 bg-red-50 p-5 text-center">
               <div className="text-4xl">⏰</div>

               <p className="mt-2 text-xl font-black text-red-600">
                 زمان به پایان رسید!
               </p>

               <p className="mt-2 text-sm font-medium text-[#71869C]">
                 فرصت این چالش تمام شده است.
               </p>

               <button
                 type="button"
                 onClick={handleGoToResult}
                 className="mt-5 w-full rounded-2xl bg-border-orange p-4 font-black text-[#243F68] shadow-[0_5px_0_#D68B0D] transition active:translate-y-1 active:shadow-none"
               >
                 ثبت نتیجه چالش
               </button>
             </div>
           )}
         </div>

         <p className="mt-5 text-center text-xs font-bold text-[#243F68]/60">
           ROOZEGAR · PLAY TOGETHER
         </p>
       </div>
     </main>
   );
 }

  // صفحه ثبت نتیجه
 if (showResultStage) {
   return (
     <main
       dir="rtl"
       className="relative font-persianFont min-h-screen overflow-hidden bg-primary bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-4 py-8"
     >
       <div className="pointer-events-none absolute -right-20 top-20 h-56 w-56 rounded-full bg-border-orange/20 blur-3xl" />
       <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/30 blur-3xl" />

       <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-md flex-col justify-start">
         {/* سربرگ */}
         <header className="mb-6 flex items-center justify-between">
           <div>
             <p className="text-[10px] font-bold tracking-widest text-[#243F68]/70  absolute top-10 right-4">
               ROOZEGAR GAME
             </p>
             <h1 className="mt-1 text-[16px] font-black text-[#243F68] absolute top-15 right-3">
               ثبت نتیجه چالش
             </h1>
           </div>

           <div className="flex items-center justify-center rounded-2xl absolute left-2 -top-5">
             <img
               src="/images/mind2.png"
               alt="روزگار"
               className=" object-cover rounded-2xl w-44 h-40"
             />
           </div>
         </header>

         <div className="rounded-2xl border-4 border-border-orange bg-[#FFFDF5] p-5 text-center shadow-[0_15px_40px_rgba(36,63,104,0.18)] mt-21">
           {/* بازیکن */}
           <div className="rounded-2xl bg-[#243F68] px-4 py-5 shadow-lg">
             <p className="text-xs font-bold text-white/60">بازیکن چالش</p>

             <h2 className="mt-2 text-2xl font-black text-border-orange">
               {gameData.players[selectedPlayerIndex]}
             </h2>
           </div>

           {roundResult === null ? (
             <>
               <div className="mt-5 rounded-2xl border-2 border-[#E8DCC4] bg-white p-4">
                 <p className="text-sm font-bold text-[#71869C]">
                   آیا بازیکن در این چالش موفق شد؟
                 </p>
               </div>

               {/* دکمه‌های نتیجه */}
               <div className="mt-5 grid grid-cols-2 gap-3">
                 <button
                   type="button"
                   onClick={() => handleSubmitResult(true)}
                   className="rounded-2xl bg-[#279B70] p-4 font-black text-white shadow-[0_5px_0_#176D4D] transition active:translate-y-1 active:shadow-none"
                 >
                   <span className="block text-2xl">✓</span>
                   <span className="mt-1 block">موفق شد</span>
                 </button>

                 <button
                   type="button"
                   onClick={() => handleSubmitResult(false)}
                   className="rounded-2xl bg-[#E56B62] p-4 font-black text-white shadow-[0_5px_0_#B8423B] transition active:translate-y-1 active:shadow-none"
                 >
                   <span className="block text-2xl">✕</span>
                   <span className="mt-1 block">موفق نشد</span>
                 </button>
               </div>
             </>
           ) : (
             <>
               {/* نتیجه ثبت‌شده */}
               <div
                 className={`mt-5 rounded-2xl p-5 ${
                   roundResult
                     ? "border-2 border-green-200 bg-green-50"
                     : "border-2 border-red-200 bg-red-50"
                 }`}
               >
                 <span className="text-4xl">{roundResult ? "🏆" : "💪"}</span>

                 <p
                   className={`mt-2 text-xl font-black ${
                     roundResult ? "text-green-700" : "text-red-600"
                   }`}
                 >
                   {roundResult
                     ? "چالش با موفقیت انجام شد!"
                     : "چالش ناموفق بود"}
                 </p>
               </div>

               {/* امتیازات */}
               <div className="mt-5 rounded-2xl border-2 border-[#E8DCC4] bg-white p-4">
                 <p className="mb-4 text-sm font-black text-[#71869C]">
                   جدول امتیازات
                 </p>

                 {gameData.players.map((player, index) => (
                   <div
                     key={index}
                     className="mt-2 flex items-center justify-between rounded-xl bg-[#FFFDF5] px-4 py-3 font-bold text-[#243F68]"
                   >
                     <span>{player}</span>
                     <span className="text-lg tabular-nums">
                       {scores[index]}
                     </span>
                   </div>
                 ))}
               </div>

               <button
                 type="button"
                 onClick={handleNextRound}
                 className="mt-6 w-full rounded-2xl bg-border-orange p-4 text-lg font-black text-[#243F68] shadow-[0_5px_0_#D68B0D] transition active:translate-y-1 active:shadow-none"
               >
                 {currentRound >= gameData.totalRounds
                   ? "پایان بازی"
                   : "رفتن به دور بعد"}
               </button>
             </>
           )}
         </div>
         <p className="mt-5 text-center text-xs font-bold text-[#243F68]/60">
           ROOZEGAR · PLAY TOGETHER
         </p>
       </div>
     </main>
   );
 }

  // صفحه موضوع و انتخاب برنده مزایده
 return (
   <main
     dir="rtl"
     className="relative font-persianFont min-h-screen overflow-hidden bg-primary bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-4 py-8"
   >
     {/* تزئینات پس‌زمینه */}
     <div className="pointer-events-none absolute -right-16 top-20 h-48 w-48 rounded-full bg-border-orange/20 blur-3xl" />
     <div className="pointer-events-none absolute -left-16 bottom-20 h-56 w-56 rounded-full bg-white/30 blur-3xl" />

     <div className="relative mx-auto w-full max-w-md ">
       {/* سربرگ بازی */}
       <header className="mb-6 flex items-center justify-between">
         <div>
           <p className="text-[10px] font-bold tracking-widest text-[#243F68]/70  absolute top-10 right-4">
             ROOZEGAR GAME
           </p>
           <h1 className="mt-1 text-[16px] font-black text-[#243F68] absolute top-15 right-3">
             چالش اطلاعات عمومی
           </h1>
         </div>

         <div className="flex items-center justify-center rounded-2xl absolute left-1 -top-5">
           <img
             src="/images/mind2.png"
             alt="روزگار"
             className=" object-cover rounded-2xl w-44 h-40"
           />
         </div>
       </header>

       {/* شماره دور */}
       <div className="mb-5 flex items-center justify-between rounded-2xl border-4 border-border-orange bg-[#FFFDF5] p-5 shadow-[0_3px_0_#D68B0D] mt-27">
         <div>
           <p className="text-xs font-bold text-[#71869C]">دور فعلی</p>
           <p className="mt-1 text-xl font-black text-[#243F68]">
             دور {currentRound}
             <span className="mx-1 text-shaborder-shadow">/</span>
             {gameData.totalRounds}
           </p>
         </div>

         <div className="flex items-center gap-1">
           {Array.from({ length: gameData.totalRounds }, (_, index) => (
             <span
               key={index}
               className={`h-2 w-2 rounded-full ${
                 index + 1 <= currentRound
                   ? "bg-border-orange"
                   : "bg-[#243F68]/15"
               }`}
             />
           ))}
         </div>
       </div>

       {/* کارت دیلر */}
       <div className="mb-5 flex items-center gap-4 rounded-3xl border-2 border-white/70 bg-[#243F68] p-4 shadow-[0_6px_0_#172C4C]">
         <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-border-orange text-2xl">
           👑
         </div>

         <div className="flex-1">
           <p className="text-xs font-bold text-white/60">گرداننده این دور</p>
           <p className="mt-1 text-lg font-black text-white">
             {gameData.players[currentDealerIndex]}
           </p>
         </div>

         <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-button text-center flex items-center justify-center">
           DEALER
         </span>
       </div>

       {/* کارت موضوع */}
       <div className="relative mb-6 overflow-hidden rounded-4xl border-4 border-border-orange bg-[#FFFDF5] p-5 shadow-[0_8px_0_#D68B0D]">
         <div className="absolute -left-8 -top-8 h-28 w-28 rounded-full bg-border-orange/20" />

         <div className="relative">
           <div className="flex items-center justify-between">
             <span className="rounded-full bg-[#243F68] px-4 py-2 text-xs font-black text-white">
               موضوع چالش
             </span>

             <span className="text-2xl">✨</span>
           </div>

           <div className="py-8 text-center">
             <p className="text-sm font-bold text-[#71869C]">
               موضوع این دور شما:
             </p>

             <h2 className="mt-4 text-2xl font-black leading-relaxed text-[#243F68]">
               {currentTopic?.title}
             </h2>
           </div>

           <div className="grid grid-cols-2 gap-3">
             <div className="rounded-2xl bg-[#EAF3F8] p-3 text-center">
               <p className="text-xs font-bold text-[#71869C]">درجه سختی</p>
               <p className="mt-2 font-black text-[#243F68]">
                 {currentTopic?.difficulty === "easy"
                   ? "آسان 🟢"
                   : currentTopic?.difficulty === "medium"
                     ? "متوسط 🟡"
                     : "سخت 🔴"}
               </p>
             </div>

             <div className="rounded-2xl bg-[#FFF1C7] p-3 text-center">
               <p className="text-xs font-bold text-[#9A6B16]">زمان چالش</p>
               <p className="mt-2 font-black text-[#243F68]">
                 {currentTopic?.duration} ثانیه ⏱
               </p>
             </div>
           </div>
         </div>
       </div>

       {/* انتخاب برنده مزایده */}
       <section>
         <div className="mb-4 text-center">
           <p className="mt-2 text-sm font-medium text-[#243F68]/70">
             دیلر، بازیکنی رو که بالاترین پیشنهاد رو داده انتخاب کنه.
           </p>
         </div>

         <div className="grid grid-cols-2 gap-3">
           {gameData.players.map((player, index) => {
             if (index === currentDealerIndex) return null;

             const isSelected = selectedPlayerIndex === index;

             return (
               <button
                 key={index}
                 type="button"
                 onClick={() => setSelectedPlayerIndex(index)}
                 className={`relative min-h-20 rounded-2xl border-2 border-border-orange p-4 text-center font-black transition-all duration-200 active:scale-95 ${
                   isSelected
                     ? "border-shadow bg-border-orange text-[#243F68] shadow-[0_5px_0_#D68B0D] -translate-y-1"
                     : "border-white/10 bg-[#FFFDF5] text-[#243F68] shadow-[0_4px_0_rgba(36,63,104,0.15)]"
                 }`}
               >
                 {isSelected && (
                   <span className="absolute left-2 top-2 text-sm">✓</span>
                 )}

                 <span className="block text-lg">{player}</span>

                 {isSelected && (
                   <span className="mt-2 block text-xs text-[#243F68]/70">
                     انتخاب شد
                   </span>
                 )}
               </button>
             );
           })}
         </div>
       </section>

       {/* دکمه شروع چالش */}
       <button
         type="button"
         onClick={handleStartChallenge}
         disabled={selectedPlayerIndex === null}
         className="mt-7 w-full rounded-2xl border-2 border-shadow bg-border-orange p-4 text-lg font-black text-white shadow-[0_6px_0_#D68B0D] transition-all duration-150 active:translate-y-1 active:shadow-[0_2px_0_#D68B0D] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
       >
         شروع چالش 🚀
       </button>

       <p className="mt-5 text-center text-xs font-bold text-[#243F68]/60">
         ROOZEGAR • MIND CHALLENGE
       </p>
     </div>
   </main>
 );}
