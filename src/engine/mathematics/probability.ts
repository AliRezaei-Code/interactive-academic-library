/** Probability and statistics helpers with explicit parameter validation. */

export class ProbabilityParameterError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ProbabilityParameterError';
  }
}

const SQRT2 = Math.SQRT2;
const SQRT2PI = Math.sqrt(2 * Math.PI);

/** Error function, Abramowitz & Stegun 7.1.26 (max abs error ~1.5e-7). */
export function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  if (ax === 0) return 0;
  if (ax > 6) return sign;
  const t = 1 / (1 + 0.3275911 * ax);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) * Math.exp(-ax * ax);
  return sign * y;
}

function assertFinite(...xs: number[]): void {
  xs.forEach((x) => {
    if (!Number.isFinite(x)) throw new ProbabilityParameterError('Parameters must be finite numbers');
  });
}

export function normalPdf(x: number, mu = 0, sigma = 1): number {
  assertFinite(x, mu, sigma);
  if (sigma <= 0) throw new ProbabilityParameterError('Standard deviation σ must be strictly positive');
  const z = (x - mu) / sigma;
  return Math.exp(-0.5 * z * z) / (sigma * SQRT2PI);
}

export function normalCdf(x: number, mu = 0, sigma = 1): number {
  assertFinite(x, mu, sigma);
  if (sigma <= 0) throw new ProbabilityParameterError('Standard deviation σ must be strictly positive');
  return 0.5 * (1 + erf((x - mu) / (sigma * SQRT2)));
}

export function normalBetween(a: number, b: number, mu = 0, sigma = 1): number {
  if (a > b) return normalBetween(b, a, mu, sigma);
  return normalCdf(b, mu, sigma) - normalCdf(a, mu, sigma);
}

function validateBinomial(n: number, p: number): void {
  assertFinite(n, p);
  if (!Number.isInteger(n) || n < 0) throw new ProbabilityParameterError('n must be a non-negative integer');
  if (p < 0 || p > 1) throw new ProbabilityParameterError('Probability p must lie in [0, 1]');
}

export function binomialPmf(k: number, n: number, p: number): number {
  validateBinomial(n, p);
  if (!Number.isInteger(k) || k < 0 || k > n) return 0;
  if (p === 0) return k === 0 ? 1 : 0;
  if (p === 1) return k === n ? 1 : 0;
  // log-space computation avoids overflow for large n.
  const logChoose = logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1);
  return Math.exp(logChoose + k * Math.log(p) + (n - k) * Math.log(1 - p));
}

export function binomialCdf(k: number, n: number, p: number): number {
  validateBinomial(n, p);
  if (k < 0) return 0;
  if (k >= n) return 1;
  let s = 0;
  for (let j = 0; j <= Math.floor(k); j += 1) s += binomialPmf(j, n, p);
  return Math.min(1, Math.max(0, s));
}

// Lanczos approximation for log Gamma.
function logGamma(z: number): number {
  const g = 7;
  const coef = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  const zz = z - 1;
  let x = coef[0];
  for (let i = 1; i < g + 2; i += 1) x += coef[i] / (zz + i);
  const t = zz + g + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (zz + 0.5) * Math.log(t) - t + Math.log(x);
}

function validatePoisson(lambda: number): void {
  assertFinite(lambda);
  if (lambda < 0) throw new ProbabilityParameterError('Rate λ must be non-negative');
}

export function poissonPmf(k: number, lambda: number): number {
  validatePoisson(lambda);
  if (!Number.isInteger(k) || k < 0) return 0;
  if (lambda === 0) return k === 0 ? 1 : 0;
  return Math.exp(k * Math.log(lambda) - lambda - logGamma(k + 1));
}

export function poissonCdf(k: number, lambda: number): number {
  validatePoisson(lambda);
  if (k < 0) return 0;
  let s = 0;
  for (let j = 0; j <= Math.floor(k); j += 1) s += poissonPmf(j, lambda);
  if (s > 1 - 1e-14) return 1;
  return Math.min(1, Math.max(0, s));
}

