import words from "@/data/spy/words";

const STORAGE_KEY = "spy-used-words";

export default function getRandomWord() {
  let usedWords = [];

  // خواندن کلمات استفاده‌شده
  try {
    const savedWords = localStorage.getItem(STORAGE_KEY);
    usedWords = savedWords ? JSON.parse(savedWords) : [];

    if (!Array.isArray(usedWords)) {
      usedWords = [];
    }
  } catch {
    usedWords = [];
  }

  // حذف کلمات استفاده‌شده از لیست
  let availableWords = words.filter((word) => !usedWords.includes(word));

  // اگر تمام کلمات استفاده شده بودند، از اول شروع کن
  if (availableWords.length === 0) {
    usedWords = [];
    availableWords = [...words];
  }

  // انتخاب کلمه تصادفی
  const randomIndex = Math.floor(Math.random() * availableWords.length);

  const selectedWord = availableWords[randomIndex];

  // ذخیره کلمه انتخاب‌شده
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([...usedWords, selectedWord]),
    );
  } catch (error) {
    console.error("Could not save used words:", error);
  }

  return selectedWord;
}
