import { describe, expect, it } from 'vitest';
import { centralDifference, gradient, gradientDescent, hessian, newtonStep2D, secondDerivative, simpson } from '../../src/engine/mathematics/calculus';
import {
  applyGate, basisState, bellState, blochVector, blochVector as bloch, cnot, GATES, normalizeState, probabilities,
  qubitState, simulateCircuit, tensor,
} from '../../src/engine/mathematics/quantum';
import { cAbs2, cAdd, cMul, cToString } from '../../src/engine/mathematics/complex';
import { checkMatrix, checkNumeric, parseMatrixInput, parseNumber } from '../../src/engine/assessment/validate';

describe('calculus', () => {
  it('differentiates numerically', () => {
    expect(centralDifference((x) => x * x, 3)).toBeCloseTo(6, 6);
    expect(secondDerivative((x) => x * x * x, 2)).toBeCloseTo(12, 4);
    expect(gradient((v) => v[0] ** 2 + 3 * v[1] ** 2, [2, 1])[0]).toBeCloseTo(4, 5);
    expect(gradient((v) => v[0] ** 2 + 3 * v[1] ** 2, [2, 1])[1]).toBeCloseTo(6, 5);
  });

  it('integrates with Simpson’s rule', () => {
    expect(simpson(Math.sin, 0, Math.PI, 200)).toBeCloseTo(2, 8);
    expect(simpson((x) => x * x, 0, 3, 100)).toBeCloseTo(9, 8);
    expect(simpson((x) => x, 0, 1, 3)).toBeCloseTo(0.5, 8);
    expect(() => simpson((x) => x, -Infinity, 1)).toThrow(/finite/);
  });

  it('computes Hessians and Newton steps', () => {
    const f = (v: number[]) => v[0] ** 2 + v[1] ** 2;
    const H = hessian(f, [1, 2]);
    expect(H[0][0]).toBeCloseTo(2, 3);
    expect(H[1][1]).toBeCloseTo(2, 3);
    expect(H[0][1]).toBeCloseTo(0, 5);
    const next = newtonStep2D((v) => v[0] ** 2 + 3 * v[1] ** 2, [4, 2]);
    expect(next[0]).toBeCloseTo(0, 5);
    expect(next[1]).toBeCloseTo(0, 5);
  });

  it('converges in gradient descent and detects divergence', () => {
    const result = gradientDescent({
      f: (v) => (v[0] - 1) ** 2 + (v[1] + 2) ** 2,
      x0: [5, 5],
      learningRate: 0.1,
      steps: 200,
    });
    expect(result.converged).toBe(true);
    const last = result.history[result.history.length - 1];
    expect(last.x[0]).toBeCloseTo(1, 4);
    expect(last.x[1]).toBeCloseTo(-2, 4);
    const explodes = gradientDescent({ f: (v) => v[0] ** 2, x0: [1], learningRate: 1.1, steps: 20 });
    expect(explodes.converged).toBe(false);
  });
});

describe('complex numbers', () => {
  it('multiplies and computes modulus', () => {
    const z = cMul({ re: 0, im: 1 }, { re: 0, im: 1 });
    expect(z.re).toBeCloseTo(-1);
    expect(z.im).toBeCloseTo(0);
    expect(cAbs2(cAdd({ re: 1, im: 0 }, { re: 0, im: 1 }))).toBeCloseTo(2);
    expect(cToString({ re: 1, im: 2 })).toContain('+');
  });
});

