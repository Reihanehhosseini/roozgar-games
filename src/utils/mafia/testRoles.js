import assignRoles from "./assignRoles";

const roles = assignRoles(12);

console.log("Total roles:", roles.length);
console.log("Mafia:", roles.filter((role) => role.team === "mafia").length);
console.log(
  "Citizens:",
  roles.filter((role) => role.team === "citizen").length,
);

console.log(roles.map((role) => role.name));
