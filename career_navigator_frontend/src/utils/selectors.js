export const getGapSummary = (gaps = {}) => {
  const values = Object.values(gaps);
  const total = values.reduce((a, b) => a + (b || 0), 0);
  const count = values.length || 1;
  const avg = total / count;
  const highPriority = Object.entries(gaps)
    .filter(([, g]) => g >= 2)
    .map(([k]) => k);
  return { total, avg, highPriority };
};
