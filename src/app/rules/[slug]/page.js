import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { IoArrowBack, IoPaw } from "react-icons/io5";
import { GiStarShuriken } from "react-icons/gi";
import games from "@/utils/games";

const copy = {
  back: "بازگشت به خانه",

  mafiaTitle: "قوانین پیشنهادی مافیا",
  mafiaIntro:
    "شهروندان باید مافیاها را پیش از آنکه کانون بازی را به دست بگیرند، پیدا کنند!",

  nightDay: "شب و روز",
  nightDayText:
    "یک نفر به‌عنوان گرداننده، نقش‌ها را توزیع و مراحل را مدیریت می‌کند. شب، مافیا بی‌صدا یک نفر را انتخاب می‌کند. روز، همه بازیکنان درباره مشکوک‌ها گفت‌وگو می‌کنند.",

  vote: "رأی‌گیری و پیروزی",
  voteText:
    "پس از بحث، بازیکنان به یک نفر رأی می‌دهند. شهروندان وقتی برنده می‌شوند که همه مافیاها حذف شوند؛ مافیا وقتی می‌برد که تعدادش به شهروندان باقی‌مانده برسد.",

  pantomimeTitle: "قوانین پانتومیم",
  teams: "نوبت تیم‌ها",
  teamsText:
    "بازیکنان به دو تیم تقسیم می‌شوند. تیمی که نوبتش است یک نفر را برای اجرا انتخاب می‌کند. او باید کلمه را بدون حرف زدن نشان بدهد.",

  score: "زمان و امتیاز",
  scoreText:
    "تیم باید پیش از پایان زمان کلمه را حدس بزند. پاسخ درست امتیاز همان دسته را دارد و هر خطا یک امتیاز کم می‌کند. پس از تمام نوبت‌ها، تیم باامتیازتر برنده است.",

  spyTitle: "قوانین جاسوس",
  secretWord: "کلمه مخفی",
  secretWordText:
    "همه بازیکنان به‌جز جاسوس یک کلمه مشترک می‌بینند. جاسوس کلمه را نمی‌داند و باید از حرف‌های دیگران آن را پیدا کند.",

  identify: "حدس و رأی",
  identifyText:
    "بازیکنان به نوبت سرنخ می‌دهند و سعی می‌کنند کلمه را لو ندهند. پس از بحث، با رأی‌گیری جاسوس را پیدا می‌کنند. جاسوس هم می‌تواند پیش از لو رفتن، کلمه را حدس بزند.",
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
    intro:
      "دو تیم برای حدس کلمه‌ها، با هم رقابت می‌کنند. بی‌صدا اجرا کن، تیمت را راهنمایی کن و امتیاز جمع کن!",
    sections: [
      { title: copy.teams, text: copy.teamsText },
      { title: copy.score, text: copy.scoreText },
    ],
  },

  spy: {
    heading: copy.spyTitle,
    intro:
      "یک نفر از همه کمتر اطلاع دارد! با سؤال‌های دقیق جاسوس را پیدا کنید، اما مراقب باشید کلمه لو نرود!",
    sections: [
      { title: copy.secretWord, text: copy.secretWordText },
      { title: copy.identify, text: copy.identifyText },
    ],
  },
};

export function generateStaticParams() {
  return games.map(({ slug }) => ({ slug }));
}

export default function GameRulesPage({ params }) {
  return (
    <Suspense
      fallback={<div className="p-8 text-center font-persianFont">در حال بارگذاری...</div>}
    >
      <GameRulesContent params={params} />
    </Suspense>
  );
}

async function GameRulesContent({ params }) {
  const { slug } = await params;

  const game = games.find((item) => item.slug === slug);
  const rules = ruleContent[slug];

  if (!game || !rules) notFound();

  return (
    <main
      dir="rtl"
      className="font-persianFont relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-4 py-8"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-[#69B5E5]/10 via-transparent to-[#123B72]/25" />

      <article className="relative w-full max-w-2xl rounded-4xl border-[5px] border-[#E8BC73] bg-linear-to-b from-[#FFF9EA] to-[#F8E4BE] p-5 shadow-[0_9px_0_#C88B4A,0_22px_38px_rgba(17,52,83,0.28)] sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-4 border-b-2 border-[#E8C898] pb-5">
          <div>
            <p className="mb-2 flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-[#C47716]">
              <GiStarShuriken aria-hidden="true" /> RULES /{" "}
              {game.title.toUpperCase()}
            </p>

            <h1 className="text-2xl font-black text-[#17375F] sm:text-3xl">
              {rules.heading}
            </h1>
          </div>

          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-[#FFE5A0] bg-linear-to-b from-[#315B89] to-[#17375F] text-2xl text-[#FFD34A] shadow-[0_4px_0_#10294A]">
            <IoPaw aria-hidden="true" />
          </span>
        </div>

        <p className="mb-5 text-sm font-bold leading-7 text-[#385879] sm:text-base sm:leading-8">
          {rules.intro}
        </p>

        <div className="flex flex-col gap-3">
          {rules.sections.map((section, index) => (
            <section
              key={section.title}
              className="rounded-2xl border-2 border-[#E9C898] bg-white/70 p-4 shadow-[0_3px_0_#E3C18E] sm:p-5"
            >
              <h2 className="mb-2 flex items-center gap-2 font-black text-[#C47716]">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFE6A0] text-xs text-[#17375F]">
                  {index + 1}
                </span>
                {section.title}
              </h2>

              <p className="text-sm leading-7 text-[#385879] sm:text-base sm:leading-8">
                {section.text}
              </p>
            </section>
          ))}
        </div>

        <Link
          href="/home"
          className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[#FFE7A6] bg-linear-to-b from-[#315B89] to-[#17375F] px-5 py-3 text-sm font-black text-white shadow-[0_5px_0_#10294A] transition-all hover:-translate-y-1 hover:brightness-110 active:translate-y-1 active:shadow-none"
        >
          <IoArrowBack aria-hidden="true" /> {copy.back}
        </Link>
      </article>
    </main>
  );
}
