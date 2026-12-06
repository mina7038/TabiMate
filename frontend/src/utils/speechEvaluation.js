export const normalizeJapanese = (text = "") => {
  return text
    .normalize("NFKC")
    .replace(/[。、！？!?.,\s]/g, "")
    .replace(/[「」『』（）()]/g, "")
    .trim();
};

const getLevenshteinDistance = (first, second) => {
  const matrix = Array.from(
    { length: second.length + 1 },
    () => Array(first.length + 1).fill(0)
  );

  for (let i = 0; i <= second.length; i++) {
    matrix[i][0] = i;
  }

  for (let j = 0; j <= first.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= second.length; i++) {
    for (let j = 1; j <= first.length; j++) {
      matrix[i][j] =
        second[i - 1] === first[j - 1]
          ? matrix[i - 1][j - 1]
          : Math.min(
              matrix[i - 1][j] + 1,
              matrix[i][j - 1] + 1,
              matrix[i - 1][j - 1] + 1
            );
    }
  }

  return matrix[second.length][first.length];
};

export const calculateSimilarity = (answer, result) => {
  const target = normalizeJapanese(answer);
  const spoken = normalizeJapanese(result);

  if (!target || !spoken) return 0;

  const distance = getLevenshteinDistance(target, spoken);
  const longestLength = Math.max(target.length, spoken.length);

  return Math.round((1 - distance / longestLength) * 100);
};

export const getPracticeFeedback = (score) => {
  if (score >= 95) return "정확해요!";
  if (score >= 80) return "거의 정확해요!";
  if (score >= 60) return "한 번 더 천천히 말해 볼까요?";
  return "발음을 다시 듣고 따라 해 보세요.";
};