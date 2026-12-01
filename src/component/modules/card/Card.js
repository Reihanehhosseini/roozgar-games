"use client"
import Link from "next/link";
import React from "react";

export default function Card({pic , title , desc , colorText , slug}) {
  return (
    <Link
    href={`/games/${slug}`}
      className="w-30 h-45 rounded-4xl border border-text bg-no-repeat bg-cover  flex flex-col items-center justify-end pb-7"
      style={{ backgroundImage: `url(${pic})` , backgroundPosition:"center 100%"}}
    >
      <h1 className="text-white text-[16px] font-myfont2" style={{ color: `${colorText}` }}>
        {title}
      </h1>
      <p className="text-[10px]" style={{ color: `${colorText}` }}>
        {desc}
      </p>
    </Link>
  );
}
