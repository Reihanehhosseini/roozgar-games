

export default function getMafiaCount(playersCount) {
    if(playersCount<6) return 0;
    if(playersCount <= 7) return 2;
    if(playersCount <= 11) return 3;
    if(playersCount <= 16) return 4;
  return 5 + Math.floor((playersCount - 17) / 4)
}
