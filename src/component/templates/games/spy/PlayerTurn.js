"use client";
import { IoPaw } from "react-icons/io5";
import { GiStarShuriken } from "react-icons/gi";

// export default function PlayerTurn({ playerNumber, onShowRole }) {
//   return (
//     <div className="relative w-full min-h-screen flex flex-col items-center justify-center gap-6 bg-[url(/images/blob-scene-haikei.png)] bg-no-repeat bg-cover bg-center">
//       <div className="absolute w-70 h-22.5 top-0">
//         {/* Button Shape */}
//         <svg
//           viewBox="0 0 300 90"
//           className=" inset-0 w-full h-full"
//         >
//           <path
//             d="M 22 24 Q 150 -5 278 24 Q 295 27 295 44 Q 295 61 278 64 Q 150 35 22 64 Q 5 61 5 44 Q 5 27 22 24 Z"
//             fill="#7eb2cc"
//             stroke="#F5E8D0"
//             strokeWidth="1"
//           />
//         </svg>

//         {/* Curved Text */}
//         <svg
//           viewBox="0 0 300 90"
//           className="absolute inset-0 w-full h-full top-37 "
//         >
//           <defs>
//             <path id="chooseGameCurve" d="M 35 43 Q 150 12 265 43" />
//           </defs>

//           <text fill="#fff" fontSize="16" letterSpacing="1" textAnchor="middle">
//             <textPath href="#chooseGameCurve" startOffset="50%">
//               Choose Your Game
//             </textPath>
//           </text>
//         </svg>
//       </div>
//       <IoPaw className="fill-primary text-2xl absolute top-70 left-10 rotate-325 z-30 paw" />
//       <GiStarShuriken className="fill-primary text-2xl absolute top-14 left-7  z-30 paw" />
//       <IoPaw className="fill-primary text-2xl absolute top-50 right-10 rotate-45 z-30 paw" />
//       <GiStarShuriken className="fill-primary text-2xl absolute top-140 right-20 rotate-45 z-30 paw" />
//       <GiStarShuriken className="fill-primary text-2xl absolute top-160 left-14 rotate-45 z-30 paw" />
//       <div className="bg-text flex flex-col justify-between py-3 items-center rounded-2xl w-[80%] h-80">
//         <h2 className="text-3xl font-bold">Player {playerNumber}</h2>
//         <div className="rounded-full">
//           <Image
//             src="/images/Cat looking up(1).png"
//             alt="roozegar-looking-up"
//             width={100}
//             height={100}
//             className="rounded-full"
//           />
//         </div>

//         <p>Pass the phone to Player {playerNumber}</p>

//         <button
//           onClick={onShowRole}
//           className="rounded-xl bg-orange-500 px-8 py-4 font-bold text-white"
//         >
//           Show My Role
//         </button>
//       </div>
//     </div>
//   );
// }
import Image from "next/image";

export default function PlayerTurn({ playerNumber, onShowRole }) {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat px-4 py-20 bg-[url(/images/bglight.PNG)] bg-no-repeat bg-cover bg-center">
      <IoPaw className="fill-primary/20 text-2xl absolute top-35 left-20 rotate-325 z-30 paw" />
      <GiStarShuriken className="fill-primary/20 text-2xl absolute top-14 left-7  z-30 paw" />
      <IoPaw className="fill-primary/20 text-2xl absolute top-10 right-10 rotate-45 z-30 paw" />
      <GiStarShuriken className="fill-primary/20 text-2xl absolute top-35 right-20 rotate-45 z-30 paw" />
      <GiStarShuriken className="fill-primary/20 text-2xl absolute top-180 left-14 rotate-45 z-30 paw" />
      {/* Back Card */}
      <div className="absolute z-0 h-145 w-[70%] max-w-237.5 -rotate-2 rounded-[90px_70px_100px_75px] bg-[#2349A5] shadow-[0_15px_0_#18377F] max-md:h-110 max-md:w-[88%]" />

      {/* Main Card */}
      <section className="relative z-10 flex min-h-127.5 w-[62%] max-w-225 flex-col items-center rounded-[65px_75px_70px_80px] border-[5px] border-[#F3D1AF] bg-[#FFF0DF] px-7.5 pb-11.25 pt-22.5 shadow-[0_12px_0_#D9AA83,0_20px_30px_rgba(20,35,90,0.25)] before:pointer-events-none before:absolute before:inset-5 before:rounded-[50px_55px_60px_55px] before:border-[3px] before:border-dashed before:border-[#F0CFB4] max-md:min-h-97.5 max-md:w-[88%] max-md:rounded-[45px] max-md:px-3.75 max-md:pb-7.5 max-md:pt-16.25 max-md:before:inset-3">
        {/* Crown */}
        <div className=" absolute -top-30 z-20 h-21.25 w-27.5 drop-shadow-[0_5px_3px_rgba(120,75,0,0.3)] max-md:-top-23.75 max-md:h-15 max-md:w-18.75">
          <svg viewBox="0 0 100 75" className="h-full w-full">
            <path
              d="M10 20 L30 40 L50 5 L70 40 L90 20 L80 65 L20 65 Z"
              fill="#FFB51B"
              stroke="#D98100"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <circle cx="10" cy="18" r="7" fill="#FFC83D" />
            <circle cx="50" cy="5" r="7" fill="#FFC83D" />
            <circle cx="90" cy="18" r="7" fill="#FFC83D" />
          </svg>
        </div>

        {/* Title Banner */}
        <div className=" absolute -top-26.25 z-30 flex min-h-37.5 w-[72%] -rotate-1 items-center justify-center rounded-[35px_35px_45px_45px] border-[5px] border-[#FFE17B] bg-linear-to-b from-[#FFD34A] via-[#FFB21B] to-[#F68A08] shadow-[0_9px_0_#BD690C,0_15px_15px_rgba(90,50,0,0.2)] max-md:-top-11 max-md:min-h-12 max-md:w-[85%] max-md:rounded-[25px]">
          <span className=" whitespace-nowrap text-[clamp(30px,4vw,65px)] font-black text-[#FFF8EA] [text-shadow:3px_4px_0_#87400C,-1px_-1px_0_#87400C] max-md:text-[clamp(25px,7vw,38px)] ">
            Player {playerNumber}
          </span>
        </div>

        {/* Avatar */}
        <div className=" relative z-20 mt-0 flex h-47.5 w-47.5 items-center justify-center rounded-full border-[5px] border-[#F4D4A5] bg-[#FFD16A] shadow-[0_5px_0_#D9A65F,0_8px_15px_rgba(100,65,20,0.2)] max-md:h-35 max-md:w-35 max-[380px]:h-30 max-[380px]:w-30 ">
          <div className=" relative h-42.5 w-42.5 overflow-hidden rounded-full bg-[#F5C75D] max-md:h-31.25 max-md:w-31.25 max-[380px]:h-27 max-[380px]:w-27 ">
            <Image
              src="/images/catlookup.png"
              alt="Rozegar"
              fill
              priority
              sizes="190px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Player Name */}
        <button
          onClick={onShowRole}
          className="bottom-10 absolute mt-10 z-20  flex min-h-14 w-113.75 max-w-[75%] items-center justify-center rounded-full border-[3px] border-[#EBC49F] bg-linear-to-b from-[#FFF4E6] to-[#F7DFC4] text-[18px] font-black text-[#202E5D] shadow-[0_5px_0_#D9B18E]"
        >
          Show My Role
        </button>
      </section>
    </main>
  );
}