export function exponentialPdf(x: number, lambda: number): number {
  assertFinite(x, lambda);
  if (lambda <= 0) throw new ProbabilityParameterError('Rate λ must be strictly positive');
  return x < 0 ? 0 : lambda * Math.exp(-lambda * x);
}

export function exponentialCdf(x: number, lambda: number): number {
  assertFinite(x, lambda);
  if (lambda <= 0) throw new ProbabilityParameterError('Rate λ must be strictly positive');
  return x < 0 ? 0 : 1 - Math.exp(-lambda * x);
}

export interface BayesResult {
  posterior: number;
  pEvidence: number;
  pFalseNeg: number;
  pTrueNeg: number;
}

/** P(A|B) from P(A), P(B|A) and P(B|¬A). Throws if P(B) = 0. */
export function bayes(prior: number, sensitivity: number, falsePositive: number): BayesResult {
  [prior, sensitivity, falsePositive].forEach((p) => {
    assertFinite(p);
    if (p < 0 || p > 1) throw new ProbabilityParameterError('Probabilities must lie in [0, 1]');
  });
  const pEvidence = sensitivity * prior + falsePositive * (1 - prior);
  if (pEvidence <= 0) throw new ProbabilityParameterError('P(B) = 0: the conditioning event has zero probability, so P(A|B) is undefined');
  return {
    posterior: (sensitivity * prior) / pEvidence,
    pEvidence,
    pFalseNeg: 1 - sensitivity,
    pTrueNeg: 1 - falsePositive,
  };
}

export function mean(values: number[]): number {
  if (values.length === 0) throw new ProbabilityParameterError('Mean of an empty sample is undefined');
  return values.reduce((a, b) => a + b, 0) / values.length;
}

export function variance(values: number[], population = false): number {
  if (values.length === 0) throw new ProbabilityParameterError('Variance of an empty sample is undefined');
  if (!population && values.length < 2) throw new ProbabilityParameterError('Sample variance requires at least two observations');
  const m = mean(values);
  const ss = values.reduce((a, b) => a + (b - m) * (b - m), 0);
  return ss / (population ? values.length : values.length - 1);
}

export function expectation(values: number[], probs: number[], tolerance = 1e-6): number {
  if (values.length !== probs.length) throw new ProbabilityParameterError('Values and probabilities must have equal length');
  if (values.length === 0) throw new ProbabilityParameterError('Expectation requires at least one outcome');
  if (probs.some((p) => p < -tolerance)) throw new ProbabilityParameterError('Probabilities cannot be negative');
  const total = probs.reduce((a, b) => a + b, 0);
  if (Math.abs(total - 1) > tolerance) throw new ProbabilityParameterError(`Probabilities must sum to 1 (sum = ${total.toFixed(6)})`);
  return values.reduce((s, v, i) => s + v * probs[i], 0);
}

export function covariance(xs: number[], ys: number[]): number {
  if (xs.length !== ys.length) throw new ProbabilityParameterError('Covariance requires paired samples of equal length');
  if (xs.length < 2) throw new ProbabilityParameterError('Sample covariance requires at least two pairs');
  const mx = mean(xs);
  const my = mean(ys);
  return xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0) / (xs.length - 1);
}

export function correlation(xs: number[], ys: number[]): number | null {
  if (xs.length !== ys.length) throw new ProbabilityParameterError('Correlation requires paired samples of equal length');
  const sx = Math.sqrt(variance(xs));
  const sy = Math.sqrt(variance(ys));
  if (sx === 0 || sy === 0) return null; // undefined when a sample has zero spread
  return covariance(xs, ys) / (sx * sy);
}

/** Deterministic seeded PRNG (mulberry32) for reproducible Monte Carlo demos/tests. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function sampleNormal(mu: number, sigma: number, rng: () => number = Math.random): number {
  // Box-Muller transform
  const u1 = Math.max(rng(), 1e-12);
  const u2 = rng();
  return mu + sigma * Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}
