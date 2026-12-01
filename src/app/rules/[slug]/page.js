import Link from "next/link";
import { notFound } from "next/navigation";
import { IoArrowBack, IoPaw } from "react-icons/io5";
import { GiStarShuriken } from "react-icons/gi";
import games from "@/utils/games";

const copy = {
  back: "\u0628\u0627\u0632\u06af\u0634\u062a \u0628\u0647 \u062e\u0627\u0646\u0647",
  mafiaTitle: "\u0642\u0648\u0627\u0646\u06cc\u0646 \u067e\u06cc\u0634\u0646\u0647\u0627\u062f\u06cc \u0645\u0627\u0641\u06cc\u0627",
  mafiaIntro: "\u0634\u0647\u0631\u0648\u0646\u062f\u0627\u0646 \u0628\u0627\u06cc\u062f \u0645\u0627\u0641\u06cc\u0627\u0647\u0627 \u0631\u0627 \u067e\u06cc\u0634 \u0627\u0632 \u0622\u0646\u06a9\u0647 \u06a9\u0627\u0646\u0648\u0646 \u0628\u0627\u0632\u06cc \u0631\u0627 \u0628\u0647 \u062f\u0633\u062a \u0628\u06af\u06cc\u0631\u0646\u062f\u060c \u067e\u06cc\u062f\u0627 \u06a9\u0646\u0646\u062f!",
  nightDay: "\u0634\u0628 \u0648 \u0631\u0648\u0632",
  nightDayText: "\u06cc\u06a9 \u0646\u0641\u0631 \u0628\u0647\u200c\u0639\u0646\u0648\u0627\u0646 \u06af\u0631\u062f\u0627\u0646\u0646\u062f\u0647\u060c \u0646\u0642\u0634\u200c\u0647\u0627 \u0631\u0627 \u062a\u0648\u0632\u06cc\u0639 \u0648 \u0645\u0631\u0627\u062d\u0644 \u0631\u0627 \u0645\u062f\u06cc\u0631\u06cc\u062a \u0645\u06cc\u200c\u06a9\u0646\u062f. \u0634\u0628\u060c \u0645\u0627\u0641\u06cc\u0627 \u0628\u06cc\u200c\u0635\u062f\u0627 \u06cc\u06a9 \u0646\u0641\u0631 \u0631\u0627 \u0627\u0646\u062a\u062e\u0627\u0628 \u0645\u06cc\u200c\u06a9\u0646\u062f. \u0631\u0648\u0632\u060c \u0647\u0645\u0647 \u0628\u0627\u0632\u06cc\u06a9\u0646\u0627\u0646 \u062f\u0631\u0628\u0627\u0631\u0647 \u0645\u0634\u06a9\u0648\u06a9\u200c\u0647\u0627 \u06af\u0641\u062a\u200c\u0648\u06af\u0648 \u0645\u06cc\u200c\u06a9\u0646\u0646\u062f.",
  vote: "\u0631\u0623\u06cc\u200c\u06af\u06cc\u0631\u06cc \u0648 \u067e\u06cc\u0631\u0648\u0632\u06cc",
  voteText: "\u067e\u0633 \u0627\u0632 \u0628\u062d\u062b\u060c \u0628\u0627\u0632\u06cc\u06a9\u0646\u0627\u0646 \u0628\u0647 \u06cc\u06a9 \u0646\u0641\u0631 \u0631\u0623\u06cc \u0645\u06cc\u200c\u062f\u0647\u0646\u062f. \u0634\u0647\u0631\u0648\u0646\u062f\u0627\u0646 \u0648\u0642\u062a\u06cc \u0628\u0631\u0646\u062f\u0647 \u0645\u06cc\u200c\u0634\u0648\u0646\u062f \u06a9\u0647 \u0647\u0645\u0647 \u0645\u0627\u0641\u06cc\u0627\u0647\u0627 \u062d\u0630\u0641 \u0634\u0648\u0646\u062f\u061b \u0645\u0627\u0641\u06cc\u0627 \u0648\u0642\u062a\u06cc \u0645\u06cc\u200c\u0628\u0631\u062f \u06a9\u0647 \u062a\u0639\u062f\u0627\u062f\u0634 \u0628\u0647 \u0634\u0647\u0631\u0648\u0646\u062f\u0627\u0646 \u0628\u0627\u0642\u06cc\u200c\u0645\u0627\u0646\u062f\u0647 \u0628\u0631\u0633\u062f.",
  pantomimeTitle: "\u0642\u0648\u0627\u0646\u06cc\u0646 \u067e\u0627\u0646\u062a\u0648\u0645\u06cc\u0645",
  teams: "\u0646\u0648\u0628\u062a \u062a\u06cc\u0645\u200c\u0647\u0627",
  teamsText: "\u0628\u0627\u0632\u06cc\u06a9\u0646\u0627\u0646 \u0628\u0647 \u062f\u0648 \u062a\u06cc\u0645 \u062a\u0642\u0633\u06cc\u0645 \u0645\u06cc\u200c\u0634\u0648\u0646\u062f. \u062a\u06cc\u0645\u06cc \u06a9\u0647 \u0646\u0648\u0628\u062a\u0634 \u0627\u0633\u062a \u06cc\u06a9 \u0646\u0641\u0631 \u0631\u0627 \u0628\u0631\u0627\u06cc \u0627\u062c\u0631\u0627 \u0627\u0646\u062a\u062e\u0627\u0628 \u0645\u06cc\u200c\u06a9\u0646\u062f. \u0627\u0648 \u0628\u0627\u06cc\u062f \u06a9\u0644\u0645\u0647 \u0631\u0627 \u0628\u062f\u0648\u0646 \u062d\u0631\u0641 \u0632\u062f\u0646 \u0646\u0634\u0627\u0646 \u0628\u062f\u0647\u062f.",
  score: "\u0632\u0645\u0627\u0646 \u0648 \u0627\u0645\u062a\u06cc\u0627\u0632",
  scoreText: "\u062a\u06cc\u0645 \u0628\u0627\u06cc\u062f \u067e\u06cc\u0634 \u0627\u0632 \u067e\u0627\u06cc\u0627\u0646 \u0632\u0645\u0627\u0646 \u06a9\u0644\u0645\u0647 \u0631\u0627 \u062d\u062f\u0633 \u0628\u0632\u0646\u062f. \u067e\u0627\u0633\u062e \u062f\u0631\u0633\u062a \u0627\u0645\u062a\u06cc\u0627\u0632 \u0647\u0645\u0627\u0646 \u062f\u0633\u062a\u0647 \u0631\u0627 \u062f\u0627\u0631\u062f \u0648 \u0647\u0631 \u062e\u0637\u0627 \u06cc\u06a9 \u0627\u0645\u062a\u06cc\u0627\u0632 \u06a9\u0645 \u0645\u06cc\u200c\u06a9\u0646\u062f. \u067e\u0633 \u0627\u0632 \u062a\u0645\u0627\u0645 \u0646\u0648\u0628\u062a\u200c\u0647\u0627\u060c \u062a\u06cc\u0645 \u0628\u0627\u0627\u0645\u062a\u06cc\u0627\u0632\u062a\u0631 \u0628\u0631\u0646\u062f\u0647 \u0627\u0633\u062a.",
  spyTitle: "\u0642\u0648\u0627\u0646\u06cc\u0646 \u062c\u0627\u0633\u0648\u0633",
  secretWord: "\u06a9\u0644\u0645\u0647 \u0645\u062e\u0641\u06cc",
  secretWordText: "\u0647\u0645\u0647 \u0628\u0627\u0632\u06cc\u06a9\u0646\u0627\u0646 \u0628\u0647\u200c\u062c\u0632 \u062c\u0627\u0633\u0648\u0633 \u06cc\u06a9 \u06a9\u0644\u0645\u0647 \u0645\u0634\u062a\u0631\u06a9 \u0645\u06cc\u200c\u0628\u06cc\u0646\u0646\u062f. \u062c\u0627\u0633\u0648\u0633 \u06a9\u0644\u0645\u0647 \u0631\u0627 \u0646\u0645\u06cc\u200c\u062f\u0627\u0646\u062f \u0648 \u0628\u0627\u06cc\u062f \u0627\u0632 \u062d\u0631\u0641\u200c\u0647\u0627\u06cc \u062f\u06cc\u06af\u0631\u0627\u0646 \u0622\u0646 \u0631\u0627 \u067e\u06cc\u062f\u0627 \u06a9\u0646\u062f.",
  identify: "\u062d\u062f\u0633 \u0648 \u0631\u0623\u06cc",
  identifyText: "\u0628\u0627\u0632\u06cc\u06a9\u0646\u0627\u0646 \u0628\u0647 \u0646\u0648\u0628\u062a \u0633\u0631\u0646\u062e \u0645\u06cc\u200c\u062f\u0647\u0646\u062f \u0648 \u0633\u0639\u06cc \u0645\u06cc\u200c\u06a9\u0646\u0646\u062f \u06a9\u0644\u0645\u0647 \u0631\u0627 \u0644\u0648 \u0646\u062f\u0647\u0646\u062f. \u067e\u0633 \u0627\u0632 \u0628\u062d\u062b\u060c \u0628\u0627 \u0631\u0623\u06cc\u200c\u06af\u06cc\u0631\u06cc \u062c\u0627\u0633\u0648\u0633 \u0631\u0627 \u067e\u06cc\u062f\u0627 \u0645\u06cc\u200c\u06a9\u0646\u0646\u062f. \u062c\u0627\u0633\u0648\u0633 \u0647\u0645 \u0645\u06cc\u200c\u062a\u0648\u0627\u0646\u062f \u067e\u06cc\u0634 \u0627\u0632 \u0644\u0648 \u0631\u0641\u062a\u0646\u060c \u06a9\u0644\u0645\u0647 \u0631\u0627 \u062d\u062f\u0633 \u0628\u0632\u0646\u062f.",
};

