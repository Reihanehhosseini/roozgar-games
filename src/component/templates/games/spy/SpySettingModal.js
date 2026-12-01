// "use client";
// import { IoPaw } from "react-icons/io5";
// import { GiStarShuriken } from "react-icons/gi";
// import { useState } from "react";

// export default function SpySettingsModal({ onStart }) {
//   const [players, setPlayers] = useState(8);
//   const [spies, setSpies] = useState(1);
//   const [time, setTime] = useState(5);

//   const handleStart = () => {
//     onStart({
//       players,
//       spies,
//       time,
//     });
//   };

//   return (
//     <div className="fixed px-5 inset-0 z-50 flex items-center justify-center bg-[url(/images/bglight.PNG)] bg-no-repeat bg-cover bg-center">

//       <div className="w-full text-primary2 max-w-sm rounded-3xl bg-white  border-8 border-[#FFB21B] p-6">
//         <h2 className="mb-6 text-center text-2xl font-bold text-primary2">
//           Spy Settings
//         </h2>

//         <div className="space-y-5">
//           {/* Players */}
//           <div>
//             <label className="mb-2 block">Number of Players</label>

//             <select
//               value={players}
//               onChange={(e) => setPlayers(Number(e.target.value))}
//               className="w-full rounded-xl border p-3 text-[13px]"
//             >
//               {Array.from({ length: 18 }, (_, i) => i + 3).map((number) => (
//                 <option key={number} value={number}>
//                   {number} Players
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Spies */}
//           <div>
//             <label className="mb-2 block">Number of Spies</label>

//             <select
//               value={spies}
//               onChange={(e) => setSpies(Number(e.target.value))}
//               className="w-full rounded-xl border p-3 text-[13px]"
//             >
//               {Array.from(
//                 { length: Math.min(3, players - 1) },
//                 (_, i) => i + 1,
//               ).map((number) => (
//                 <option key={number} value={number}>
//                   {number} {number === 1 ? "Spy" : "Spies"}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Time */}
//           <div>
//             <label className="mb-2 block">Discussion Time</label>

//             <select
//               value={time}
//               onChange={(e) => setTime(Number(e.target.value))}
//               className="w-full rounded-xl border p-3 text-[13px]"
//             >
//               {[1,3, 5, 7, 10].map((number) => (
//                 <option key={number} value={number}>
//                   {number} Minutes
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>

//         <button
//           onClick={handleStart}
//           className="mt-7 w-full rounded-xl border-[#FFE17B] bg-linear-to-b from-[#FFD34A] via-[#FFB21B] to-[#F68A08] shadow-[0_4px_0_#BD690C,0_15px_15px_rgba(90,50,0,0.2)] p-3 font-bold text-white"
//         >
//           Start Game
//         </button>
//       </div>
//     </div>
//   );
// }
"use client";

import { useState } from "react";

export default function SpySettingsModal({ onStart }) {
  const [players, setPlayers] = useState("8");
  const [spies, setSpies] = useState(1);
  const [time, setTime] = useState(5);

  const handleStart = () => {
    const playerCount = Number(players);
    if (!playerCount || playerCount < 3) return;
    onStart({
      players:playerCount,
      spies,
      time,
    });
  };

  const OptionButton = ({ value, selected, onClick, suffix = "" }) => (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-xl border-2 px-3 py-2 text-sm font-bold transition-all
${
  selected
    ? "border-[#F68A08] bg-[#FFD34A] text-[#243F68] shadow-[0_3px_0_#D68B0D]"
    : "border-[#D9E7ED] bg-white text-[#243F68] hover:border-[#F68A08]"
}`}
    >
      {value}
    </button>
  );

  return (
    <div className="relative min-h-screen inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[url(/images/bglight.PNG)] bg-no-repeat bg-cover bg-center p-4">
      {/* Main Settings Card */}
      <div className="mt-10 my-auto w-full max-w-sm overflow-hidden rounded-4xl border-[6px] border-[#FFD34A] bg-[#FFFDF5] px-5 pb-6 pt-5 shadow-[0_10px_0_#BD690C,0_20px_40px_rgba(0,0,0,0.25)]">
        {/* Decorative elements */}
        <span className="absolute left-4 top-5 text-2xl text-[#FFD34A]">✦</span>

        <span className="absolute right-5 top-24 text-xl text-primary">✦</span>

        <span className="absolute bottom-28 left-3 text-xl text-primary">
          🐾
        </span>

        {/* Mascot */}
        <div className="z-10 flex justify-center"></div>

        {/* Title */}
        <div className="mb-6 mt-3 text-center">
          <h2 className="text-2xl font-black uppercase tracking-wide text-[#243F68]">
            Spy
          </h2>

          <p className="mt-1 text-sm font-bold text-primary">GAME SETTINGS</p>

          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#F68A08]" />
        </div>

        {/* Settings */}
        <div className="relative z-10 space-y-4">
          {/* Number of Players */}
          {/* Number of Players */}
          <div className="rounded-2xl border-2 border-[#DCEAF0] bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <label className="font-extrabold text-[#243F68]">
                Number of Players
              </label>
              <span className="text-xl">🐾</span>
            </div>

            <input
              type="number"
              min="3"
              value={players}
              onChange={(e) => {
                const value = e.target.value;
                setPlayers(value);

                if (Number(value) >= 3) {
                  setSpies((prev) =>
                    Math.min(prev, Math.min(3, Number(value) - 1)),
                  );
                }
              }}
              className="w-full rounded-xl border-2 border-[#D9E7ED] bg-[#FFFDF5] p-3 text-center text-lg font-bold text-[#243F68] outline-none focus:border-[#F68A08]"
            />

            <p className="mt-2 text-xs text-gray-400">Minimum 3 players</p>
          </div>

          {/* Number of Spies */}
          <div className="rounded-2xl border-2 border-[#DCEAF0] bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <label className="font-extrabold text-[#243F68]">
                Number of Spies
              </label>
              <span className="text-xl">🕵️</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {Array.from(
                { length: Math.min(3, players - 1) },
                (_, i) => i + 1,
              ).map((number) => (
                <OptionButton
                  key={number}
                  value={number}
                  suffix={number === 1 ? "Spy" : "Spies"}
                  selected={spies === number}
                  onClick={() => setSpies(number)}
                />
              ))}
            </div>
          </div>

          {/* Discussion Time */}
          <div className="rounded-2xl border-2 border-[#DCEAF0] bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <label className="font-extrabold text-[#243F68]">
                Discussion Time
              </label>
              <span className="text-xl">⏳</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[1, 3, 5, 7, 10].map((number) => (
                <OptionButton
                  key={number}
                  value={number}
                  suffix="Min"
                  selected={time === number}
                  onClick={() => setTime(number)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Start Button */}
        <button
          type="button"
          onClick={handleStart}
          className="relative z-10 mt-6 w-full rounded-2xl border-2 border-[#FFE17B] bg-linear-to-b from-[#FFD34A] via-[#FFB21B] to-[#F68A08] p-4 text-lg font-black text-white shadow-[0_5px_0_#BD690C,0_10px_15px_rgba(90,50,0,0.2)] transition-all hover:brightness-105 active:translate-y-1 active:shadow-[0_2px_0_#BD690C]"
        >
          START GAME
          <span className="ml-2">🐾</span>
        </button>

        <p className="mt-4 text-center text-xs font-semibold text-primary">
          Let the fun begin!
        </p>
      </div>
    </div>
  );
}
