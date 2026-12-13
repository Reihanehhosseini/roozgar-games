"use client";

export default function WinkScoreBoard({
  players,
  previousScores,
  roundScores,
  onChangeScore,
  currentRound,
  totalRounds,
  onNextRound,
}) {
  const isLastRound = currentRound >= totalRounds;

  return (
    <main className="min-h-screen bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-4 py-8 sm:py-12">
      <div className="mx-auto w-full max-w-3xl">
        <header className="mb-6 flex flex-col items-center text-center sm:mb-8">
          <img
            src="/images/4-bgremove.png"
            alt="روزگار"
            className="mb-2 h-24 w-24 object-contain drop-shadow-md sm:h-28 sm:w-28"
          />
          <p className="text-xs font-black tracking-[0.24em] text-white/85 sm:text-sm">
            WINK MURDER
          </p>
          <h1 className="mt-2 font-persianFont text-2xl font-black text-white [text-shadow:0_3px_0_#294F80] sm:text-3xl" dir="rtl">
            امتیاز بازیکنان
          </h1>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/20 px-4 py-2 font-persianFont text-sm font-bold text-white shadow-sm" dir="rtl">
            <span>دور</span>
            <span className="font-black tabular-nums">{currentRound}</span>
            <span>از</span>
            <span className="font-black tabular-nums">{totalRounds}</span>
          </div>
        </header>

        <section className="overflow-hidden rounded-[28px] border-2 border-[#F5C56C] bg-[#FFF8E9] shadow-[0_8px_0_#C78942]">
          <div className="border-b border-[#E8DCC5] bg-white/50 px-4 py-4 sm:px-6">
            <p className="text-center font-persianFont text-sm font-bold leading-7 text-[#526B83]" dir="rtl">
              امتیاز قبلی هر بازیکن قفل است؛ فقط امتیاز این دور را تغییر بده.
            </p>
          </div>

          <div className="space-y-3 p-3 sm:p-5">
            {/* Column labels are repeated per card on small screens for clear context. */}
            <div className="hidden grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] items-center gap-3 px-4 pb-1 font-persianFont text-xs font-black text-[#64748B] md:grid" dir="rtl">
              <span className="text-right">بازیکن</span>
              <span className="text-center">امتیاز قبلی</span>
              <span className="text-center text-[#9A6724]">امتیاز این دور</span>
              <span className="text-center text-[#287A4B]">مجموع امتیاز</span>
            </div>

            {players.map((player, index) => {
              const previous = previousScores[player.id] ?? 0;
              const current = roundScores[player.id] ?? 0;
              const total = previous + current;

              return (
                <article
                  key={player.id}
                  dir="rtl"
                  className="rounded-2xl border border-[#E8DCC5] bg-white p-3 shadow-[0_2px_8px_rgba(36,63,104,0.06)] sm:p-4"
                >
                  <div className="mb-3 flex min-w-0 items-center gap-3 md:mb-0 md:grid md:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] md:gap-3">
                    <div className="flex min-w-0 flex-1 items-center gap-3 md:flex-none">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF3FA] text-sm font-black text-[#294F80] tabular-nums">
                        {index + 1}
                      </span>
                      <p className="truncate font-persianFont text-base font-black text-[#243F68]">
                        {player.name}
                      </p>
                    </div>

                    <div className="hidden text-center md:block">
                      <span className="font-persianFont text-lg font-black text-[#64748B] tabular-nums">{previous}</span>
                    </div>

                    <div className="hidden text-center md:block">
                      <div className="inline-flex items-center justify-center gap-2" dir="ltr">
                        <button
                          type="button"
                          onClick={() => onChangeScore(player.id, -1)}
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FCE3D8] text-xl font-black text-[#B94C2C] shadow-[0_3px_0_#D9A08B] transition hover:brightness-95 active:translate-y-0.5 active:shadow-none"
                          aria-label={`کم کردن امتیاز ${player.name}`}
                        >
                          −
                        </button>
                        <span className="w-8 text-center font-persianFont text-lg font-black text-[#243F68] tabular-nums">{current}</span>
                        <button
                          type="button"
                          onClick={() => onChangeScore(player.id, 1)}
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DDF3E5] text-xl font-black text-[#287A4B] shadow-[0_3px_0_#9BC7AA] transition hover:brightness-95 active:translate-y-0.5 active:shadow-none"
                          aria-label={`اضافه کردن امتیاز به ${player.name}`}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="hidden text-center md:block">
                      <span className="inline-flex min-w-14 items-center justify-center rounded-xl bg-[#E4F3E8] px-3 py-1 font-persianFont text-lg font-black text-[#287A4B] tabular-nums">{total}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 md:hidden">
                    <div className="rounded-xl bg-[#F1F3F6] px-2 py-2 text-center">
                      <p className="mb-1 font-persianFont text-[10px] font-bold text-[#64748B]">قبلی</p>
                      <span className="font-persianFont text-lg font-black text-[#64748B] tabular-nums">{previous}</span>
                    </div>
                    <div className="rounded-xl bg-[#FFF4DE] px-1 py-2 text-center">
                      <p className="mb-1 font-persianFont text-[10px] font-bold text-[#9A6724]">این دور</p>
                      <div className="flex items-center justify-center gap-1.5" dir="ltr">
                        <button
                          type="button"
                          onClick={() => onChangeScore(player.id, -1)}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FCE3D8] text-xl font-black text-[#B94C2C] shadow-[0_3px_0_#D9A08B] transition active:translate-y-0.5 active:shadow-none"
                          aria-label={`کم کردن امتیاز ${player.name}`}
                        >−</button>
                        <span className="w-6 text-center font-persianFont text-lg font-black text-[#243F68] tabular-nums">{current}</span>
                        <button
                          type="button"
                          onClick={() => onChangeScore(player.id, 1)}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#DDF3E5] text-xl font-black text-[#287A4B] shadow-[0_3px_0_#9BC7AA] transition active:translate-y-0.5 active:shadow-none"
                          aria-label={`اضافه کردن امتیاز به ${player.name}`}
                        >+</button>
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#E4F3E8] px-2 py-2 text-center">
                      <p className="mb-1 font-persianFont text-[10px] font-bold text-[#287A4B]">مجموع</p>
                      <span className="font-persianFont text-lg font-black text-[#287A4B] tabular-nums">{total}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="border-t border-[#E8DCC5] bg-white/40 p-4 sm:p-5">
            <button
              type="button"
              onClick={onNextRound}
              className="w-full rounded-2xl border-2 border-[#FFE39A] bg-[#D66B22] px-5 py-4 font-persianFont text-lg font-black text-white shadow-[0_5px_0_#9A4A1A] transition hover:brightness-110 active:translate-y-1 active:shadow-none"
            >
              {isLastRound ? "مشاهده نتیجه نهایی" : "ثبت امتیازها و شروع دور بعد"}
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
