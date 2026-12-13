import Card from "@/component/modules/card/Card";
import Logo from "@/component/templates/home/Logo";
import Navbar from "@/component/templates/navbar/Navbar";
import games from "@/utils/games";

export default function Home() {
  return (
    <main className="relative isolate flex min-h-screen w-full flex-col items-center overflow-hidden bg-[#67B5E2] bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-4 pb-8 sm:px-6">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-[#69B5E5]/10 via-[#BCE5F4]/5 to-[#123B72]/25" />
      <div className="pointer-events-none absolute -left-20 top-[28%] -z-10 h-60 w-60 rounded-full bg-[#FFE081]/35 blur-3xl sm:left-[8%]" />
      <div className="pointer-events-none absolute -right-24 bottom-[12%] -z-10 h-72 w-72 rounded-full bg-[#FFE8B1]/35 blur-3xl sm:right-[8%]" />

      <div className="w-full max-w-5xl">
        <Navbar />
      </div>

      <Logo />

      <section
        id="games"
        className="relative z-10 mt-5 flex w-full max-w-lg flex-col items-center sm:mt-7"
      >
        <div className="mb-5 flex items-center gap-2 rounded-full border border-white/70 bg-white/55 px-4 py-2 shadow-[0_4px_12px_rgba(34,76,110,0.12)] backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-[#FFAB25] shadow-[0_0_0_4px_rgba(255,171,37,0.18)]" />
          <p className="text-[10px] font-black tracking-[0.24em] text-[#294F76] sm:text-xs">
            PICK YOUR PARTY GAME
          </p>
          <span className="h-2 w-2 rounded-full bg-[#FFAB25] shadow-[0_0_0_4px_rgba(255,171,37,0.18)]" />
        </div>

        <div className="flex w-full items-center flex-wrap justify-center gap-3 sm:gap-5 perspective-[1100px]">
          {games.map((game) => {
            return (
              <div
                key={game.id}
                className="group relative shrink-0 transform-3d transition-all duration-500 ease-out hover:-translate-y-3 hover:scale-105"
                style={{
                  transform: "rotateX(6deg) rotateY(0deg) translateZ(0px)",
                }}
              >
                <div className="pointer-events-none absolute inset-0 rounded-4xl bg-linear-to-br from-[#FFE6A0] via-[#E8A83A] to-[#244A75] shadow-[0_22px_28px_rgba(16,48,80,0.32)] transform-[translateZ(-12px)_translateY(5px)]" />
                <div className="relative z-10">
                  <Card
                    slug={game.slug}
                    pic={game.pic}
                    title={game.title}
                    colorText={game.colorText}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-6 font-myfont text-xs tracking-[0.2em] text-white [text-shadow:0_2px_5px_rgba(21,55,88,0.45)] sm:mt-8 sm:text-sm">
          PLAY, LAUGH. REPEAT.
        </p>
      </section>
    </main>
  );
}
