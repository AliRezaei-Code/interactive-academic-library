import { describe, expect, it } from 'vitest';
import {
  add, cross, det, dot, eigen2x2, eigenvaluesOf, gramSchmidt, identity, inverse, isLinearlyIndependent,
  matMul, matVec, norm, normalize, nullspaceBasis, rank, rref, singularValues, solve, symmetricEigen, transpose,
} from '../../src/engine/mathematics/linalg';

const close = (a: number, b: number, eps = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(eps);

describe('vector operations', () => {
  it('computes dot products, norms and cross products', () => {
    expect(dot([1, 2, 3], [4, 5, 6])).toBe(32);
    expect(norm([3, 4])).toBe(5);
    expect(cross([1, 0, 0], [0, 1, 0])).toEqual([0, 0, 1]);
    expect(add([1, 2], [3, 4])).toEqual([4, 6]);
  });

  it('rejects mismatched dimensions and normalizing the zero vector', () => {
    expect(() => dot([1, 2], [1, 2, 3])).toThrow(/dimension mismatch/i);
    expect(() => normalize([0, 0, 0])).toThrow(/zero vector/i);
  });
});

describe('matrix operations', () => {
  it('multiplies matrices and vectors', () => {
    const A = [[1, 2], [3, 4]];
    const B = [[5, 6], [7, 8]];
    expect(matMul(A, B)).toEqual([[19, 22], [43, 50]]);
    expect(matVec(A, [1, 1])).toEqual([3, 7]);
    expect(transpose(A)).toEqual([[1, 3], [2, 4]]);
  });

  it('computes determinants including singular and larger matrices', () => {
    close(det([[1, 2], [3, 4]]), -2);
    close(det(identity(4)), 1);
    expect(det([[1, 2], [2, 4]])).toBe(0);
    close(det([[6, 1, 1], [4, -2, 5], [2, 8, 7]]), -306);
    expect(() => det([[1, 2, 3], [4, 5, 6]])).toThrow(/square/i);
  });

  it('computes RREF, rank and null space', () => {
    const A = [[1, 2, 3], [2, 4, 6], [1, 1, 1]];
    expect(rank(A)).toBe(2);
    const { rref: R } = rref(A);
    expect(R[2]).toEqual([0, 0, 0]);
    const ns = nullspaceBasis([[1, 2, 3], [2, 4, 6], [1, 1, 1]]);
    expect(ns).toHaveLength(1);
    expect(rank(A)).toBeLessThan(3);
    // A * null vector = 0
    const v = ns[0];
    A.forEach((row) => close(dot(row, v), 0, 1e-9));
  });

  it('identifies linear dependence and independence', () => {
    expect(isLinearlyIndependent([[1, 0], [0, 1]])).toBe(true);
    expect(isLinearlyIndependent([[1, 2], [2, 4]])).toBe(false);
    expect(isLinearlyIndependent([[0, 0]])).toBe(false);
    expect(isLinearlyIndependent([])).toBe(true);
  });

  it('inverts and solves non-singular systems; rejects singular ones', () => {
    const A = [[4, 7], [2, 6]];
    const inv = inverse(A);
    const prod = matMul(A, inv);
    close(prod[0][0], 1); close(prod[0][1], 0); close(prod[1][0], 0); close(prod[1][1], 1);
    const x = solve([[2, 1], [1, 3]], [5, 10]);
    close(x[0], 1); close(x[1], 3);
    expect(() => inverse([[1, 2], [2, 4]])).toThrow(/singular/i);
  });

  it('computes Gram-Schmidt orthonormal bases', () => {
    const basis = gramSchmidt([[1, 1], [1, 0]]);
    expect(basis).toHaveLength(2);
    expect(dot(basis[0], basis[1])).toBeCloseTo(0, 10);
    close(norm(basis[0]), 1);
    // Zero vector contributes nothing.
    expect(gramSchmidt([[0, 0], [1, 0]])).toHaveLength(1);
  });
});

describe('eigenvalues and singular values', () => {
  it('solves symmetric 2×2 eigenproblems (rotation / shear-like)', () => {
    const A = [[2, 1], [1, 2]];
    const { eigenvalues, eigenvectors, isReal } = eigen2x2(A);
    expect(isReal).toBe(true);
    close(eigenvalues[0].re, 3);
    close(eigenvalues[1].re, 1);
    const vecs = eigenvectors!;
    // columns are eigenvectors
    const v1 = [vecs[0][0], vecs[1][0]];
    const v2 = [vecs[0][1], vecs[1][1]];
    close(Math.abs(v1[0]) - Math.abs(v1[1]), 0);
    close(Math.abs(v2[0]) - Math.abs(v2[1]), 0);
    close(norm(v1), 1); close(norm(v2), 1);
  });

  it('reports complex eigenvalues for a rotation', () => {
    const { isReal, eigenvalues } = eigen2x2([[0, -1], [1, 0]]);
    expect(isReal).toBe(false);
    close(eigenvalues[0].re, 0);
    close(eigenvalues[0].im, 1);
  });

  it('handles the zero matrix (degenerate eigenspace)', () => {
    const { eigenvalues, isReal } = eigen2x2([[0, 0], [0, 0]]);
    expect(isReal).toBe(true);
    close(eigenvalues[0].re, 0);
    close(eigenvalues[1].re, 0);
  });

  it('diagonalizes symmetric matrices via Jacobi', () => {
    const A = [[4, 1, 2], [1, 3, 0], [2, 0, 5]];
    const { values, vectors } = symmetricEigen(A);
    values.forEach((lam, c) => {
      // Verify Av = λv for the eigenvector in column c.
      const v = [vectors[0][c], vectors[1][c], vectors[2][c]];
      const Av = A.map((row) => dot(row, v));
      Av.forEach((x, i) => close(x, lam * v[i], 1e-8));
    });
    const sum = values.reduce((a, b) => a + b, 0);
    close(sum, 12, 1e-8);
  });

  it('computes singular values and rank collapse', () => {
    const sv = singularValues([[3, 0], [0, -4]]);
    close(sv[0], 4); close(sv[1], 3);
    const collapsed = singularValues([[1, 2], [2, 4]]);
    close(collapsed[0], 5, 1e-8);
    close(collapsed[1], 0, 1e-8);
  });

  it('computes eigenvalues for 2×2 and symmetric 3×3; rejects unsupported non-symmetric 3×3', () => {
    expect(eigenvaluesOf([[2, 0], [0, 3]])).toHaveLength(2);
    expect(eigenvaluesOf([[2, 1, 0], [1, 2, 0], [0, 0, 5]])).toHaveLength(3);
    expect(() => eigenvaluesOf([[0, 1, 0], [0, 0, 1], [1, 0, 0]])).toThrow(/symmetric/i);
  });
});
