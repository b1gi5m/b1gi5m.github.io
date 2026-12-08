// 채점. 응답은 1~7. 역채점 문항은 8 - 응답.
// 반환하는 점수는 모두 '높을수록 무조건적 자기수용' 방향입니다.
const USAQ = {
  score(answers, items) {
    if (answers.length !== items.length) {
      throw new Error("응답 수와 문항 수가 다릅니다.");
    }
    const adjusted = answers.map((a, i) => {
      if (!Number.isInteger(a) || a < 1 || a > 7) {
        throw new Error("응답은 1~7 사이 정수여야 합니다. (문항 " + (i + 1) + ")");
      }
      return items[i].reverse ? 8 - a : a;
    });
    const total = adjusted.reduce((s, v) => s + v, 0);
    return { adjusted, total, mean: total / adjusted.length };
  },
};

if (typeof module !== "undefined") module.exports = USAQ;
