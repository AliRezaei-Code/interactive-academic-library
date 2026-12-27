/**
 * Small, dependency-free numerical linear algebra engine.
 * All routines are deterministic and operate on plain number arrays so they
 * can be shared by widgets, the assessment engine, and unit tests.
 */

export type Vec = number[];
export type Mat = number[][];

export interface Eigen2x2 {
  eigenvalues: { re: number; im: number }[];
  /** Eigenvectors as columns of a 2×2 real matrix, present when eigenvalues are real. */
  eigenvectors: number[][] | null;
  isReal: boolean;
}

export interface SymmetricEigen {
  values: number[];
  /** Matrix whose columns are orthonormal eigenvectors. */
  vectors: number[][];
}

const EPS = 1e-12;

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

export function zeros(rows: number, cols: number): Mat {
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => 0));
}

export function identity(n: number): Mat {
  const I = zeros(n, n);
  for (let i = 0; i < n; i += 1) I[i][i] = 1;
  return I;
}

export function cloneMat(A: Mat): Mat {
  return A.map((row) => [...row]);
}

export function transpose(A: Mat): Mat {
  assert(A.length > 0, 'Cannot transpose an empty matrix');
  const cols = A[0].length;
  A.forEach((row, i) => assert(row.length === cols, `Row ${i} has inconsistent length`));
  return Array.from({ length: cols }, (_, j) => A.map((row) => row[j]));
}

export function dot(u: Vec, v: Vec): number {
  assert(u.length === v.length, `Dot product dimension mismatch: ${u.length} vs ${v.length}`);
  let s = 0;
  for (let i = 0; i < u.length; i += 1) s += u[i] * v[i];
  return s;
}

export function norm(u: Vec): number {
  return Math.sqrt(dot(u, u));
}

export function normalize(u: Vec, tolerance = EPS): Vec {
  const n = norm(u);
  assert(n > tolerance, 'Cannot normalize the zero vector');
  return u.map((x) => x / n);
}

export function add(u: Vec, v: Vec): Vec {
  assert(u.length === v.length, `Vector addition dimension mismatch: ${u.length} vs ${v.length}`);
  return u.map((x, i) => x + v[i]);
}

export function sub(u: Vec, v: Vec): Vec {
  assert(u.length === v.length, `Vector subtraction dimension mismatch: ${u.length} vs ${v.length}`);
  return u.map((x, i) => x - v[i]);
}

export function scaleVec(s: number, u: Vec): Vec {
  return u.map((x) => s * x);
}

