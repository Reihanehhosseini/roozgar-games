import Link from "next/link";
import { IoArrowBack, IoPaw } from "react-icons/io5";
import { GiStarShuriken } from "react-icons/gi";

const aboutText = {
  title: "بازی روزگار",
  intro: "دورهمی‌های ساده را با بازی، خنده و رقابت شیرین‌تر می‌کنیم.",
  body: "سلام! من ریحانم؛ طراح و سازنده‌ی بازی روزگار. بازی روزگار از یک ایده‌ی ساده شروع شد: ساختن فضایی برای دورهمی‌هایی که با چند بازی جذاب، پر از خنده، هیجان و خاطره‌های ماندگار می‌شن. اینجا می‌تونی بازی موردعلاقه‌ات رو انتخاب کنی، دوستانت رو به چالش بکشی و حتی ساده‌ترین دورهمی‌ها رو به یک خاطره‌ی شیرین تبدیل کنی. اما چرا اسمش «روزگار» شد روزگار فقط یک اسم برای این سایت نیست؛ اسم یک شخصیت واقعیه که بخش مهمی از زندگی من شده. روزگار گربه‌ایه که پیداش کردیم؛ هر دو دست جلوییش آسیب دیده بود. بعد از جراحی، یکی از دست‌هاش قطع شد و دست دیگه‌اش نجات پیدا کرد. من ازش نگهداری می‌کنم و تصمیم گرفتم به‌جای اینکه فقط یک شخصیت خیالی برای بازی‌هام بسازم، روزگار رو به شخصیت اصلی این دنیا تبدیل کنم؛ شخصیتی که قصه‌اش از دنیای واقعی شروع شده. شاید روزگار قصه‌ی متفاوتی داشته باشه، اما حالا قراره بهانه‌ای باشه برای کنار هم بودن، بازی کردن و ساختن لحظه‌های خوب. اینجا بازی روزگاره؛ جایی برای ساختن خاطره‌هایی که در روزگارمون می‌مونن. 🐾",
  back: "بازگشت به خانه",
};

export default function AboutPage() {
  return (
    <main
      dir="rtl"
      className="relative font-persianFont isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-4 py-8"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-[#69B5E5]/10 via-transparent to-[#123B72]/25" />

      <article className="relative w-full max-w-xl rounded-4xl border-[5px] border-[#E8BC73] bg-linear-to-b from-[#FFF9EA] to-[#F8E4BE] p-6 text-center shadow-[0_9px_0_#C88B4A,0_22px_38px_rgba(17,52,83,0.28)] sm:p-9">
        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#FFE5A0] bg-linear-to-b from-[#315B89] to-[#17375F] text-4xl text-[#FFD34A] shadow-[0_6px_0_#10294A]">
          <IoPaw aria-hidden="true" />
        </div>

        <p className="mb-2 flex items-center justify-center gap-2 text-[10px] font-black tracking-[0.2em] text-[#C47716]">
          <GiStarShuriken aria-hidden="true" /> ABOUT ROOZEGAR
        </p>

        <h1 className="text-3xl font-black text-[#17375F]">
          {aboutText.title}
        </h1>

        <p className="mt-4 text-lg font-extrabold leading-8 text-[#315B89]">
          {aboutText.intro}
        </p>

        <p className="mt-3 text-sm leading-8 text-[#526F89]">
          {aboutText.body}
        </p>

        <Link
          href="/home"
          className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[#FFE7A6] bg-linear-to-b from-[#315B89] to-[#17375F] px-5 py-3 text-sm font-black text-white shadow-[0_5px_0_#10294A] transition-all hover:-translate-y-1 hover:brightness-110 active:translate-y-1 active:shadow-none"
        >
          <IoArrowBack aria-hidden="true" /> {aboutText.back}
        </Link>
      </article>
    </main>
  );
}
