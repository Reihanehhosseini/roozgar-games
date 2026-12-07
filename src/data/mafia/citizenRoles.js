const citizenRoles = [
  {
    id: "detective",
    name: "کارآگاه",
    team: "citizen",
    priority: 1,
    description:
      "هر شب می‌تواند هویت یک بازیکن را بررسی کند. نتیجه بررسی فقط برای خودش و خدا نمایش داده می‌شود.",
  },
  {
    id: "doctor",
    name: "دکتر",
    team: "citizen",
    priority: 2,
    description:
      "هر شب می‌تواند یک بازیکن را در برابر حمله مافیا، شلیک حرفه‌ای و تک‌تیرانداز محافظت کند.",
  },
  {
    id: "professional",
    name: "حرفه‌ای",
    team: "citizen",
    priority: 3,
    description:
      "دو گلوله در کل بازی دارد. اگر مافیا را هدف بگیرد، مافیا حذف می‌شود؛ اما اگر شهروندی را بکشد، خودش هم کشته می‌شود.",
  },
  {
    id: "tough-guy",
    name: "جان‌سخت",
    team: "citizen",
    priority: 4,
    description:
      "اولین شلیک مافیا را یک بار در طول بازی تحمل می‌کند؛ اما در حمله دوم مافیا کشته می‌شود.",
  },
  {
    id: "sniper",
    name: "تک‌تیرانداز",
    team: "citizen",
    priority: 5,
    description:
      "فقط یک گلوله در کل بازی دارد. با شلیک به مافیا یا شهروند، هدف خود را حذف می‌کند.",
  },
  {
    id: "gravedigger",
    name: "گورکن",
    team: "citizen",
    priority: 6,
    description:
      "دو بار در کل بازی می‌تواند بازیکنی را که همان شب توسط مافیا کشته شده، احیا کند.",
  },
  {
    id: "mayor",
    name: "شهردار",
    team: "citizen",
    priority: 7,
    description: "رأی او در تمام رأی‌گیری‌های روز دو برابر محاسبه می‌شود.",
  },
  {
    id: "simple-citizen",
    name: "شهروند ساده",
    team: "citizen",
    priority: 8,
    description:
      "توانایی ویژه‌ای ندارد و با صحبت و رأی‌گیری به شناسایی مافیا کمک می‌کند.",
  },
];

export default citizenRoles;
