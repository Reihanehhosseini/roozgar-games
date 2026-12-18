import mindTopics from "@/data/mind/mindTopics";

// انتخاب تصادفی یک موضوع بدون تکرار
export function drawRandomTopic(usedTopicIds = []) {
  const availableTopics = mindTopics.filter(
    (topic) => !usedTopicIds.includes(topic.id),
  );

  if (availableTopics.length === 0) {
    return {
      topic: null,
      updatedUsedTopicIds: usedTopicIds,
    };
  }

  const randomIndex = Math.floor(Math.random() * availableTopics.length);

  const selectedTopic = availableTopics[randomIndex];

  return {
    topic: selectedTopic,
    updatedUsedTopicIds: [...usedTopicIds, selectedTopic.id],
  };
}

// انتخاب تصادفی دیلر بدون تکرار در چرخه
export function drawNextDealer(players, usedDealerIndices = []) {
  if (!players || players.length === 0) {
    return {
      dealerIndex: null,
      updatedUsedDealerIndices: [],
    };
  }

  // اگر همه بازیکن‌ها دیلر شده باشند، چرخه جدید آغاز می‌شود
  const currentHistory =
    usedDealerIndices.length >= players.length ? [] : usedDealerIndices;

  const availableIndices = players
    .map((_, index) => index)
    .filter((index) => !currentHistory.includes(index));

  const randomIndex = Math.floor(Math.random() * availableIndices.length);

  const selectedDealerIndex = availableIndices[randomIndex];

  return {
    dealerIndex: selectedDealerIndex,
    updatedUsedDealerIndices: [...currentHistory, selectedDealerIndex],
  };
}
