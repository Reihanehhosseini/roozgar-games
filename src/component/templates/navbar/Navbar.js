"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  IoClose,
  IoMenu,
  IoChevronDown,
  IoGameController,
  IoBook,
  IoInformationCircle,
  IoPaw,
} from "react-icons/io5";
import { GiStarShuriken } from "react-icons/gi";
import games from "@/utils/games";

const labels = {
  games: "بازی‌ها",
  rules: "قوانین بازی",
  about: "درباره ما",
  close: "بستن",
  pickGame: "انتخاب بازی",
  rulesHint: "برای مشاهده قوانین، یک بازی را انتخاب کنید",
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header className="flex w-full items-center justify-between py-4 sm:py-5 ">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#FFE7A6] bg-linear-to-b from-[#315B89] to-[#17375F] text-[#FFD34A] shadow-[0_3px_0_#10294A,0_7px_12px_rgba(17,45,77,0.2)]">
            <IoPaw className="text-xl" aria-hidden="true" />
          </span>

          <div className="leading-tight">
            <p className="font-myfont text-sm text-white [text-shadow:0_2px_4px_rgba(20,52,80,0.4)]">
              ROOZEGAR
            </p>
            <p className="text-[9px] font-bold tracking-[0.22em] text-[#FFF3D2]">
              PARTY GAMES
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={labels.games}
          aria-expanded={isOpen}
          className="group flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#FFE7A6] bg-linear-to-b from-[#315B89] to-[#17375F] text-[#FFD34A] shadow-[0_3px_0_#10294A,0_9px_14px_rgba(17,45,77,0.25)] transition-all duration-200 hover:-translate-y-1 hover:rotate-3 hover:brightness-110 active:translate-y-1 active:shadow-[0_2px_0_#10294A]"
        >
          <IoMenu
            className="text-2xl transition-transform duration-300 group-hover:scale-110"
            aria-hidden="true"
          />
        </button>
      </header>

      <div
        aria-hidden={!isOpen}
        onClick={closeMenu}
        className={`fixed inset-0 z-100 bg-[#0B1D36]/55 backdrop-blur-[3px] transition-opacity duration-300 ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={labels.games}
        aria-hidden={!isOpen}
        inert={!isOpen}
        dir="rtl"
        className={`font-persianFont fixed right-0 top-0 z-101 flex h-dvh w-[80vw] max-w-115 flex-col overflow-y-auto rounded-l-4xl border-l-[5px] border-[#FFD45B] bg-linear-to-b from-[#FFF8E8] via-[#FFF2D6] to-[#F7DFAF] p-5 shadow-[-18px_0_48px_rgba(8,28,54,0.35)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-7 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="mb-7 flex items-center justify-between border-b-2 border-[#E8C898] pb-5">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#FFE7A6] bg-linear-to-b from-[#315B89] to-[#17375F] text-2xl text-[#FFD34A] shadow-[0_4px_0_#10294A]">
              <IoPaw aria-hidden="true" />
            </span>

            <div>
              <p className="font-myfont text-sm text-[#17375F]">ROOZEGAR</p>
              <p className="mt-1 text-[10px] font-black tracking-[0.16em] text-[#C47716]">
                PARTY MENU
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeMenu}
            aria-label={labels.close}
            className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#E8C898] bg-white/80 text-[#24466D] shadow-[0_2px_0_#D9B784] transition-all hover:rotate-90 hover:bg-[#FFE7A6] active:translate-y-0.5"
          >
            <IoClose className="text-xl" aria-hidden="true" />
          </button>
        </div>

        <p className="mb-3 px-1 text-xs font-bold text-[#7C8A98]">
          {labels.pickGame}
        </p>

        <nav className="flex flex-col gap-3">
          <Link
            href="/home#games"
            onClick={closeMenu}
            className="group flex min-h-14 items-center gap-3 rounded-2xl border-2 border-[#E8C898] bg-linear-to-b from-white to-[#FFF4DE] px-4 py-3 text-[#17375F] shadow-[0_4px_0_#D8B47D] transition-all hover:-translate-y-1 hover:border-[#F2B844] hover:shadow-[0_6px_0_#D8A13D] active:translate-y-1 active:shadow-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFE6A0] text-xl text-[#C47716]">
              <IoGameController aria-hidden="true" />
            </span>

            <span className="flex-1 text-base font-black">{labels.games}</span>

            <span className="rounded-full bg-[#315B89] px-2.5 py-1 text-[10px] font-black text-white">
              {games.length}
            </span>
          </Link>

          <div className="overflow-hidden rounded-2xl border-2 border-[#E8C898] bg-linear-to-b from-white to-[#FFF4DE] shadow-[0_4px_0_#D8B47D]">
            <button
              type="button"
              onClick={() => setRulesOpen((open) => !open)}
              aria-expanded={rulesOpen}
              className="group flex min-h-14 w-full items-center gap-3 px-4 py-3 text-right text-[#17375F] transition-colors hover:bg-[#FFF9EC]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFE6A0] text-xl text-[#C47716]">
                <IoBook aria-hidden="true" />
              </span>

              <span className="flex-1 text-base font-black">
                {labels.rules}
              </span>

              <IoChevronDown
                className={`text-xl text-[#C47716] transition-transform duration-300 ${rulesOpen ? "rotate-180" : "rotate-0"}`}
                aria-hidden="true"
              />
            </button>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ${rulesOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="px-4 pb-2 text-[11px] font-semibold text-[#7C8A98]">
                  {labels.rulesHint}
                </p>

                <div className="flex flex-col gap-1 px-3 pb-3">
                  {games.map((game) => (
                    <Link
                      key={game.id}
                      href={`/rules/${game.slug}`}
                      onClick={closeMenu}
                      className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold text-[#315B89] transition-all hover:-translate-x-0.75 hover:bg-[#FFE9B7] hover:text-[#17375F]"
                    >
                      <GiStarShuriken
                        className="text-xs text-[#F28A13]"
                        aria-hidden="true"
                      />
                      {game.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/about"
            onClick={closeMenu}
            className="group flex min-h-14 items-center gap-3 rounded-2xl border-2 border-[#E8C898] bg-linear-to-b from-white to-[#FFF4DE] px-4 py-3 text-[#17375F] shadow-[0_4px_0_#D8B47D] transition-all hover:-translate-y-1 hover:border-[#F2B844] hover:shadow-[0_6px_0_#D8A13D] active:translate-y-1 active:shadow-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFE6A0] text-xl text-[#C47716]">
              <IoInformationCircle aria-hidden="true" />
            </span>

            <span className="text-base font-black">{labels.about}</span>
          </Link>
        </nav>

        <div className="mt-auto pt-8 text-center">
          <GiStarShuriken
            className="mx-auto mb-2 text-xl text-[#F28A13]"
            aria-hidden="true"
          />

          <p className="font-myfont text-[10px] tracking-[0.2em] text-[#315B89]">
            PLAY, LAUGH. REPEAT.
          </p>
        </div>
      </aside>
    </>
  );
}
