"use client";

export default function Scoreboard({ teamScores, onContinue }) {
  return (
    <main className="flex min-h-screen flex-col items-center  gap-8 px-5 py-20  bg-[url(/images/IMG_0873.JPG)] bg-no-repeat bg-cover bg-center">
      <h1 className="text-3xl font-extrabold text-primary">Total Score</h1>

      <div className="mt-20 grid w-full max-w-sm grid-cols-2 gap-4">
        {/* Team 1 */}
        <div className="flex flex-col items-center gap-3 rounded-3xl border-4 border-[#7DBCEB] bg-white p-5 shadow-lg">
          <h2 className="text-lg font-bold text-primary2">Team 1</h2>

          <span className="text-5xl font-extrabold text-[#3895D3]">
            {teamScores[1]}
          </span>

          <span className="text-xs text-gray-500">Total Points</span>
        </div>

        {/* Team 2 */}
        <div className="flex flex-col items-center gap-3 rounded-3xl border-4 border-[#FFB21B] bg-white p-5 shadow-lg">
          <h2 className="text-lg font-bold text-primary2">Team 2</h2>

          <span className="text-5xl font-extrabold text-[#F39A13]">
            {teamScores[2]}
          </span>

          <span className="text-xs text-gray-500">Total Points</span>
        </div>
      </div>

      <button
        onClick={onContinue}
        className="w-full max-w-sm rounded-2xl bg-linear-to-b from-[#FFD34A] to-[#F68A08] p-4 font-bold text-white shadow-[0_4px_0_#BD690C] active:translate-y-1 active:shadow-none"
      >
        Next Round
      </button>
    </main>
  );
}
