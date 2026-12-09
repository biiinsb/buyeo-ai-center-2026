import { describe, expect, it } from 'vitest';
import { drawQuestions } from '../src/round';

describe('무작위 출제', () => {
  it('AC01: 50개 중 5개를 중복 없이 고른다', () => {
    for (let seed = 0; seed < 500; seed++) {
      const q = drawQuestions(50, 5, seed);
      expect(q).toHaveLength(5);
      expect(new Set(q).size).toBe(5);
      q.forEach((i) => expect(i >= 0 && i < 50).toBe(true));
    }
  });

  it('AC01: 난도순(인덱스순)으로 정렬해 내지 않는다', () => {
    let sorted = 0;
    for (let seed = 0; seed < 1000; seed++) {
      const q = drawQuestions(50, 5, seed);
      if (q.every((v, i) => i === 0 || q[i - 1] < v)) sorted++;
    }
    // 무작위라면 오름차순일 확률은 1/120. 1000회 중 대략 8회.
    expect(sorted).toBeLessThan(30);
  });

  it('AC02: 같은 시드는 같은 회차를 재현한다', () => {
    expect(drawQuestions(50, 5, 12345)).toEqual(drawQuestions(50, 5, 12345));
    expect(drawQuestions(50, 5, 12345)).not.toEqual(drawQuestions(50, 5, 54321));
  });

  it('AC02: 각 키워드의 선택 확률이 5/50으로 같다', () => {
    const N = 40000;
    const count = new Array(50).fill(0);
    const first = new Array(50).fill(0);
    for (let seed = 0; seed < N; seed++) {
      const q = drawQuestions(50, 5, seed * 2654435761);
      q.forEach((i) => count[i]++);
      first[q[0]]++;
    }
    const expected = (N * 5) / 50;
    // 카이제곱(자유도 49), 유의수준 0.001 임계값 85.35
    const chi = count.reduce((s, c) => s + (c - expected) ** 2 / expected, 0);
    expect(chi).toBeLessThan(85.35);
    const chiFirst = first.reduce((s, c) => s + (c - N / 50) ** 2 / (N / 50), 0);
    expect(chiFirst).toBeLessThan(85.35);
  });

  it('문제 수 범위를 검사한다', () => {
    expect(() => drawQuestions(50, 0, 1)).toThrow();
    expect(() => drawQuestions(50, 51, 1)).toThrow();
  });
});