describe('quantum states and gates', () => {
  it('constructs single-qubit states on the Bloch sphere', () => {
    const zero = basisState(1, 0);
    const b0 = bloch(zero);
    expect(b0.x).toBeCloseTo(0); expect(b0.y).toBeCloseTo(0); expect(b0.z).toBeCloseTo(1);
    const plus = applyGate(zero, 'H', 0);
    const bp = bloch(plus);
    expect(bp.x).toBeCloseTo(1); expect(bp.y).toBeCloseTo(0); expect(bp.z).toBeCloseTo(0);
    const yState = qubitState(Math.PI / 2, Math.PI / 2);
    expect(blochVector(yState).y).toBeCloseTo(1);
  });

  it('applies Pauli and phase gates correctly', () => {
    const one = applyGate(basisState(1, 0), 'X', 0);
    expect(probabilities(one)).toEqual([0, 1]);
    const minus = applyGate(applyGate(basisState(1, 0), 'H', 0), 'Z', 0);
    expect(probabilities(minus)[0]).toBeCloseTo(0.5);
    expect(blochVector(minus).x).toBeCloseTo(-1);
    const s2 = applyGate(applyGate(basisState(1, 0), 'H', 0), 'S', 0);
    expect(blochVector(s2).y).toBeCloseTo(1);
    const tt = applyGate(applyGate(basisState(1, 0), 'H', 0), 'T', 0);
    expect(blochVector(tt).x).toBeCloseTo(Math.SQRT1_2);
    expect(blochVector(tt).y).toBeCloseTo(Math.SQRT1_2);
  });

  it('creates maximally entangled Bell states with H and CNOT', () => {
    const phiPlus = bellState('phi+');
    const p = probabilities(phiPlus);
    expect(p[0]).toBeCloseTo(0.5);
    expect(p[1]).toBeCloseTo(0);
    expect(p[2]).toBeCloseTo(0);
    expect(p[3]).toBeCloseTo(0.5);
    expect(Math.abs(phiPlus[0].im)).toBeCloseTo(0);
    const circuit = simulateCircuit(2, [{ gate: 'H', target: 0 }, { control: 0, target: 1 }]);
    expect(probabilities(circuit)[3]).toBeCloseTo(0.5);
  });

  it('applies CNOT to arbitrary targets and handles multi-qubit tensor products', () => {
    const zeroZero = tensor(basisState(1, 0), basisState(1, 0));
    const oneZero = applyGate(zeroZero, 'X', 0, 2);
    const flipped = cnot(oneZero, 0, 1, 2);
    expect(probabilities(flipped)).toEqual([0, 0, 0, 1]);
    const state = applyGate(basisState(3, 0), 'X', 2, 3);
    expect(probabilities(state)[1]).toBeCloseTo(1);
    expect(() => applyGate(basisState(2, 0), 'H', 4, 2)).toThrow(/out of range/);
    expect(() => cnot(basisState(2, 0), 0, 0, 2)).toThrow(/differ/);
    expect(probabilities(GATES.Y.length ? basisState(1, 0) : [])).toEqual([1, 0]);
  });

  it('rejects invalid normalization and inputs', () => {
    expect(() => normalizeState([{ re: 0, im: 0 }, { re: 0, im: 0 }])).toThrow(/zero state/i);
    expect(() => basisState(0, 0)).toThrow(/between 1 and 5/);
    expect(() => basisState(2, 5)).toThrow(/out of range/);
    expect(probabilities(normalizeState([{ re: 1, im: 0 }, { re: 1, im: 0 }]))).toEqual([0.5, 0.5]);
  });
});

describe('assessment validation', () => {
  it('validates numeric answers with tolerance', () => {
    expect(checkNumeric('4.0', 4, { tolerance: 0.01 }).ok).toBe(true);
    expect(checkNumeric('3.9', 4, { tolerance: 0.01 }).ok).toBe(false);
    expect(checkNumeric('3/4', 0.75).ok).toBe(true);
    expect(checkNumeric('', 1).ok).toBe(false);
    expect(checkNumeric('abc', 1).ok).toBe(false);
    expect(checkNumeric('1/0', 1).ok).toBe(false);
    expect(checkNumeric('1e3', 1000).ok).toBe(true);
    expect(checkNumeric('1.4', 1, { tolerance: 0.5 }).ok).toBe(true);
    expect(checkNumeric('2', 1, { tolerance: 0.5 }).ok).toBe(false);
    expect(() => parseNumber('NaN')).toThrow();
    expect(parseNumber('−2.5')).toBe(-2.5);
  });

  it('parses and checks matrices in several formats', () => {
    expect(parseMatrixInput('1 2; 3 4')).toEqual([[1, 2], [3, 4]]);
    expect(parseMatrixInput('1,2\n3,4')).toEqual([[1, 2], [3, 4]]);
    expect(parseMatrixInput('[[1,2],[3,4]]')).toEqual([[1, 2], [3, 4]]);
    expect(() => parseMatrixInput('1 2; 3')).toThrow(/expected 2/);
    expect(() => parseMatrixInput('')).toThrow(/Enter matrix/);
    expect(() => parseMatrixInput('1 two; 3 4')).toThrow(/not a valid number/);
    expect(checkMatrix('1 0; 0 1', [[1, 0], [0, 1]]).ok).toBe(true);
    expect(checkMatrix('1 0; 0 2', [[1, 0], [0, 1]]).ok).toBe(false);
    expect(checkMatrix('1 0 0; 0 1 0', [[1, 0], [0, 1]]).error).toMatch(/Expected a 2×2/);
  });
});
