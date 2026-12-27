import { useMemo, useRef, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import { Segmented, Stat, WidgetFrame } from '../ui/Controls';
import { Tex } from '../mathematics/Tex';
import { basisLabel, probabilities, simulateCircuit, type GateName, type GateOperation, type StateVector } from '../../engine/mathematics/quantum';
import { cAbs2, cToString } from '../../engine/mathematics/complex';

interface Op { id: number; gate?: GateName; target: number; control?: number }

const SINGLE_GATES: GateName[] = ['H', 'X', 'Y', 'Z', 'S', 'T'];

function opsToCircuit(ops: Op[]): GateOperation[] {
  return ops.map((o) => (o.control !== undefined ? { control: o.control, target: o.target } : { gate: o.gate, target: o.target }));
}

/** Purity of qubit q's reduced state; < 1 indicates entanglement with other qubits. */
function reducedPurity(state: StateVector, n: number, q: number): number {
  const mask = 1 << (n - 1 - q);
  let sum0 = 0; let sum1 = 0; let crossRe = 0; let crossIm = 0;
  for (let i = 0; i < state.length; i += 1) {
    if (i & mask) continue;
    const j = i | mask;
    const a = state[i]; const b = state[j];
    sum0 += cAbs2(a); sum1 += cAbs2(b);
    crossRe += a.re * b.re + a.im * b.im;
    crossIm += a.re * b.im - a.im * b.re;
  }
  return sum0 * sum0 + sum1 * sum1 + 2 * (crossRe * crossRe + crossIm * crossIm);
}

export function QuantumCircuitLab({ title = 'Quantum circuit composer & statevector simulator', subtitle }: { title?: string; subtitle?: string }) {
  const [n, setN] = useState<2 | 3>(2);
  const [ops, setOps] = useState<Op[]>([]);
  const [target, setTarget] = useState(0);
  const [control, setControl] = useState(0);
  const [cnotTarget, setCnotTarget] = useState(1);
  const idRef = useRef(1);

  const reset = () => { setN(2); setOps([]); setTarget(0); setControl(0); setCnotTarget(1); };

  const state = useMemo(() => simulateCircuit(n, opsToCircuit(ops)), [n, ops]);
  const probs = probabilities(state);
  const purities = useMemo(() => Array.from({ length: n }, (_, q) => reducedPurity(state, n, q)), [state, n]);
  const entangled = purities.some((p) => p < 1 - 1e-6);

  const addGate = (gate: GateName) => {
    if (target >= n) return;
    setOps((prev) => [...prev, { id: idRef.current++, gate, target }]);
  };
  const addCnot = () => {
    const safeTarget = cnotTarget >= n ? (control === 0 ? 1 : 0) : cnotTarget;
    if (control === safeTarget || control >= n || safeTarget >= n) return;
    setOps((prev) => [...prev, { id: idRef.current++, control, target: safeTarget }]);
  };
  const removeOp = (id: number) => setOps((prev) => prev.filter((o) => o.id !== id));
  const bell = () => {
    setN(2); setTarget(0); setControl(0); setCnotTarget(1);
    setOps([{ id: idRef.current++, gate: 'H', target: 0 }, { id: idRef.current++, control: 0, target: 1 }]);
  };
  const ghz = () => {
    setN(3); setTarget(0); setControl(0); setCnotTarget(1);
    setOps([
      { id: idRef.current++, gate: 'H', target: 0 },
      { id: idRef.current++, control: 0, target: 1 },
      { id: idRef.current++, control: 1, target: 2 },
    ]);
  };
  const changeN = (next: 2 | 3) => {
    setN(next);
    setOps((prev) => prev.map((o) => ({ ...o, target: Math.min(o.target, next - 1), control: o.control !== undefined ? Math.min(o.control, next - 1) : undefined })).filter((o) => o.control === undefined || o.control !== o.target));
    setTarget((t) => Math.min(t, next - 1));
    setControl((c) => Math.min(c, next - 1));
    setCnotTarget((t) => Math.min(t, next - 1));
  };

  const rows = 34;
  const topOutcome = probs.map((p, i) => ({ p, i })).sort((a, b) => b.p - a.p)[0];

  return (
    <WidgetFrame
      kicker="Interactive lab · quantum circuits"
      title={title}
      subtitle={subtitle ?? 'Build a circuit gate by gate. The table shows the exact statevector amplitudes and measurement probabilities computed by the engine.'}
      onReset={reset}
      actions={
        <div className="preset-row">
          <button type="button" className="preset-btn" onClick={bell}>Bell state</button>
          <button type="button" className="preset-btn" onClick={ghz}>GHZ state</button>
          <button type="button" className="preset-btn" onClick={() => setOps([])}>Clear circuit</button>
        </div>
      }
    >
      <div className="qc-layout">
        <div style={{ display: 'grid', gap: 12 }}>
          <div className="qc-wires" aria-label="Circuit diagram">
            <div style={{ display: 'flex', gap: 0, overflowX: 'auto', paddingBottom: 2 }}>
              <div className="qc-wire-label" style={{ display: 'flex', flexDirection: 'column', height: rows * n, width: 34, flex: 'none' }}>
                {Array.from({ length: n }).map((_, q) => (
                  <span key={q} style={{ height: rows, display: 'flex', alignItems: 'center', color: 'var(--ink)', fontWeight: 600 }}>q{q}</span>
                ))}
              </div>
              {ops.length === 0 ? (
                <div style={{ height: rows * n, display: 'flex', alignItems: 'center', paddingLeft: 10, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--faint)' }}>
                  |0…0⟩ — add gates from the palette →
                </div>
              ) : null}
              {ops.map((op, col) => {
                const isCnot = op.control !== undefined;
                const minRow = isCnot ? Math.min(op.control!, op.target) : op.target;
                const maxRow = isCnot ? Math.max(op.control!, op.target) : op.target;
                return (
                  <div key={op.id} style={{ position: 'relative', width: 48, height: rows * n, flex: 'none' }}>
                    {/* wires */}
                    {Array.from({ length: n }).map((_, r) => (
                      <div key={r} style={{ position: 'absolute', left: 0, right: 0, top: r * rows + rows / 2, height: 1, background: 'var(--line-strong)' }} />
                    ))}
                    {isCnot ? (
                      <>
                        <div style={{ position: 'absolute', left: '50%', top: minRow * rows + rows / 2, height: (maxRow - minRow) * rows, width: 1.5, background: 'var(--viz-blue)', transform: 'translateX(-50%)' }} />
                        <div style={{ position: 'absolute', left: '50%', top: op.control! * rows + rows / 2 - 4.5, width: 9, height: 9, borderRadius: '50%', background: 'var(--viz-blue)', transform: 'translateX(-50%)' }} title={`Control q${op.control}`} />
                        <div className="qc-gate-chip" style={{ position: 'absolute', left: '50%', top: op.target * rows + rows / 2 - 13, transform: 'translateX(-50%)', borderColor: 'var(--viz-blue)', color: 'var(--viz-blue)', minWidth: 26, padding: 0 }} title={`Toggle q${op.target}`}>⊕</div>
                      </>
                    ) : (
                      <div className="qc-gate-chip" style={{ position: 'absolute', left: '50%', top: op.target * rows + rows / 2 - 13, transform: 'translateX(-50%)' }} title={`${op.gate} on q${op.target}`}>{op.gate}</div>
                    )}
                    <div style={{ position: 'absolute', left: '50%', top: 2, transform: 'translateX(-50%)', fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--faint)' }}>{col + 1}</div>
                    <button type="button" onClick={() => removeOp(op.id)} title="Remove this gate" aria-label={`Remove gate in step ${col + 1}`} style={{ position: 'absolute', right: 1, top: -2, border: 0, background: 'transparent', color: 'var(--faint)', padding: 1 }}><X size={10} /></button>
                  </div>
                );
              })}
            </div>
            <div className="viz-caption" style={{ marginTop: 8 }}><span>time flows left → right</span><span>{ops.length} gate{ops.length === 1 ? '' : 's'} · depth {ops.length}</span></div>
          </div>

          <div>
            <div className="eyebrow" style={{ marginBottom: 6 }}>Statevector · amplitudes and probabilities</div>
            <div style={{ overflowX: 'auto', border: '1px solid var(--line)', borderRadius: 2, background: 'var(--surface)' }}>
              <table className="qc-state-table">
                <thead><tr><th>basis</th><th>amplitude α</th><th>probability |α|²</th><th style={{ width: 90 }}>distribution</th></tr></thead>
                <tbody>
                  {state.map((amp, i) => (
                    <tr key={i} className={probs[i] < 1e-9 ? 'amplitude-zero' : ''}>
                      <td>{basisLabel(i, n)}</td>
                      <td>{cToString(amp, 3)}</td>
                      <td>{(probs[i] * 100).toFixed(2)}%</td>
                      <td><div className="qc-prob-bar"><span style={{ width: `${Math.min(100, probs[i] * 100)}%` }} /></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="controls">
          <div className="controls-section">
            <div className="eyebrow">Register size</div>
            <Segmented ariaLabel="Number of qubits" value={String(n)} onChange={(v) => changeN(Number(v) as 2 | 3)} options={[{ value: '2', label: '2 qubits' }, { value: '3', label: '3 qubits' }]} />
          </div>
          <div className="controls-section">
            <div className="eyebrow">Single-qubit gates · click to append</div>
            <div className="seg-row">
              <span className="note-line">target</span>
              <Segmented ariaLabel="Target qubit" value={String(Math.min(target, n - 1))} onChange={(v) => setTarget(Number(v))} options={Array.from({ length: n }, (_, q) => ({ value: String(q), label: `q${q}` }))} />
            </div>
            <div className="qc-palette">
              {SINGLE_GATES.map((g) => (
                <button key={g} type="button" className="preset-btn" onClick={() => addGate(g)} title={`Append ${g} on q${Math.min(target, n - 1)}`}>{g}</button>
              ))}
            </div>
          </div>
          <div className="controls-section">
            <div className="eyebrow">Controlled-NOT</div>
            <div className="seg-row">
              <span className="note-line">control</span>
              <Segmented ariaLabel="CNOT control" value={String(Math.min(control, n - 1))} onChange={(v) => { const c = Number(v); setControl(c); if (c === cnotTarget) setCnotTarget(c === 0 ? 1 : 0); }} options={Array.from({ length: n }, (_, q) => ({ value: String(q), label: `q${q}` }))} />
              <span className="note-line">target</span>
              <Segmented ariaLabel="CNOT target" value={String(Math.min(cnotTarget, n - 1))} onChange={(v) => { const t = Number(v); if (t !== control) setCnotTarget(t); }} options={Array.from({ length: n }, (_, q) => ({ value: String(q), label: `q${q}` }))} />
            </div>
            <button type="button" className="btn sm" onClick={addCnot} disabled={control === cnotTarget}><span style={{ fontFamily: 'var(--font-mono)' }}>CNOT</span> q{control} → q{cnotTarget}</button>
          </div>
          <div className="controls-section">
            <div className="eyebrow">Diagnostics</div>
            <div className="stat-grid">
              <Stat label="Most likely outcome" value={`${basisLabel(topOutcome.i, n)} · ${(topOutcome.p * 100).toFixed(1)}%`} small wide tone="accent" />
              <Stat label="Total probability" value={probs.reduce((a, b) => a + b, 0).toFixed(4)} tone="green" />
              <Stat label="Entanglement" value={entangled ? 'Entangled with rest' : 'Product state'} tone={entangled ? 'accent' : undefined} small />
              <Stat label="Reduced purities" value={purities.map((p, q) => `q${q}: ${p.toFixed(2)}`).join(' · ')} small wide />
            </div>
            <div className="note-line">Purity 1 means a qubit has a definite pure state; less than 1 means it is entangled with the others.</div>
          </div>
          <div className="formula-line">
            <Tex display>{'\\mathrm{CNOT}\\,(H\\otimes I)|00\\rangle = \\frac{|00\\rangle+|11\\rangle}{\\sqrt2}'}</Tex>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}
