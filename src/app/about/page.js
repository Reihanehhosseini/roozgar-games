import Link from "next/link";
import { IoArrowBack, IoPaw } from "react-icons/io5";
import { GiStarShuriken } from "react-icons/gi";

const aboutText = {
  title: "\u0645\u0627 \u0631\u0648\u0648\u0632\u06af\u0627\u0631\u06cc\u0645",
  intro: "\u062f\u0648\u0631\u0647\u0645\u06cc\u200c\u0647\u0627\u06cc \u0633\u0627\u062f\u0647 \u0631\u0627 \u0628\u0627 \u0628\u0627\u0632\u06cc\u060c \u062e\u0646\u062f\u0647 \u0648 \u0631\u0642\u0627\u0628\u062a \u0634\u06cc\u0631\u06cc\u0646\u200c\u062a\u0631 \u0645\u06cc\u200c\u06a9\u0646\u06cc\u0645.",
  body: "\u0631\u0648\u0648\u0632\u06af\u0627\u0631 \u0645\u062c\u0645\u0648\u0639\u0647\u200c\u0627\u06cc \u0627\u0632 \u0628\u0627\u0632\u06cc\u200c\u0647\u0627\u06cc \u06af\u0631\u0648\u0647\u06cc \u0627\u0633\u062a \u06a9\u0647 \u0628\u0631\u0627\u06cc \u0628\u0627\u0632\u06cc \u062f\u0631 \u062c\u0645\u0639 \u062f\u0648\u0633\u062a\u0627\u0646 \u0648 \u062e\u0627\u0646\u0648\u0627\u062f\u0647 \u0633\u0627\u062e\u062a\u0647 \u0634\u062f\u0647. \u0628\u0627\u0632\u06cc \u0627\u0646\u062a\u062e\u0627\u0628 \u06a9\u0646\u06cc\u062f\u060c \u062a\u06cc\u0645\u200c\u0647\u0627 \u0631\u0627 \u0622\u0645\u0627\u062f\u0647 \u06a9\u0646\u06cc\u062f \u0648 \u0644\u062d\u0638\u0647\u200c\u0647\u0627\u06cc \u062e\u0648\u0628\u06cc \u0628\u0633\u0627\u0632\u06cc\u062f.",
  back: "\u0628\u0627\u0632\u06af\u0634\u062a \u0628\u0647 \u062e\u0627\u0646\u0647",
};

export default function AboutPage() {
  return (
    <main dir="rtl" className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-4 py-8">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#69B5E5]/10 via-transparent to-[#123B72]/25" />
      <article className="relative w-full max-w-xl rounded-[2rem] border-[5px] border-[#E8BC73] bg-gradient-to-b from-[#FFF9EA] to-[#F8E4BE] p-6 text-center shadow-[0_9px_0_#C88B4A,0_22px_38px_rgba(17,52,83,0.28)] sm:p-9">
        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-[4px] border-[#FFE5A0] bg-gradient-to-b from-[#315B89] to-[#17375F] text-4xl text-[#FFD34A] shadow-[0_6px_0_#10294A]">
          <IoPaw aria-hidden="true" />
        </div>
        <p className="mb-2 flex items-center justify-center gap-2 text-[10px] font-black tracking-[0.2em] text-[#C47716]">
          <GiStarShuriken aria-hidden="true" /> ABOUT ROOZEGAR
        </p>
        <h1 className="text-3xl font-black text-[#17375F]">{aboutText.title}</h1>
        <p className="mt-4 text-lg font-extrabold leading-8 text-[#315B89]">{aboutText.intro}</p>
        <p className="mt-3 text-sm leading-8 text-[#526F89]">{aboutText.body}</p>
        <Link href="/home" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[#FFE7A6] bg-gradient-to-b from-[#315B89] to-[#17375F] px-5 py-3 text-sm font-black text-white shadow-[0_5px_0_#10294A] transition-all hover:-translate-y-1 hover:brightness-110 active:translate-y-1 active:shadow-none">
          <IoArrowBack aria-hidden="true" /> {aboutText.back}
        </Link>
      </article>
    </main>
  );
}
