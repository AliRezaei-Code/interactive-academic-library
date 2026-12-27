import { describe, expect, it } from 'vitest';
import {
  bayes, binomialCdf, binomialPmf, correlation, covariance, erf, expectation, exponentialCdf, exponentialPdf,
  mean, normalBetween, normalCdf, normalPdf, poissonCdf, poissonPmf, ProbabilityParameterError, sampleNormal,
  seededRandom, variance,
} from '../../src/engine/mathematics/probability';
import { simpson } from '../../src/engine/mathematics/calculus';

describe('normal distribution', () => {
  it('computes the error function accurately', () => {
    expect(erf(0)).toBe(0);
    expect(erf(1)).toBeCloseTo(0.84270079, 6);
    expect(erf(-1)).toBeCloseTo(-0.84270079, 6);
  });

  it('has a normalized density', () => {
    const area = simpson((x) => normalPdf(x, 2.5, 1.7), -20, 25, 4000);
    expect(area).toBeCloseTo(1, 8);
  });

  it('evaluates canonical probabilities', () => {
    expect(normalCdf(0, 0, 1)).toBeCloseTo(0.5, 8);
    expect(normalCdf(1, 0, 1)).toBeCloseTo(0.8413447, 5);
    expect(normalBetween(-1, 1, 0, 1)).toBeCloseTo(0.6826895, 5);
    expect(normalCdf(2, 2, 3)).toBeCloseTo(0.5, 8);
  });

  it('rejects invalid standard deviations', () => {
    expect(() => normalPdf(0, 0, 0)).toThrow(ProbabilityParameterError);
    expect(() => normalCdf(0, 0, -1)).toThrow(/strictly positive/);
  });
});

describe('discrete distributions', () => {
  it('normalizes the binomial distribution', () => {
    const total = Array.from({ length: 11 }, (_, k) => binomialPmf(k, 10, 0.3)).reduce((a, b) => a + b, 0);
    expect(total).toBeCloseTo(1, 12);
    expect(binomialPmf(5, 10, 0.5)).toBeCloseTo(252 / 1024, 12);
    expect(binomialCdf(10, 10, 0.3)).toBe(1);
    expect(binomialCdf(-1, 10, 0.3)).toBe(0);
    expect(binomialPmf(11, 10, 0.3)).toBe(0);
    expect(binomialPmf(0, 10, 0)).toBe(1);
    expect(binomialPmf(10, 10, 1)).toBe(1);
  });

  it('rejects invalid binomial parameters', () => {
    expect(() => binomialPmf(1, 10, 1.2)).toThrow(/\[0, 1\]/);
    expect(() => binomialPmf(1, -3, 0.5)).toThrow(/non-negative integer/);
    expect(() => binomialPmf(1, 2.5, 0.5)).toThrow(/non-negative integer/);
  });

  it('normalizes the Poisson distribution and cdf', () => {
    const total = Array.from({ length: 60 }, (_, k) => poissonPmf(k, 4)).reduce((a, b) => a + b, 0);
    expect(total).toBeCloseTo(1, 12);
    expect(poissonPmf(0, 0)).toBe(1);
    expect(poissonCdf(-1, 4)).toBe(0);
    expect(poissonCdf(100, 4)).toBe(1);
    expect(() => poissonPmf(1, -1)).toThrow(/non-negative/);
  });

  it('handles exponential density and cdf edge cases', () => {
    expect(exponentialPdf(-1, 2)).toBe(0);
    expect(exponentialCdf(0, 2)).toBe(0);
    expect(exponentialCdf(1, 2)).toBeCloseTo(1 - Math.exp(-2), 12);
    expect(() => exponentialPdf(1, 0)).toThrow(/strictly positive/);
  });
});

describe('Bayes and moments', () => {
  it('computes the classic rare-disease posterior', () => {
    const r = bayes(0.01, 0.99, 0.05);
    expect(r.posterior).toBeCloseTo(0.99 / (0.99 + 0.05 * 99), 10);
    expect(r.posterior).toBeCloseTo(0.166666, 5);
  });

  it('rejects zero-probability conditioning events and invalid inputs', () => {
    expect(() => bayes(0, 0.9, 0)).toThrow(/zero probability/);
    expect(() => bayes(0.0, 0.0, 0.0)).toThrow(/zero probability/);
    expect(() => bayes(-0.1, 0.9, 0.1)).toThrow(/\[0, 1\]/);
  });

  it('computes expectation and rejects unnormalized distributions', () => {
    expect(expectation([0, 1, 2], [0.25, 0.5, 0.25])).toBe(1);
    expect(() => expectation([0, 1], [0.2, 0.2])).toThrow(/sum to 1/);
    expect(() => expectation([0, 1], [-0.5, 1.5])).toThrow(/negative/);
    expect(() => expectation([], [])).toThrow(/at least one/);
  });

  it('computes sample statistics and handles zero spread', () => {
    expect(mean([1, 2, 3, 4])).toBe(2.5);
    expect(variance([1, 2, 3, 4])).toBeCloseTo(5 / 3, 12);
    expect(covariance([1, 2, 3], [2, 4, 6])).toBeCloseTo(2, 12);
    expect(correlation([1, 2, 3], [2, 4, 6])).toBeCloseTo(1, 12);
    expect(correlation([1, 1, 1], [2, 4, 6])).toBeNull();
    expect(() => variance([1])).toThrow(/at least two/);
    expect(() => covariance([1, 2], [1])).toThrow(/equal length/);
  });

  it('generates deterministic normal samples', () => {
    const rng = seededRandom(42);
    const xs = Array.from({ length: 5000 }, () => sampleNormal(10, 2, rng));
    expect(mean(xs)).toBeCloseTo(10, 1);
    expect(Math.sqrt(variance(xs))).toBeCloseTo(2, 1);
  });
});
