import React from "react";
import { Suspense } from "react";
import MafiaGame from "@/component/templates/games/mafia/MafiaGame";
import PantomimeGame from "@/component/templates/games/pantomime/PantomimeGame";
import SpyGame from "@/component/templates/games/spy/SpyGame";
import WinkGame from "@/component/templates/games/wink/WinkGame";
import { notFound } from "next/navigation";

const gameComponents = {
  mafia: MafiaGame,
  spy: SpyGame,
  pantomime: PantomimeGame,
  wink:WinkGame,
};

async function GameContent({ params }) {
  const { slug } = await params;

  const SelectedGame = gameComponents[slug];

  if (!SelectedGame) {
    notFound();
  }
  return <SelectedGame />;
}
export default function GamePage({ params }) {
  return (
    <Suspense fullback={<div>Loading Game</div>}>
      <GameContent params={params} />
    </Suspense>
  );
}
