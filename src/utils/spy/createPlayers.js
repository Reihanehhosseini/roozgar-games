import getRandomWord from "./getRandomWord";
import assignRoles from "./assignRoles";

export default function createPlayers(playersCount, spiesCount) {
  const secretWord = getRandomWord();

  const roles = assignRoles(playersCount, spiesCount);

  const players = roles.map((role, index) => ({
    id: index + 1,
    role,
    word: role === "player" ? secretWord : null,
  }));

  return players;
}
