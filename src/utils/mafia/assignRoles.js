import mafiaRoles from "@/data/mafia/mafiaRoles";
import citizenRoles from "@/data/mafia/citizenRoles";
import getMafiaCount from "./getMafiaCount";

function shuffleArray(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
  }

  return shuffled;
}

export default function assignRoles(players) {
  const mafiaCount = getMafiaCount(players.length);
  const citizenCount = players.length - mafiaCount;

  const selectedMafiaRoles = [
    ...mafiaRoles.slice(0, Math.min(mafiaCount, 4)),
    ...Array.from({ length: Math.max(0, mafiaCount - 4) }, () => mafiaRoles[4]),
  ];

  const selectedCitizenRoles = [
    ...citizenRoles.slice(0, Math.min(citizenCount, 7)),
    ...Array.from(
      { length: Math.max(0, citizenCount - 7) },
      () => citizenRoles[7],
    ),
  ];

  const allRoles = shuffleArray([
    ...selectedMafiaRoles,
    ...selectedCitizenRoles,
  ]);

  return players.map((player, index) => ({
    id: index + 1,
    name: player,
    role: allRoles[index],
    isAlive: true,
  }));
}
