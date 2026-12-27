export type ScalarFn = (x: number) => number;
export type VectorFn = (x: number[]) => number;
export type Vec = number[];

export function centralDifference(f: ScalarFn, x: number, h = 1e-5): number {
  return (f(x + h) - f(x - h)) / (2 * h);
}

export function secondDerivative(f: ScalarFn, x: number, h = 1e-4): number {
  return (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
}

export function gradient(f: VectorFn, x: Vec, h = 1e-5): Vec {
  return x.map((xi, i) => {
    const plus = [...x];
    const minus = [...x];
    plus[i] = xi + h;
    minus[i] = xi - h;
    return (f(plus) - f(minus)) / (2 * h);
  });
}

export function hessian(f: VectorFn, x: Vec, h = 1e-4): number[][] {
  const n = x.length;
  const H = Array.from({ length: n }, () => Array.from({ length: n }, () => 0));
  const f0 = f(x);
  for (let i = 0; i < n; i += 1) {
    for (let j = i; j < n; j += 1) {
      if (i === j) {
        const plus = [...x];
        const minus = [...x];
        plus[i] += h;
        minus[i] -= h;
        H[i][i] = (f(plus) - 2 * f0 + f(minus)) / (h * h);
      } else {
        const pp = [...x]; pp[i] += h; pp[j] += h;
        const pm = [...x]; pm[i] += h; pm[j] -= h;
        const mp = [...x]; mp[i] -= h; mp[j] += h;
        const mm = [...x]; mm[i] -= h; mm[j] -= h;
        const val = (f(pp) - f(pm) - f(mp) + f(mm)) / (4 * h * h);
        H[i][j] = val;
        H[j][i] = val;
      }
    }
  }
  return H;
}

/** Composite Simpson integration. n is rounded up to an even integer >= 2. */
export function simpson(f: ScalarFn, a: number, b: number, n = 1000): number {
  if (!Number.isFinite(a) || !Number.isFinite(b)) throw new Error('Integration bounds must be finite');
  if (b === a) return 0;
  const sign = b < a ? -1 : 1;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const N = Math.max(2, n % 2 === 0 ? n : n + 1);
  const h = (hi - lo) / N;
  let sum = f(lo) + f(hi);
  for (let i = 1; i < N; i += 1) sum += (i % 2 === 0 ? 2 : 4) * f(lo + i * h);
  return (sign * h * sum) / 3;
}

export interface GradientDescentOptions {
  f: VectorFn;
  grad?: (x: Vec) => Vec;
  x0: Vec;
  learningRate: number;
  steps: number;
  tolerance?: number;
}

export interface GradientDescentResult {
  history: { x: Vec; f: number }[];
  converged: boolean;
}

export function gradientDescent(opts: GradientDescentOptions): GradientDescentResult {
  const { f, x0, learningRate, steps } = opts;
  const grad = opts.grad ?? ((x: Vec) => gradient(f, x));
  const tolerance = opts.tolerance ?? 1e-8;
  let x = [...x0];
  const history: { x: Vec; f: number }[] = [{ x: [...x], f: f(x) }];
  let converged = false;
  for (let k = 0; k < steps; k += 1) {
    const g = grad(x);
    if (Math.hypot(...g) < tolerance) {
      converged = true;
      break;
    }
    x = x.map((xi, i) => xi - learningRate * g[i]);
    if (!x.every(Number.isFinite)) break;
    const fx = f(x);
    if (!Number.isFinite(fx)) break;
    history.push({ x: [...x], f: fx });
    if (Math.hypot(...g) < tolerance) {
      converged = true;
      break;
    }
  }
  return { history, converged };
}

export function newtonStep2D(f: (x: Vec) => number, x: Vec): Vec {
  const g = gradient(f, x);
  const H = hessian(f, x);
  const detH = H[0][0] * H[1][1] - H[0][1] * H[1][0];
  if (Math.abs(detH) < 1e-10) throw new Error('Hessian is singular; Newton step is undefined');
  const dx = -(H[1][1] * g[0] - H[0][1] * g[1]) / detH;
  const dy = -(-H[1][0] * g[0] + H[0][0] * g[1]) / detH;
  return [x[0] + dx, x[1] + dy];
}
