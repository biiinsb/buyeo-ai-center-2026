/**
 * 정답 판정. 모델의 전체 클래스 점수만 보고 판정하며, 제시어는 모델 입력에 쓰지 않는다.
 */
export interface SuccessRule {
  minScore: number;
  minMargin: number;
  holdMs: number;
}

export interface Ranked {
  index: number;
  score: number;
}

export function rank(probs: ArrayLike<number>): Ranked[] {
  return Array.from(probs, (score, index) => ({ index, score })).sort((a, b) => b.score - a.score || a.index - b.index);
}

/** 최상위 후보가 제시어와 같고, 점수와 1·2위 차이가 기준 이상인가(유지 시간 제외). */
export function meetsRule(probs: ArrayLike<number>, target: number, rule: SuccessRule): boolean {
  const [first, second] = rank(probs);
  if (!first || first.index !== target) return false;
  return first.score >= rule.minScore && first.score - (second?.score ?? 0) >= rule.minMargin;
}

