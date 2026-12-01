"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRouter } from "next/navigation";
import { IoPaw } from "react-icons/io5";
import { GiStarShuriken } from "react-icons/gi";

export default function Splash() {
  const router = useRouter();
  const container = useRef(null);

  useGSAP(
    () => {
      const intro = gsap.timeline({
        onComplete: () => router.replace("/home"),
      });

      intro
        .from(".splash-kicker", {
          y: -24,
          opacity: 0,
          filter: "blur(8px)",
          duration: 0.7,
          ease: "power3.out",
        })
        .from(
          ".splash-title",
          {
            y: 45,
            opacity: 0,
            scale: 0.88,
            filter: "blur(10px)",
            duration: 0.9,
            ease: "back.out(1.6)",
          },
          "-=0.3",
        )
        .from(
          ".splash-mascot",
          {
            y: 90,
            opacity: 0,
            scale: 0.72,
            rotate: -8,
            duration: 1.15,
            ease: "elastic.out(1, 0.7)",
          },
          "-=0.35",
        )
        .from(
          ".splash-copy",
          {
            y: 25,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
          },
          "-=0.5",
        )
        .from(
          ".splash-cta",
          {
            y: 28,
            opacity: 0,
            scale: 0.8,
            duration: 0.65,
            ease: "back.out(2.2)",
          },
          "-=0.25",
        )
        .from(
          ".splash-sparkle",
          {
            scale: 0,
            opacity: 0,
            rotate: -35,
            duration: 0.65,
            stagger: 0.1,
            ease: "back.out(2.5)",
          },
          "-=0.8",
        )
        .to({}, { duration: 0.7 });

      gsap.to(".splash-float", {
        y: -14,
        rotate: 4,
        duration: 2.2,
        stagger: 0.25,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".splash-glow", {
        scale: 1.12,
        opacity: 0.72,
        duration: 3,
        repeat: -1,
        yoyo: true,
        stagger: 0.8,
        ease: "sine.inOut",
      });
    },
    { scope: container },
  );

  return (
    <main
      ref={container}
      className="relative isolate flex min-h-screen w-full flex-col items-center overflow-hidden bg-[#55A6D8] bg-[url(/images/bg-lightblue.PNG)] bg-cover bg-center px-5 pb-8 pt-10 text-center sm:pt-12"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#1687C9]/15 via-[#55A6D8]/10 to-[#153E75]/25" />
      <div className="splash-glow pointer-events-none absolute -left-20 top-[22%] -z-10 h-64 w-64 rounded-full bg-[#FFE17B]/50 blur-3xl sm:left-[8%]" />
      <div className="splash-glow pointer-events-none absolute -right-24 bottom-[12%] -z-10 h-72 w-72 rounded-full bg-[#B6EBFF]/60 blur-3xl sm:right-[8%]" />

      <IoPaw className="splash-sparkle splash-float absolute left-[9%] top-[22%] rotate-[-25deg] text-4xl text-white/75 drop-shadow-md sm:left-[18%] sm:text-5xl" />
      <GiStarShuriken className="splash-sparkle splash-float absolute right-[10%] top-[16%] rotate-12 text-3xl text-[#FFD34A] drop-shadow-[0_4px_5px_rgba(106,78,12,0.3)] sm:right-[19%] sm:text-4xl" />
      <GiStarShuriken className="splash-sparkle splash-float absolute bottom-[23%] left-[13%] -rotate-12 text-2xl text-[#FFE69A] drop-shadow-md sm:left-[23%] sm:text-3xl" />
      <IoPaw className="splash-sparkle splash-float absolute bottom-[26%] right-[12%] rotate-12 text-4xl text-white/65 drop-shadow-md sm:right-[22%] sm:text-5xl" />

      <p className="splash-kicker relative z-10 rounded-full border border-white/40 bg-white/20 px-4 py-2 text-[10px] font-black tracking-[0.35em] text-white shadow-lg backdrop-blur-sm sm:text-xs">
        YOUR PARTY STARTS HERE
      </p>

      <h1 className="splash-title relative z-10 mt-5 text-balance font-myfont text-[clamp(2rem,8vw,4.5rem)] leading-tight text-white [text-shadow:0_4px_0_#265B91,0_9px_22px_rgba(21,56,96,0.35)]">
        Spy <span className="text-[#FFE078]">&bull;</span> Pantomime{" "}
        <span className="text-[#FFE078]">&bull;</span> Mafia
      </h1>

      <div className="relative z-10 mt-3 rounded-full border-2 border-[#FFE7A4] bg-gradient-to-b from-[#315B89] to-[#17375F] px-7 py-2.5 shadow-[0_6px_0_#10294A,0_12px_20px_rgba(17,45,77,0.25)] sm:px-10 sm:py-3">
        <span className="font-myfont2 text-4xl text-[#FFE49A] drop-shadow-[0_3px_0_#10294A] sm:text-5xl">
          Roozegar
        </span>
      </div>

      <div className="relative z-10 mt-3 flex w-full max-w-lg flex-1 items-center justify-center sm:mt-1">
        <div className="splash-glow absolute h-[68%] w-[75%] rounded-full bg-[#FFF1B7]/35 blur-2xl" />
        <div className="absolute bottom-[8%] h-7 w-[62%] rounded-[50%] bg-[#123F70]/30 blur-xl sm:bottom-[7%]" />
        <Image
          src="/images/roozgar-black.png"
          alt="Roozegar cat mascot"
          width={540}
          height={620}
          priority
          className="splash-mascot splash-float relative z-10 h-[min(54vh,31rem)] w-auto max-w-[88vw] object-contain drop-shadow-[0_22px_22px_rgba(18,48,79,0.32)]"
        />
      </div>

      <p className="splash-copy relative z-10 mt-1 font-myfont text-sm tracking-[0.2em] text-white/90 [text-shadow:0_2px_5px_rgba(22,55,88,0.35)] sm:text-base">
        PLAY, LAUGH. REPEAT.
      </p>

      <Link
        href="/home"
        className="splash-cta group relative z-10 mt-5 inline-flex min-h-14 items-center justify-center gap-3 rounded-full border-[3px] border-[#FFF0B7] bg-gradient-to-b from-[#FFE064] via-[#FFB923] to-[#F47B0B] px-9 py-3 text-lg font-black text-white shadow-[0_7px_0_#B75F0A,0_15px_22px_rgba(35,52,67,0.28),inset_0_2px_4px_rgba(255,255,255,0.65)] transition duration-200 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_10px_0_#B75F0A,0_18px_24px_rgba(35,52,67,0.3)] active:translate-y-1 active:shadow-[0_3px_0_#B75F0A]"
      >
        <span
          className="transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        >
          &#9654;
        </span>
        Let&apos;s Play!
        <IoPaw
          className="text-xl transition-transform duration-200 group-hover:rotate-12"
          aria-hidden="true"
        />
      </Link>
    </main>
  );
}
