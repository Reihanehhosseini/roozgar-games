"use client";

import { useEffect } from "react";
import assignRoles from "@/utils/mafia/assignRoles";

export default function TestMafia() {
  useEffect(() => {
    const players = Array.from(
      { length: 12 },
      (_, index) => `بازیکن ${index + 1}`,
    );

    const result = assignRoles(players);

    console.log("تعداد کل بازیکنان:", result.length);

    console.log(
      "تعداد مافیا:",
      result.filter((player) => player.role.team === "mafia").length,
    );

    console.log(
      "تعداد شهروند:",
      result.filter((player) => player.role.team === "citizen").length,
    );

    console.table(
      result.map((player) => ({
        id: player.id,
        name: player.name,
        role: player.role.name,
      })),
    );
  }, []);

  return <h1>Testing Mafia Roles...</h1>;
}
