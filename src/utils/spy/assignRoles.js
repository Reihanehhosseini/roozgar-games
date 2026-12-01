export default function assignRoles(playersCount, spiesCount) {
  const roles = Array(playersCount).fill("player");

  let assignedSpies = 0;

  while (assignedSpies < spiesCount) {
    const randomIndex = Math.floor(Math.random() * playersCount);

    if (roles[randomIndex] !== "spy") {
      roles[randomIndex] = "spy";
      assignedSpies++;
    }
  }

  return roles;
}
