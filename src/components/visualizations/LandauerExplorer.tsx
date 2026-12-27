import { useMemo, useState } from 'react';
import { Flame, RotateCcw } from 'lucide-react';
import { Segmented, Slider, Stat, WidgetFrame } from '../ui/Controls';
import { Tex } from '../mathematics/Tex';

const KB = 1.380649e-23; // J / K
const LN2 = Math.LN2;

function sci(x: number, digits = 3): string {
  if (x === 0) return '0';
  if (x >= 1e-3 && x < 1e5) return Number(x.toPrecision(digits)).toString();
  const e = Math.floor(Math.log10(Math.abs(x)));
  const m = x / 10 ** e;
  return `${m.toFixed(digits - 1)}×10^${e}`;
}

function heatString(joules: number): string {
  const aJ = joules * 1e18;
  if (aJ >= 0.01 && aJ < 1e5) return `${Number(aJ.toPrecision(4))} aJ`;
  if (joules >= 1e-12 && joules < 1e-3) return `${Number((joules * 1e15).toPrecision(4))} fJ`;
  return `${sci(joules)} J`;
}

const GATES = [
  { id: 'NOT', label: 'NOT', inputs: 1, outputs: 1, reversible: true, table: [['0 → 1'], ['1 → 0']], note: 'One input, one output, no collisions. Logically reversible.' },
  { id: 'CNOT', label: 'CNOT', inputs: 2, outputs: 2, reversible: true, table: [['00 → 00'], ['01 → 01'], ['10 → 11'], ['11 → 10']], note: 'Copies control and XORs into target. A bijection on two bits; no information is destroyed.' },
  { id: 'AND', label: 'AND', inputs: 2, outputs: 1, reversible: false, table: [['00 → 0'], ['01 → 0'], ['10 → 0'], ['11 → 1']], note: 'Three different inputs map to 0. Output 0 has three preimages, so erasing the input costs log₂3 bits in the worst case and 2 − H(1/4) ≈ 1.19 bits on average for uniform inputs.' },
  { id: 'XOR', label: 'XOR', inputs: 2, outputs: 1, reversible: false, table: [['00 → 0'], ['01 → 1'], ['10 → 1'], ['11 → 0']], note: 'Two inputs map to each output: one bit of information is irreversibly lost.' },
  { id: 'Reset', label: 'RESET', inputs: 1, outputs: 1, reversible: false, table: [['0 → 0'], ['1 → 0']], note: 'Both inputs map to 0. Erasing one unknown bit releases at least k_B T ln 2 of heat.' },
] as const;

type GateId = (typeof GATES)[number]['id'];

