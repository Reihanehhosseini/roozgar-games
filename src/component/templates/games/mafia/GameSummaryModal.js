"use client";

export default function GameSummaryModal({
  playersCount,
  mafiaCount,
  citizenCount,
  onConfirm,
  onClose,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#102B52]/70 px-4 backdrop-blur-sm">
      <section className="mafia-panel mafia-card relative w-full max-w-sm rounded-[2.4rem] border-[5px] border-[#f5c56c]  bg-[#FFF4DE] px-5 pb-6 pt-16 shadow-[0_10px_0_#a85836,0_22px_35px_rgba(22,22,44,0.35)]">
        {/* Title */}
        <div className="mafia-title absolute -top-10 left-1/2 flex min-h-16 w-[calc(100%+1.25rem)] -translate-x-1/2 -rotate-1 items-center justify-center rounded-4xl border-4 border-[#FFE39A] bg-linear-to-br from-[#294F80] via-[#193B68] to-[#102B52] px-4 shadow-[0_7px_0_#713d3e]">
          <span className="text-xl font-black text-[#FFF8E8] [text-shadow:0_3px_0_#122D50]">
            ✦ Game Summary ✦
          </span>
        </div>

        <p className="mb-5 text-center text-xs font-black tracking-[0.2em] text-[#67819A]">
          ROOZEGAR MAFIA
        </p>

        {/* Summary */}
        <div className="space-y-3">
          <div className="rounded-2xl border-2 border-[#E9C898] bg-[#FFF9EC] p-4 text-center shadow-[0_3px_0_#E8C18D]">
            <p className="text-sm font-bold text-[#67819A]">Total Players</p>
            <p className="mt-1 text-3xl font-black text-[#243F68]">
              {playersCount}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border-2 border-[#E9C898] bg-[#FFF9EC] p-4 text-center shadow-[0_3px_0_#E8C18D]">
              <p className="text-sm font-bold text-[#67819A]">Mafia</p>
              <p className="mt-1 text-3xl font-black text-[#C45132]">
                {mafiaCount}
              </p>
            </div>

            <div className="rounded-2xl border-2 border-[#E9C898] bg-[#FFF9EC] p-4 text-center shadow-[0_3px_0_#E8C18D]">
              <p className="text-sm font-bold text-[#67819A]">Citizens</p>
              <p className="mt-1 text-3xl font-black text-[#294F80]">
                {citizenCount}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <button
          type="button"
          onClick={onConfirm}
          className="mafia-button bg-[#f68a08] mt-6 flex min-h-14 w-full items-center justify-center gap-3 rounded-full border-[3px] border-[#ffeaa8] p-4 text-lg font-black text-white shadow-[0_6px_0_#a84632] transition-all hover:brightness-105 active:translate-y-1"
        >
           CONFIRM & CONTINUE
        </button>

        <button
          type="button"
          onClick={onClose}
          className="mt-4 w-full text-sm font-bold  text-[#71869A] transition hover:text-[#243F68]"
        >
          Back to Players
        </button>
      </section>
    </div>
  );
}
