import { c, cAdd, cAbs2, cExp, cMul, cScale, type Complex } from './complex';

export type StateVector = Complex[];
export type Gate2 = [Complex, Complex, Complex, Complex]; // row-major [u00, u01, u10, u11]
export type GateName = 'I' | 'X' | 'Y' | 'Z' | 'H' | 'S' | 'T' | 'Sdg' | 'Tdg';

const invSqrt2 = 1 / Math.SQRT2;

export const GATES: Record<GateName, Gate2> = {
  I: [c(1), c(0), c(0), c(1)],
  X: [c(0), c(1), c(1), c(0)],
  Y: [c(0), c(0, -1), c(0, 1), c(0)],
  Z: [c(1), c(0), c(0), c(-1)],
  H: [c(invSqrt2), c(invSqrt2), c(invSqrt2), c(-invSqrt2)],
  S: [c(1), c(0), c(0), c(0, 1)],
  T: [c(1), c(0), c(0), cExp(c(0, Math.PI / 4))],
  Sdg: [c(1), c(0), c(0), c(0, -1)],
  Tdg: [c(1), c(0), c(0), cExp(c(0, -Math.PI / 4))],
};

export const GATE_LABELS: Record<GateName, string> = {
  I: 'I', X: 'X', Y: 'Y', Z: 'Z', H: 'H', S: 'S', T: 'T', Sdg: 'S†', Tdg: 'T†',
};

export function basisState(n: number, index = 0): StateVector {
  if (!Number.isInteger(n) || n < 1 || n > 5) throw new Error('n must be an integer between 1 and 5');
  if (!Number.isInteger(index) || index < 0 || index >= 2 ** n) throw new Error('Basis index out of range');
  return Array.from({ length: 2 ** n }, (_, i) => (i === index ? c(1) : c(0)));
}

export function normalizeState(state: StateVector): StateVector {
  const n2 = state.reduce((s, a) => s + cAbs2(a), 0);
  if (n2 < 1e-15) throw new Error('Cannot normalize the zero state vector');
  const inv = 1 / Math.sqrt(n2);
  return state.map((a) => cScale(a, inv));
}

/** Single-qubit pure state |ψ⟩ = cos(θ/2)|0⟩ + e^{iφ} sin(θ/2)|1⟩. */
export function qubitState(theta: number, phi: number): StateVector {
  return [c(Math.cos(theta / 2)), cMul(cExp(c(0, phi)), c(Math.sin(theta / 2)))];
}

/** Bloch vector for a single-qubit state. */
export function blochVector(state: StateVector): { x: number; y: number; z: number } {
  if (state.length !== 2) throw new Error('Bloch vector is defined for one qubit');
  const [a, b] = normalizeState(state);
  const ab = cMul({ re: a.re, im: -a.im }, b);
  return { x: 2 * ab.re, y: 2 * ab.im, z: cAbs2(a) - cAbs2(b) };
}

export function probabilities(state: StateVector): number[] {
  const p = state.map(cAbs2);
  const total = p.reduce((a, b) => a + b, 0);
  if (total < 1e-15) return p.map(() => 0);
  return p.map((x) => x / total);
}

export function applyGate(state: StateVector, gate: Gate2 | GateName, target: number, n?: number): StateVector {
  const numQubits = n ?? Math.round(Math.log2(state.length));
  if (2 ** numQubits !== state.length) throw new Error('State length must equal 2^n');
  if (target < 0 || target >= numQubits) throw new Error(`Target qubit ${target} out of range for ${numQubits} qubit(s)`);
  const G = typeof gate === 'string' ? GATES[gate] : gate;
  const mask = 1 << (numQubits - 1 - target);
  const out = [...state];
  for (let i = 0; i < state.length; i += 1) {
    if ((i & mask) !== 0) continue;
    const j = i | mask;
    const a0 = state[i];
    const a1 = state[j];
    out[i] = cAdd(cMul(G[0], a0), cMul(G[1], a1));
    out[j] = cAdd(cMul(G[2], a0), cMul(G[3], a1));
  }
  return out;
}

