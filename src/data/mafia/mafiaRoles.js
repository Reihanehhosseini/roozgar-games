const mafiaRoles = [
  {
    id: "godfather",
    name: "پدرخوانده",
    team: "mafia",
    priority: 1,
    description:
      "رهبر گروه مافیاست. در انتخاب قربانی شب شرکت می‌کند و در صورت اختلاف نظر، تصمیم نهایی با اوست.",
  },
  {
    id: "doctor-lecter",
    name: "دکتر لکتر",
    team: "mafia",
    priority: 2,
    description:
      "هر شب می‌تواند یکی از اعضای مافیا را در برابر شلیک حرفه‌ای یا تک‌تیرانداز محافظت کند. محافظت از خودش فقط یک بار در کل بازی امکان‌پذیر است.",
  },
  {
    id: "natasha",
    name: "ناتاشا",
    team: "mafia",
    priority: 3,
    description:
      "هر شب یک بازیکن را برای روز بعد ساکت می‌کند. بازیکن ساکت‌شده حق صحبت و رأی ندارد.",
  },
  {
    id: "nato",
    name: "ناتو",
    team: "mafia",
    priority: 4,
    description:
      "یک بار در بازی می‌تواند نقش یک بازیکن را حدس بزند. در صورت حدس درست، آن بازیکن حذف می‌شود.",
  },
  {
    id: "simple-mafia",
    name: "مافیای ساده",
    team: "mafia",
    priority: 5,
    description:
      "توانایی ویژه‌ای ندارد و در انتخاب قربانی شب با سایر اعضای مافیا همکاری می‌کند.",
  },
];

export default mafiaRoles;