const ruleContent = {
  mafia: {
    heading: copy.mafiaTitle,
    intro: copy.mafiaIntro,
    sections: [
      { title: copy.nightDay, text: copy.nightDayText },
      { title: copy.vote, text: copy.voteText },
    ],
  },
  pantomime: {
    heading: copy.pantomimeTitle,
    intro: "\u062f\u0648 \u062a\u06cc\u0645 \u0628\u0631\u0627\u06cc \u062d\u062f\u0633 \u06a9\u0644\u0645\u0647\u200c\u0647\u0627\u060c \u0628\u0627 \u0647\u0645 \u0631\u0642\u0627\u0628\u062a \u0645\u06cc\u200c\u06a9\u0646\u0646\u062f. \u0628\u06cc\u200c\u0635\u062f\u0627 \u0627\u062c\u0631\u0627 \u06a9\u0646\u060c \u062a\u06cc\u0645\u062a \u0631\u0627 \u0631\u0627\u0647\u0646\u0645\u0627\u06cc\u06cc \u06a9\u0646 \u0648 \u0627\u0645\u062a\u06cc\u0627\u0632 \u062c\u0645\u0639 \u06a9\u0646!",
    sections: [
      { title: copy.teams, text: copy.teamsText },
      { title: copy.score, text: copy.scoreText },
    ],
  },
  spy: {
    heading: copy.spyTitle,
    intro: "\u06cc\u06a9 \u0646\u0641\u0631 \u0627\u0632 \u0647\u0645\u0647 \u06a9\u0645\u062a\u0631 \u0627\u0637\u0644\u0627\u0639 \u062f\u0627\u0631\u062f! \u0628\u0627 \u0633\u0624\u0627\u0644\u200c\u0647\u0627\u06cc \u062f\u0642\u06cc\u0642 \u062c\u0627\u0633\u0648\u0633 \u0631\u0627 \u067e\u06cc\u062f\u0627 \u06a9\u0646\u06cc\u062f\u060c \u0627\u0645\u0627 \u0645\u0631\u0627\u0642\u0628 \u0628\u0627\u0634\u06cc\u062f \u06a9\u0644\u0645\u0647 \u0644\u0648 \u0646\u0631\u0648\u062f!",
    sections: [
      { title: copy.secretWord, text: copy.secretWordText },
      { title: copy.identify, text: copy.identifyText },
    ],
  },
};