export function LandauerExplorer({ title = 'The thermodynamics of erasing a bit', subtitle }: { title?: string; subtitle?: string }) {
  const [temp, setTemp] = useState(300);
  const [logBits, setLogBits] = useState(0); // N = 10^logBits
  const [bits, setBits] = useState<number[]>([]);
  const [erased, setErased] = useState(false);
  const [gateId, setGateId] = useState<GateId>('AND');

  const bitsCount = Math.max(1, Math.round(10 ** logBits));
  const displayed = Math.min(96, bitsCount);
  const effectiveBits = bits.length || displayed;

  const reset = () => { setTemp(300); setLogBits(0); setBits([]); setErased(false); setGateId('AND'); };

  const makeBits = () => {
    const arr = Array.from({ length: displayed }, (_, i) => (i % 2 === 0 ? 0 : 1));
    setBits(arr);
    setErased(false);
  };

  const erase = () => {
    if (bits.length === 0) {
      const arr = Array.from({ length: displayed }, (_, i) => (i % 2 === 0 ? 0 : 1));
      setBits(arr);
      setErased(true);
    } else {
      setErased(true);
    }
  };

  const heatOne = KB * temp * LN2;
  const heatTotal = heatOne * bitsCount;
  const entropyLoss = bitsCount * KB * LN2;
  const gate = GATES.find((g) => g.id === gateId)!;

  const bitView = bits.length > 0 ? bits.map((b) => (erased ? 0 : b)) : Array.from({ length: displayed }, (_, i) => (i % 2 === 0 ? 0 : 1));

  return (
    <WidgetFrame kicker="Interactive lab · physics of information" title={title} subtitle={subtitle ?? 'Erasure is logically irreversible: many possible inputs become one output. The second law prices that lost information at k_B T ln 2 per bit.'} onReset={reset}>
      <div className="widget-grid">
        <div className="controls">
          <Slider label="Environment temperature T" value={temp} min={1} max={400} step={1} unit="K" format={(v) => `${v.toFixed(0)} K`} onChange={setTemp} />
          <div className="preset-row">
            <button type="button" className="preset-btn" onClick={() => setTemp(4.2)}>4.2 K (CMB)</button>
            <button type="button" className="preset-btn" onClick={() => setTemp(77)}>77 K (LN₂)</button>
            <button type="button" className="preset-btn" onClick={() => setTemp(300)}>300 K (room)</button>
            <button type="button" className="preset-btn" onClick={() => setTemp(400)}>400 K (hot)</button>
          </div>
          <Slider label="Bits to erase, log₁₀ N" value={logBits} min={0} max={9} step={0.1} format={(v) => `N = ${Math.round(10 ** v).toLocaleString()}`} onChange={(v) => { setLogBits(v); setBits([]); setErased(false); }} accent="red" />
          <div className="formula-line">
            <Tex display>{'Q_{\\min} = N\\,k_B T\\ln 2'}</Tex>
          </div>
          <div className="stat-grid">
            <Stat label="Cost of erasing one bit" value={heatString(heatOne)} tone="accent" />
            <Stat label="Total heat released Q_min" value={heatString(heatTotal)} tone="accent" />
            <Stat label="Entropy decrease of bits" value={`−${sci(entropyLoss)} J/K`} small />
            <Stat label="Landauer constant k_B ln 2" value={`${sci(KB * LN2)} J/K`} small />
          </div>
          <div className="note-line">
            At room temperature, erasing one bit must dump at least <strong>{heatString(heatOne)}</strong> into the environment. For {bitsCount.toLocaleString()} bit{bitsCount === 1 ? '' : 's'}, the bound is <strong>{heatString(heatTotal)}</strong>. The environment gains at least <Tex>{'N k_B\\ln 2'}</Tex> of entropy, so the second law is respected.
          </div>
        </div>
        <div style={{ display: 'grid', gap: 12 }}>
          <div className="viz-frame" style={{ padding: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8, gap: 8, flexWrap: 'wrap' }}>
              <span className="eyebrow">{erased ? 'After erasure: all bits = 0 · information gone' : 'Before erasure: unknown bit values (maximally mixed)'}</span>
              <div style={{ display: 'flex', gap: 6 }}>
                {!erased ? <button type="button" className="btn sm accent" onClick={erase}><Flame size={12} /> Erase {bitsCount.toLocaleString()} bit{bitsCount === 1 ? '' : 's'}</button> : <button type="button" className="btn sm" onClick={makeBits}><RotateCcw size={12} /> Restore unknown bits</button>}
              </div>
            </div>
            <div className="landauer-bits" aria-label="Bits before and after erasure">
              {bitView.map((b, i) => <div key={i} className={`landauer-bit ${b ? 'one' : 'zero'}`}>{b}</div>)}
            </div>
            <div className="viz-caption"><span>showing {bitView.length} of {bitsCount.toLocaleString()} bits · half 0, half 1</span><span>{erased ? `Q_min = ${heatString(heatTotal)} released` : 'logical entropy = N k_B ln 2'}</span></div>
          </div>
          <div className="viz-frame" style={{ padding: 12 }}>
            <div className="eyebrow" style={{ marginBottom: 8 }}>Logical reversibility of a gate</div>
            <Segmented ariaLabel="Logic gate" value={gateId} onChange={(v) => setGateId(v)} options={GATES.map((g) => ({ value: g.id, label: g.label }))} />
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 160px) minmax(0, 1fr)', gap: 12, marginTop: 10 }}>
              <div className="formula-sheet" style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, lineHeight: 1.7, color: 'var(--ink-2)' }}>
                {gate.table.map((row, i) => <div key={i}>{row[0]}</div>)}
              </div>
              <div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                  <span className={`chip ${gate.reversible ? 'green' : 'accent'}`}>{gate.reversible ? 'Bijective · reversible' : 'Many-to-one · irreversible'}</span>
                  <span className="chip">{gate.inputs} in · {gate.outputs} out</span>
                </div>
                <div className="note-line">{gate.note}</div>
              </div>
            </div>
            <div className="note-line" style={{ marginTop: 8 }}>
              A logical operation can be irreversible even if its physical implementation is not. Reversible computing keeps enough output bits to reconstruct the input, pushing erasure to the end — where Landauer's bound applies.
            </div>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}

/* --------------------------- Reversible gates lab --------------------------- */
type GateName = 'NOT' | 'CNOT' | 'Toffoli' | 'Fredkin';

