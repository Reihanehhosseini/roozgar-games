"use client";

export default function WinkPlayerList({ players, onBurnPlayer, onEndGame }) {
  const getStatus = (player) => {
    if (player.status === "burned") {
      return {
        label: "سوخته",
        className: "bg-[#FCE3D8] text-[#B94C2C]",
        icon: "🔥",
      };
    }

    if (player.status === "eliminated") {
      return {
        label: "حذف شده",
        className: "bg-[#E5E7EB] text-[#64748B]",
        icon: "✕",
      };
    }

    return {
      label: "فعال",
      className: "bg-[#DDF3E5] text-[#287A4B]",
      icon: "👤",
    };
  };

  return (
    <section className="w-full">
      <div className="mb-5 text-center">
        <h2 className="font-persianFont text-xl font-black text-[#243F68]">
          بازیکنان
        </h2>

        <p
          className="mt-2 font-persianFont text-sm font-bold text-[#526B83]"
          dir="rtl"
        >
          برای ثبت سوختن، روی اسم بازیکن بزن
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {players.map((player) => {
          const status = getStatus(player);
          const isActive = player.status === "active";

          return (
            <button
              key={player.id}
              type="button"
              disabled={!isActive}
              onClick={() => onBurnPlayer(player)}
              style={{
                backgroundImage: `url(${player.cardImage})`,
              }}
              className={`relative flex h-55 flex-col items-start justify-between overflow-hidden rounded-[22px] border-[3px] border-[#F5C56C] bg-cover bg-center p-3 shadow-[0_5px_0_#C78942] transition-all ${
                isActive
                  ? "hover:-translate-y-1 active:translate-y-1"
                  : "cursor-not-allowed grayscale opacity-60 shadow-none"
              }`}
            >
              <span className="absolute inset-0 bg-[#182B48]/30" />

              <span className="relative max-w-full truncate rounded-full bg-[#243F68]/90 px-4 py-2 text-right font-persianFont text-base font-black text-white">
                {player.name}
              </span>

              <span
                className={`relative self-center rounded-full px-4 py-1.5 font-persianFont text-xs font-black ${status.className}`}
                dir="rtl"
              >
                {status.icon} {status.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* End Game Button */}
      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={onEndGame}
          className="w-full max-w-xs rounded-2xl border-2 border-[#FFE39A] bg-[#D66B22] px-8 py-4 font-persianFont text-lg font-black text-white shadow-[0_5px_0_#9A4A1A] transition hover:brightness-110 active:translate-y-1 active:shadow-none"
        >
          پایان بازی
        </button>
      </div>
    </section>
  );
}