export function cross(u: Vec, v: Vec): Vec {
  assert(u.length === 3 && v.length === 3, 'Cross product is defined for 3D vectors');
  return [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
}

export function matVec(A: Mat, x: Vec): Vec {
  assert(A.length > 0, 'Matrix has no rows');
  assert(A[0].length === x.length, `Matrix-vector dimension mismatch: ${A[0].length} vs ${x.length}`);
  return A.map((row) => dot(row, x));
}

export function matMul(A: Mat, B: Mat): Mat {
  assert(A.length > 0 && B.length > 0, 'Cannot multiply empty matrices');
  assert(A[0].length === B.length, `Matrix multiplication dimension mismatch: ${A[0].length} vs ${B.length}`);
  const BT = transpose(B);
  return A.map((row) => BT.map((col) => dot(row, col)));
}

export function matAdd(A: Mat, B: Mat): Mat {
  assert(A.length === B.length && A[0]?.length === B[0]?.length, 'Matrix addition dimension mismatch');
  return A.map((row, i) => row.map((x, j) => x + B[i][j]));
}

export function matScale(A: Mat, s: number): Mat {
  return A.map((row) => row.map((x) => s * x));
}

export function trace(A: Mat): number {
  assert(A.length > 0 && A.length === A[0].length, 'Trace requires a square matrix');
  return A.reduce((s, row, i) => s + row[i], 0);
}

/** Determinant via Gaussian elimination with partial pivoting. */
export function det(A: Mat, tolerance = 1e-12): number {
  assert(A.length > 0, 'Determinant of an empty matrix is undefined');
  const n = A.length;
  assert(A.every((row) => row.length === n), 'Determinant requires a square matrix');
  const M = cloneMat(A);
  let sign = 1;
  for (let k = 0; k < n; k += 1) {
    let pivot = k;
    let best = Math.abs(M[k][k]);
    for (let i = k + 1; i < n; i += 1) {
      if (Math.abs(M[i][k]) > best) {
        best = Math.abs(M[i][k]);
        pivot = i;
      }
    }
    if (best <= tolerance) return 0;
    if (pivot !== k) {
      [M[k], M[pivot]] = [M[pivot], M[k]];
      sign *= -1;
    }
    const p = M[k][k];
    for (let i = k + 1; i < n; i += 1) {
      const f = M[i][k] / p;
      for (let j = k + 1; j < n; j += 1) M[i][j] -= f * M[k][j];
    }
  }
  let d = sign;
  for (let k = 0; k < n; k += 1) d *= M[k][k];
  return d;
}

/** Reduced row echelon form, returning a new matrix and the pivot columns. */
export function rref(A: Mat, tolerance = 1e-10): { rref: Mat; pivots: number[] } {
  assert(A.length > 0, 'RREF of an empty matrix is undefined');
  const rows = A.length;
  const cols = A[0].length;
  const M = cloneMat(A);
  let maxAbs = 0;
  M.forEach((r) => r.forEach((x) => { maxAbs = Math.max(maxAbs, Math.abs(x)); }));
  const tol = tolerance * Math.max(1, maxAbs);
  const pivots: number[] = [];
  let row = 0;
  for (let col = 0; col < cols && row < rows; col += 1) {
    let pivot = row;
    for (let i = row + 1; i < rows; i += 1) {
      if (Math.abs(M[i][col]) > Math.abs(M[pivot][col])) pivot = i;
    }
    if (Math.abs(M[pivot][col]) <= tol) {
      for (let i = row; i < rows; i += 1) M[i][col] = 0;
      continue;
    }
    [M[row], M[pivot]] = [M[pivot], M[row]];
    const p = M[row][col];
    for (let j = 0; j < cols; j += 1) M[row][j] /= p;
    for (let i = 0; i < rows; i += 1) {
      if (i !== row && Math.abs(M[i][col]) > tol) {
        const f = M[i][col];
        for (let j = 0; j < cols; j += 1) M[i][j] -= f * M[row][j];
      }
    }
    pivots.push(col);
    row += 1;
  }
  // Clean tiny floating point dust.
  for (let i = 0; i < rows; i += 1) for (let j = 0; j < cols; j += 1) if (Math.abs(M[i][j]) <= 1e-13) M[i][j] = 0;
  return { rref: M, pivots };
}

export function rank(A: Mat, tolerance = 1e-9): number {
  if (A.length === 0) return 0;
  return rref(A, tolerance).pivots.length;
}

export function isLinearlyIndependent(vectors: Vec[], tolerance = 1e-9): boolean {
  if (vectors.length === 0) return true;
  const A = vectors as Mat; // each vector is a row; row rank equals column rank
  return rank(A, tolerance) === vectors.length;
}

/** Basis for the null space (kernel) of A. */
export function nullspaceBasis(A: Mat, tolerance = 1e-9): Vec[] {
  assert(A.length > 0, 'Null space of an empty matrix is undefined');
  const cols = A[0].length;
  const { rref: R, pivots } = rref(A, tolerance);
  const pivotSet = new Set(pivots);
  const freeCols: number[] = [];
  for (let j = 0; j < cols; j += 1) if (!pivotSet.has(j)) freeCols.push(j);
  return freeCols.map((free) => {
    const v = Array.from({ length: cols }, () => 0);
    v[free] = 1;
    pivots.forEach((pc, r) => { v[pc] = -R[r][free]; });
    return v;
  });
}

export function inverse(A: Mat, tolerance = 1e-10): Mat {
  assert(A.length > 0 && A.length === A[0].length, 'Inverse requires a square matrix');
  const n = A.length;
  const M = A.map((row, i) => [...row, ...identity(n)[i]]);
  for (let col = 0; col < n; col += 1) {
    let pivot = col;
    for (let i = col + 1; i < n; i += 1) if (Math.abs(M[i][col]) > Math.abs(M[pivot][col])) pivot = i;
    assert(Math.abs(M[pivot][col]) > tolerance, 'Matrix is singular; inverse does not exist');
    [M[col], M[pivot]] = [M[pivot], M[col]];
    const p = M[col][col];
    for (let j = 0; j < 2 * n; j += 1) M[col][j] /= p;
    for (let i = 0; i < n; i += 1) {
      if (i !== col) {
        const f = M[i][col];
        for (let j = 0; j < 2 * n; j += 1) M[i][j] -= f * M[col][j];
      }
    }
  }
  return M.map((row) => row.slice(n));
}

export function solve(A: Mat, b: Vec, tolerance = 1e-10): Vec {
  assert(A.length === b.length, 'Linear system dimension mismatch');
  const inv = inverse(A, tolerance);
  return matVec(inv, b);
}

/** Analytic eigenvalues and (when real) eigenvectors of a 2×2 matrix. */
export function eigen2x2(A: Mat): Eigen2x2 {
  assert(A.length === 2 && A[0].length === 2 && A[1].length === 2, 'eigen2x2 expects a 2×2 matrix');
  const [[a, b], [c, d]] = A;
  const tr = a + d;
  const delta = tr * tr - 4 * (a * d - b * c);
  if (delta < -1e-12) {
    const re = tr / 2;
    const im = Math.sqrt(-delta) / 2;
    return { eigenvalues: [{ re, im }, { re, im: -im }], eigenvectors: null, isReal: false };
  }
  const sd = Math.sqrt(Math.max(0, delta));
  const l1 = (tr + sd) / 2;
  const l2 = (tr - sd) / 2;
  const eigvec = (lambda: number): Vec => {
    // (A - λI) v = 0
    const r1 = [a - lambda, b];
    const r2 = [c, d - lambda];
    const n1 = Math.hypot(r1[0], r1[1]);
    const n2 = Math.hypot(r2[0], r2[1]);
    const row = n1 >= n2 ? r1 : r2;
    if (Math.hypot(...row) < 1e-9) {
      // scalar matrix: any basis vector works
      return lambda === l1 && Math.abs(a - l1) < 1e-9 ? [1, 0] : [0, 1];
    }
    const v = [-row[1], row[0]];
    const vn = Math.hypot(v[0], v[1]);
    return [v[0] / vn, v[1] / vn];
  };
  if (Math.abs(sd) <= 1e-9) {
    // Degenerate real eigenvalue. Return one eigenvector direction (and its orthogonal partner only for symmetric).
    const v = eigvec(l1);
    return { eigenvalues: [{ re: l1, im: 0 }, { re: l2, im: 0 }], eigenvectors: [[v[0], -v[1]], [v[1], v[0]]], isReal: true };
  }
  const v1 = eigvec(l1);
  const v2 = eigvec(l2);
  return {
    eigenvalues: [{ re: l1, im: 0 }, { re: l2, im: 0 }],
    eigenvectors: [[v1[0], v2[0]], [v1[1], v2[1]]],
    isReal: true,
  };
}

export function isSymmetric(A: Mat, tolerance = 1e-9): boolean {
  if (A.length === 0 || A.length !== A[0].length) return false;
  for (let i = 0; i < A.length; i += 1) {
    for (let j = i + 1; j < A.length; j += 1) {
      if (Math.abs(A[i][j] - A[j][i]) > tolerance) return false;
    }
  }
  return true;
}

/** Jacobi eigenvalue algorithm for real symmetric matrices. */
export function symmetricEigen(A: Mat, tolerance = 1e-12, maxSweeps = 100): SymmetricEigen {
  assert(A.length > 0 && A.length === A[0].length, 'symmetricEigen requires a square matrix');
  const n = A.length;
  const M = cloneMat(A);
  for (let i = 0; i < n; i += 1) {
    for (let j = i + 1; j < n; j += 1) {
      const avg = (M[i][j] + M[j][i]) / 2;
      M[i][j] = avg;
      M[j][i] = avg;
    }
  }
  const V = identity(n);
  for (let sweep = 0; sweep < maxSweeps; sweep += 1) {
    let off = 0;
    for (let i = 0; i < n; i += 1) for (let j = i + 1; j < n; j += 1) off += M[i][j] * M[i][j];
    if (Math.sqrt(off) <= tolerance) break;
    for (let p = 0; p < n - 1; p += 1) {
      for (let q = p + 1; q < n; q += 1) {
        if (Math.abs(M[p][q]) <= 1e-15) continue;
        const theta = (M[q][q] - M[p][p]) / (2 * M[p][q]);
        const t = Math.sign(theta || 1) / (Math.abs(theta) + Math.sqrt(theta * theta + 1));
        const c = 1 / Math.sqrt(t * t + 1);
        const s = t * c;
        for (let k = 0; k < n; k += 1) {
          const mkp = M[k][p];
          const mkq = M[k][q];
          M[k][p] = c * mkp - s * mkq;
          M[k][q] = s * mkp + c * mkq;
        }
        for (let k = 0; k < n; k += 1) {
          const mpk = M[p][k];
          const mqk = M[q][k];
          M[p][k] = c * mpk - s * mqk;
          M[q][k] = s * mpk + c * mqk;
        }
        for (let k = 0; k < n; k += 1) {
          const vkp = V[k][p];
          const vkq = V[k][q];
          V[k][p] = c * vkp - s * vkq;
          V[k][q] = s * vkp + c * vkq;
        }
      }
    }
  }
  const values = Array.from({ length: n }, (_, i) => M[i][i]);
  // Sort descending, keep eigenvector columns aligned.
  const order = values.map((v, i) => ({ v, i })).sort((x, y) => y.v - x.v);
  const sortedValues = order.map((o) => Math.abs(o.v) < 1e-13 ? 0 : o.v);
  const sortedVectors = Array.from({ length: n }, (_, r) => order.map((o) => V[r][o.i]));
  return { values: sortedValues, vectors: sortedVectors };
}

/** Singular values of a small matrix via the symmetric eigenproblem for AᵀA. */
export function singularValues(A: Mat): number[] {
  assert(A.length > 0, 'Cannot compute singular values of an empty matrix');
  const AtA = matMul(transpose(A), A);
  const { values } = symmetricEigen(AtA);
  return values.map((v) => Math.sqrt(Math.max(0, v))).sort((a, b) => b - a);
}

export function gramSchmidt(vectors: Vec[], tolerance = 1e-9): Vec[] {
  const basis: Vec[] = [];
  for (const v of vectors) {
    let w = [...v];
    for (const u of basis) {
      const proj = dot(w, u);
      w = w.map((x, i) => x - proj * u[i]);
    }
    const n = norm(w);
    if (n > tolerance) basis.push(w.map((x) => x / n));
  }
  return basis;
}

export function projectionMatrixOnto(u: Vec): Mat {
  const un = normalize(u);
  return un.map((a) => un.map((b) => a * b));
}

/** Fit parameters: quadratic minimum etc. utilities live here to keep widgets thin. */
export function eigenvaluesOf(A: Mat): { re: number; im: number }[] {
  assert(A.length > 0 && A.length === A[0].length, 'eigenvaluesOf requires a square matrix');
  const n = A.length;
  if (n === 1) return [{ re: A[0][0], im: 0 }];
  if (n === 2) return eigen2x2(A).eigenvalues;
  if (isSymmetric(A)) return symmetricEigen(A).values.map((v) => ({ re: v, im: 0 }));
  throw new Error('Numerical eigenvalues are implemented for 2×2 matrices and symmetric matrices of any size');
}