export function ReversibleGateLab({ title = 'Reversible logic gates: keeping every bit', subtitle }: { title?: string; subtitle?: string }) {
  const [gate, setGate] = useState<GateName>('CNOT');
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);
  const [c, setC] = useState(1);

  const compute = (g: GateName, x: number, y: number, z: number): [number, number, number] => {
    if (g === 'NOT') return [1 - x, y, z];
    if (g === 'CNOT') return [x, y ^ x, z];
    if (g === 'Toffoli') return [x, y, z ^ (x & y)];
    // Fredkin: controlled swap
    return x === 1 ? [x, z, y] : [x, y, z];
  };

  const out = compute(gate, a, b, c);
  const inputs: [number, number, number][] = [];
  for (let x = 0; x <= 1; x += 1) for (let y = 0; y <= 1; y += 1) for (let z = 0; z <= 1; z += 1) inputs.push([x, y, z]);
  const used = gate === 'NOT' || gate === 'CNOT' || gate === 'Toffoli' || gate === 'Fredkin';
  const bitsUsed = gate === 'NOT' ? 1 : gate === 'CNOT' ? 2 : 3;
  const activeInputs = inputs.filter(([x, y, z]) => (bitsUsed === 1 ? x : bitsUsed === 2 ? true : true));
  const outputs = activeInputs.map(([x, y, z]) => compute(gate, x, y, z).slice(0, bitsUsed).join(''));
  const bijective = new Set(outputs).size === outputs.length;

  const formatBits = (arr: number[], n: number) => arr.slice(0, n).join(' ');
  const setInput = (idx: number, v: number) => { if (idx === 0) setA(v); else if (idx === 1) setB(v); else setC(v); };

  return (
    <WidgetFrame
      kicker="Interactive lab · reversible logic"
      title={title}
      subtitle={subtitle ?? 'Toggle the input wires and inspect the full truth table. A gate is logically reversible exactly when no two inputs share the same output.'}
      onReset={() => { setGate('CNOT'); setA(1); setB(0); setC(1); }}
    >
      <div className="widget-grid">
        <div className="controls">
          <Segmented ariaLabel="Reversible gate" value={gate} onChange={(v) => setGate(v)} options={[
            { value: 'NOT', label: 'NOT' },
            { value: 'CNOT', label: 'CNOT' },
            { value: 'Toffoli', label: 'Toffoli' },
            { value: 'Fredkin', label: 'Fredkin' },
          ]} />
          <div className="controls-section">
            <div className="eyebrow">Input bits · click to toggle</div>
            <div className="preset-row">
              {['a', 'b', 'c'].map((name, i) => {
                const value = [a, b, c][i];
                const disabled = (gate === 'NOT' && i > 0) || (gate === 'CNOT' && i > 1);
                return (
                  <button key={name} type="button" disabled={disabled} className={`preset-btn${value ? ' active' : ''}`} style={{ minWidth: 58, height: 32, fontSize: 12, opacity: disabled ? 0.35 : 1 }} onClick={() => setInput(i, 1 - value)} aria-label={`Toggle input ${name}`}>
                    {name} = {value}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="formula-line">
            <Tex display>{gate === 'NOT' ? 'a \\mapsto 1-a' : gate === 'CNOT' ? '(a,b) \\mapsto (a,\\,b\\oplus a)' : gate === 'Toffoli' ? '(a,b,c) \\mapsto (a,b,\\,c\\oplus ab)' : '(a,b,c) \\mapsto (a,\\,b\\,\\text{if }a=0\\text{ else }c,\\;c\\,\\text{if }a=0\\text{ else }b)'}</Tex>
          </div>
          <div className="stat-grid">
            <Stat label="Current input" value={formatBits([a, b, c], bitsUsed)} />
            <Stat label="Current output" value={formatBits(out, bitsUsed)} tone="accent" />
            <Stat label="Gate is bijective?" value={bijective ? 'Yes — runs backwards' : 'No'} tone={bijective ? 'green' : 'red'} />
            <Stat label="Self-inverse?" value={gate === 'NOT' || gate === 'CNOT' || gate === 'Toffoli' || gate === 'Fredkin' ? 'Yes (applying twice = identity)' : '—'} small />
          </div>
          <div className="note-line">
            CNOT, Toffoli and Fredkin are each their own inverse: apply the gate twice and every bit returns. Because the map is one-to-one, no logical information is discarded; the heat cost can in principle be deferred or avoided by uncomputation.
          </div>
        </div>
        <div>
          <div className="viz-frame" style={{ padding: 12 }}>
            <div className="eyebrow" style={{ marginBottom: 8 }}>Truth table · {gate}</div>
            <table className="rref-table" style={{ width: '100%' }}>
              <thead>
                <tr>
                  {['a', 'b', 'c'].slice(0, bitsUsed).map((n) => <th key={n} style={{ textAlign: 'center' }}>{n}</th>)}
                  <th style={{ textAlign: 'center' }}>→</th>
                  {['a′', 'b′', 'c′'].slice(0, bitsUsed).map((n) => <th key={n} style={{ textAlign: 'center' }}>{n}</th>)}
                </tr>
              </thead>
              <tbody>
                {activeInputs.map((inp) => {
                  const o = compute(gate, inp[0], inp[1], inp[2]).slice(0, bitsUsed);
                  const active = inp.slice(0, bitsUsed).join() === [a, b, c].slice(0, bitsUsed).join();
                  return (
                    <tr key={inp.join('')} style={active ? { background: 'var(--accent-soft)', fontWeight: 600 } : undefined}>
                      {inp.slice(0, bitsUsed).map((v, i) => <td key={i} style={{ textAlign: 'center' }}>{v}</td>)}
                      <td style={{ textAlign: 'center', color: 'var(--faint)' }}>→</td>
                      {o.map((v, i) => <td key={i} style={{ textAlign: 'center' }}>{v}</td>)}
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="viz-caption"><span>{activeInputs.length} distinct inputs → {new Set(outputs).size} distinct outputs</span><span>{bijective ? 'bijection ✓' : 'not injective ✕'}</span></div>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}