export function generateStaticParams() {
  return games.map(({ slug }) => ({ slug }));
}

export default async function GameRulesPage({ params }) {
  const { slug } = await params;
  const game = games.find((item) => item.slug === slug);
  const rules = ruleContent[slug];

  if (!game || !rules) notFound();

  return (
    <main dir="rtl" className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-4 py-8">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#69B5E5]/10 via-transparent to-[#123B72]/25" />
      <article className="relative w-full max-w-2xl rounded-[2rem] border-[5px] border-[#E8BC73] bg-gradient-to-b from-[#FFF9EA] to-[#F8E4BE] p-5 shadow-[0_9px_0_#C88B4A,0_22px_38px_rgba(17,52,83,0.28)] sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-4 border-b-2 border-[#E8C898] pb-5">
          <div>
            <p className="mb-2 flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-[#C47716]">
              <GiStarShuriken aria-hidden="true" /> RULES / {game.title.toUpperCase()}
            </p>
            <h1 className="text-2xl font-black text-[#17375F] sm:text-3xl">{rules.heading}</h1>
          </div>
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-[#FFE5A0] bg-gradient-to-b from-[#315B89] to-[#17375F] text-2xl text-[#FFD34A] shadow-[0_4px_0_#10294A]">
            <IoPaw aria-hidden="true" />
          </span>
        </div>

        <p className="mb-5 text-sm font-bold leading-7 text-[#385879] sm:text-base sm:leading-8">{rules.intro}</p>

        <div className="flex flex-col gap-3">
          {rules.sections.map((section, index) => (
            <section key={section.title} className="rounded-2xl border-2 border-[#E9C898] bg-white/70 p-4 shadow-[0_3px_0_#E3C18E] sm:p-5">
              <h2 className="mb-2 flex items-center gap-2 font-black text-[#C47716]">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFE6A0] text-xs text-[#17375F]">{index + 1}</span>
                {section.title}
              </h2>
              <p className="text-sm leading-7 text-[#385879] sm:text-base sm:leading-8">{section.text}</p>
            </section>
          ))}
        </div>

        <Link href="/home" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[#FFE7A6] bg-gradient-to-b from-[#315B89] to-[#17375F] px-5 py-3 text-sm font-black text-white shadow-[0_5px_0_#10294A] transition-all hover:-translate-y-1 hover:brightness-110 active:translate-y-1 active:shadow-none">
          <IoArrowBack aria-hidden="true" /> {copy.back}
        </Link>
      </article>
    </main>
  );
}
