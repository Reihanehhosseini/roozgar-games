import Image from "next/image";
import { IoPaw } from "react-icons/io5";

export default function Logo() {
  return (
    <section className="relative z-10 flex w-full flex-col items-center pt-2 text-center">
      <div className="relative flex h-59 w-59 items-center justify-center sm:h-52 sm:w-52">
        <div className="absolute  inset-3 rounded-full border-[5px] border-[#FFE4A0] bg-linear-to-br from-[#FFF8E8] via-[#F7DCAD] to-[#EFBF70] " />

        <Image
          src="/images/hero(2).png"
          width={220}
          height={220}
          alt="Roozegar mascot"
          priority
          className="absolute top-10 z-10 h-44 w-44 object-contain drop-shadow-[0_8px_8px_rgba(29,47,66,0.24)] sm:h-52 sm:w-52"
        />
        <IoPaw className="absolute -right-1 top-7 z-20 rotate-12 text-3xl text-[#F69A18] drop-shadow-sm sm:right-0 sm:text-4xl" />
      </div>

      <div className="absolute top-53 z-100 rounded-[1.6rem] border-[3px] border-[#FFE7A6] bg-linear-to-br from-[#315B89] via-[#214875] to-[#15345D] px-7 py-1 shadow-[0_6px_0_#10294A,0_12px_20px_rgba(17,45,77,0.24),inset_0_2px_3px_rgba(255,255,255,0.2)] sm:px-10 sm:py-3.5">
        <h1 className="font-myfont text-lg text-[#FFF8E8] [text-shadow:0_3px_0_#10294A] sm:text-3xl">
          Choose Your Game
        </h1>
        <span
          className="absolute -right-2 -top-2 text-xl text-[#FFD34A] drop-shadow-md"
          aria-hidden="true"
        >
          &#10022;
        </span>
        <span
          className="absolute -bottom-2 -left-2 text-lg text-[#FF9D20] drop-shadow-md"
          aria-hidden="true"
        >
          &#10022;
        </span>
      </div>
      <p className="mt-9 text-xs font-bold tracking-wide text-[#254C73] sm:text-sm sm:mt-25">
        Pick a game, gather your friends, and let the fun begin!
      </p>
    </section>
  );
}
