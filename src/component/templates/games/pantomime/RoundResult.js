"use client";

export default function RoundResult({
  team,
  roundPoints,
  totalScore,
  onContinue,
}) {
  return (
    <main className="flex min-h-screen flex-col items-center  gap-7 px-5 py-20  bg-[url(/images/IMG_0873.JPG)] bg-no-repeat bg-cover bg-center">
      <h1 className="text-3xl font-extrabold text-primary">Round Result</h1>

      <div className="mt-20 w-full max-w-sm rounded-3xl border-4 border-[#FFB21B] bg-white p-8 text-center shadow-xl">
        <p className="mb-4 text-lg font-bold text-gray-500">Team {team}</p>

        <p className="mb-2 text-sm text-gray-500">Points Earned</p>

        <h2 className="text-5xl font-extrabold text-green-500">
          +{roundPoints}
        </h2>

        <div className="my-6 border-t border-gray-200" />

        <p className="mb-2 text-sm text-gray-500">Team Total Score</p>

        <h3 className="text-3xl font-bold text-primary2">{totalScore}</h3>
      </div>

      <button
        onClick={onContinue}
        className="w-full max-w-sm rounded-2xl bg-linear-to-b from-[#FFD34A] to-[#F68A08] p-4 font-bold text-white shadow-[0_4px_0_#BD690C] active:translate-y-1 active:shadow-none"
      >
        Continue
      </button>
    </main>
  );
}
