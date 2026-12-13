const shuffleArray = (array) => {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
  }

  return shuffled;
};

export function assignWinkRoles(players) {
  const policeCount = players.length >= 8 ? 2 : 1;

  const roles = [
    {
      id: "killer",
      name: "قاتل",
      team: "killer",
      description:
        "با چشمک زدن شهروندان را به تیم خودت اضافه کن. مراقب پلیس باش!",
    },

    ...Array.from({ length: policeCount }, () => ({
      id: "police",
      name: "پلیس",
      team: "citizen",
      description:
        "قاتل را پیدا کن و قبل از اینکه تو را بسوزاند، او را شناسایی کن!",
    })),

    ...Array.from({ length: players.length - 1 - policeCount }, () => ({
      id: "citizen",
      name: "شهروند",
      team: "citizen",
      description: "مراقب چشمک‌های قاتل باش و سعی کن او را شناسایی کنی!",
    })),
  ];

  // Randomly distribute roles among player positions.
  const shuffledRoles = shuffleArray(roles);

  return players.map((player, index) => ({
    ...player,
    role: shuffledRoles[index],
  }));
}
