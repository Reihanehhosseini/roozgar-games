"use client";

export default function MafiaGameOver({ players, winner, onNewGame }) {
  const aliveMafia = players.filter(
    (player) => player.isAlive && player.role.team === "mafia",
  ).length;

  const aliveCitizens = players.filter(
    (player) => player.isAlive && player.role.team === "citizen",
  ).length;

  return (
    <main className="min-h-screen bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-3xl border-4 border-[#F5C56C] bg-[#FFF4DE] p-6 text-center shadow-[0_8px_0_#C78942]">
          <div className="mb-4 text-6xl">
            {winner === "mafia" ? "😈" : "🏆"}
          </div>

          <h1 className="text-3xl font-black text-[#243F68]">
            {winner === "mafia" ? "مافیا برنده شد!" : "شهروندها برنده شدند!"}
          </h1>

          <p className="mt-3 text-sm font-bold text-[#71869A]">
            بازی به پایان رسید
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#FCE9C9] p-4">
              <p className="text-sm font-bold text-[#526B83]">مافیای زنده</p>
              <p className="mt-2 text-3xl font-black text-[#C45132]">
                {aliveMafia}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FCE9C9] p-4">
              <p className="text-sm font-bold text-[#526B83]">شهروند زنده</p>
              <p className="mt-2 text-3xl font-black text-[#294F80]">
                {aliveCitizens}
              </p>
            </div>
          </div>
        </div>

        <h2 className="mb-4 mt-9 text-center text-xl font-black text-white">
          نقش تمام بازیکنان
        </h2>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {players.map((player) => (
            <div
              key={player.id}
              className={`rounded-2xl border-[3px] p-4 text-center ${
                player.isAlive
                  ? "border-[#F5C56C] bg-[#FFF4DE]"
                  : "border-red-700 bg-[#B8B8B8] opacity-60"
              }`}
            >
              <p className="truncate text-sm font-black text-[#243F68]">
                {player.name}
              </p>

              <p className="mt-2 text-base font-black text-[#294F80]">
                {player.role.name}
              </p>

              <p className="mt-2 text-xs font-bold text-[#71869A]">
                {player.isAlive ? "زنده" : "حذف‌شده"}
              </p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onNewGame}
          className="mt-9 w-full rounded-full border-[3px] border-[#FFEAA8] bg-linear-to-br from-[#FFCA32] to-[#F07808] p-4 font-black text-white shadow-[0_5px_0_#B95E0A] active:translate-y-1"
        >
          بازی جدید
        </button>
      </div>
    </main>
  );
}