export function cnot(state: StateVector, control: number, target: number, n?: number): StateVector {
  const numQubits = n ?? Math.round(Math.log2(state.length));
  if (2 ** numQubits !== state.length) throw new Error('State length must equal 2^n');
  if (control === target) throw new Error('Control and target qubits must differ');
  if ([control, target].some((q) => q < 0 || q >= numQubits)) throw new Error('Qubit index out of range');
  const cm = 1 << (numQubits - 1 - control);
  const tm = 1 << (numQubits - 1 - target);
  const out = [...state];
  for (let i = 0; i < state.length; i += 1) {
    if ((i & cm) !== 0 && (i & tm) === 0) {
      const j = i | tm;
      out[i] = state[j];
      out[j] = state[i];
    }
  }
  return out;
}

/** Controlled phase gate between two qubits (symmetric, phase on |11⟩). */
export function cz(state: StateVector, a: number, b: number, n?: number): StateVector {
  const numQubits = n ?? Math.round(Math.log2(state.length));
  if (a === b) throw new Error('CZ needs two distinct qubits');
  const am = 1 << (numQubits - 1 - a);
  const bm = 1 << (numQubits - 1 - b);
  return state.map((amp, i) => ((i & am) !== 0 && (i & bm) !== 0 ? cScale(amp, -1) : amp));
}

export function tensor(a: StateVector, b: StateVector): StateVector {
  const out: StateVector = [];
  for (const x of a) for (const y of b) out.push(cMul(x, y));
  return out;
}

export interface GateOperation {
  gate?: GateName;
  target: number;
  control?: number;
}

/** Apply a list of operations to |0...0⟩. */
export function simulateCircuit(numQubits: number, ops: GateOperation[]): StateVector {
  let state = basisState(numQubits, 0);
  for (const op of ops) {
    if (op.control !== undefined) {
      state = cnot(state, op.control, op.target, numQubits);
    } else if (op.gate) {
      state = applyGate(state, op.gate, op.target, numQubits);
    }
  }
  return state;
}

export function bellState(kind: 'phi+' | 'phi-' | 'psi+' | 'psi-' = 'phi+'): StateVector {
  const base = simulateCircuit(2, [{ gate: 'H', target: 0 }]);
  let state = cnot(base, 0, 1, 2);
  if (kind === 'phi-') state = applyGate(state, 'Z', 0, 2);
  if (kind === 'psi+') state = applyGate(state, 'X', 0, 2);
  if (kind === 'psi-') {
    state = applyGate(state, 'X', 0, 2);
    state = applyGate(state, 'Z', 0, 2);
  }
  return state;
}

export function basisLabel(index: number, n: number): string {
  return `|${index.toString(2).padStart(n, '0')}⟩`;
}

export const GATE_INFO: Record<GateName, { name: string; matrix: string; action: string }> = {
  I: { name: 'Identity', matrix: '\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}', action: 'Leaves the qubit unchanged.' },
  X: { name: 'Pauli-X (bit flip)', matrix: '\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}', action: 'Swaps |0⟩ and |1⟩. The quantum analogue of NOT.' },
  Y: { name: 'Pauli-Y', matrix: '\\begin{pmatrix}0&-i\\\\i&0\\end{pmatrix}', action: 'Bit flip plus a relative phase; rotates the Bloch sphere about y.' },
  Z: { name: 'Pauli-Z (phase flip)', matrix: '\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}', action: 'Leaves |0⟩ fixed and maps |1⟩ to −|1⟩.' },
  H: { name: 'Hadamard', matrix: '\\frac{1}{\\sqrt2}\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}', action: 'Creates an equal superposition from a basis state.' },
  S: { name: 'Phase (√Z)', matrix: '\\begin{pmatrix}1&0\\\\0&i\\end{pmatrix}', action: 'Adds a 90° relative phase; S² = Z.' },
  T: { name: 'T gate (π/8)', matrix: '\\begin{pmatrix}1&0\\\\0&e^{i\\pi/4}\\end{pmatrix}', action: 'Adds a 45° relative phase; T² = S.' },
  Sdg: { name: 'S†', matrix: '\\begin{pmatrix}1&0\\\\0&-i\\end{pmatrix}', action: 'Inverse of S.' },
  Tdg: { name: 'T†', matrix: '\\begin{pmatrix}1&0\\\\0&e^{-i\\pi/4}\\end{pmatrix}', action: 'Inverse of T.' },
};
