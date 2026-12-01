import words from "@/data/pantomime/words";

export default function getRandomWord(categoryId, points, usedWords = []) {
  const categoryWords = words[categoryId]?.[points];

  if (!categoryWords || categoryWords.length === 0) {
    return null;
  }

  const availableWords = categoryWords.filter(
    (word) => !usedWords.includes(word),
  );

  if (availableWords.length === 0) {
    return null;
  }

  const randomIndex = Math.floor(Math.random() * availableWords.length);

  return availableWords[randomIndex];
}
