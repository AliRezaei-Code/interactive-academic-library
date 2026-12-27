export interface Complex {
  re: number;
  im: number;
}

export const c = (re: number, im = 0): Complex => ({ re, im });
export const cZero: Complex = { re: 0, im: 0 };
export const cOne: Complex = { re: 1, im: 0 };

export function cAdd(a: Complex, b: Complex): Complex {
  return { re: a.re + b.re, im: a.im + b.im };
}
export function cSub(a: Complex, b: Complex): Complex {
  return { re: a.re - b.re, im: a.im - b.im };
}
export function cMul(a: Complex, b: Complex): Complex {
  return { re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re };
}
export function cScale(a: Complex, s: number): Complex {
  return { re: a.re * s, im: a.im * s };
}
export function cConj(a: Complex): Complex {
  return { re: a.re, im: -a.im };
}
export function cAbs2(a: Complex): number {
  return a.re * a.re + a.im * a.im;
}
export function cAbs(a: Complex): number {
  return Math.hypot(a.re, a.im);
}
export function cExp(a: Complex): Complex {
  const r = Math.exp(a.re);
  return { re: r * Math.cos(a.im), im: r * Math.sin(a.im) };
}
export function cNeg(a: Complex): Complex {
  return { re: -a.re, im: -a.im };
}
export function cIsZero(a: Complex, eps = 1e-12): boolean {
  return Math.hypot(a.re, a.im) < eps;
}
export function cToString(a: Complex, digits = 3, eps = 5e-4): string {
  const re = Math.abs(a.re) < eps ? 0 : a.re;
  const im = Math.abs(a.im) < eps ? 0 : a.im;
  if (im === 0) return re.toFixed(digits);
  if (re === 0) return `${im.toFixed(digits)}i`;
  const sign = im >= 0 ? '+' : '−';
  return `${re.toFixed(digits)} ${sign} ${Math.abs(im).toFixed(digits)}i`;
}
