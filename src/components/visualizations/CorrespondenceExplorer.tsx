import { useMemo, useState } from 'react';
import { Slider, Stat, WidgetFrame } from '../ui/Controls';

type MapId = 'evens' | 'odds' | 'shift' | 'squares' | 'interval';

interface MapDef {
  label: string;
  left: (N: number) => string[];
  right: (N: number) => string[];
  target: (i: number, N: number) => number | null; // i is 0-based left index → right index
  note: string;
}

const MAPS: Record<MapId, MapDef> = {
  evens: {
    label: 'n ↦ 2n',
    left: (N) => Array.from({ length: N }, (_, i) => String(i + 1)),
    right: (N) => Array.from({ length: N }, (_, i) => String(2 * (i + 1))),
    target: (i) => i,
    note: 'Every natural number is paired with its double. The right column is a proper part of the positive even numbers (it omits nothing of the infinite set; here it is a proper part of the naturals). A bijection between a collection and a proper subset is exactly what Avicenna denies for an actually infinite totality.',
  },
  odds: {
    label: 'n ↦ 2n − 1',
    left: (N) => Array.from({ length: N }, (_, i) => String(i + 1)),
    right: (N) => Array.from({ length: N }, (_, i) => String(2 * i + 1)),
    target: (i) => i,
    note: 'The same idea with the odd numbers. Infinity by addition never finishes enumerating the evens or the odds, which is precisely Avicenna\'s point about potential infinity.',
  },
  shift: {
    label: 'n ↦ n + 1',
    left: (N) => Array.from({ length: N }, (_, i) => String(i + 1)),
    right: (N) => Array.from({ length: N + 1 }, (_, i) => String(i + 1)),
    target: (i) => i + 1,
    note: 'The map n ↦ n + 1 matches every natural number to a different natural number but misses 1. It is a bijection from ℕ onto ℕ \\ {1}: one element is “left over”, yet the collection is paired one-to-one with a proper part of itself.',
  },
  squares: {
    label: 'n ↦ n²',
    left: (N) => Array.from({ length: N }, (_, i) => String(i + 1)),
    right: (N) => Array.from({ length: N }, (_, i) => String(i + 1)),
    target: (i, N) => { const sq = (i + 1) ** 2; return sq <= N ? sq - 1 : null; },
    note: 'Squaring is one-to-one but not onto the displayed range: only perfect squares receive a partner. This is an injection, not a bijection. The distinction between one-to-one and onto is essential when comparing infinite collections.',
  },
  interval: {
    label: '[0, 1] → [0, 2]',
    left: (N) => Array.from({ length: N + 1 }, (_, i) => (i / N).toFixed(1)),
    right: (N) => Array.from({ length: N + 1 }, (_, i) => (2 * i / N).toFixed(1)),
    target: (i) => i,
    note: 'Doubling every point of the unit interval pairs it with the whole interval [0, 2]. Same cardinality, different length: one-to-one correspondence measures size, not extent. Probability theory later learns to separate these two notions too.',
  },
};

const W = 520;
const H = 380;
const TOP = 28;
const BOT = H - 26;
const LX = 96;
const RX = W - 96;

export function CorrespondenceExplorer({ title = "One-to-one correspondence: pairing a whole with its part", subtitle }: { title?: string; subtitle?: string }) {
  const [mapId, setMapId] = useState<MapId>('evens');
  const [N, setN] = useState(8);

  const def = MAPS[mapId];
  const left = def.left(N);
  const right = def.right(N);
  const pairs = left.map((_, i) => def.target(i, N));
  const matchedRight = new Set(pairs.filter((x): x is number => x !== null));
  const onto = matchedRight.size === right.length;
  const mappedTargets = pairs.filter((x): x is number => x !== null);
  // Injection = no two paired left elements share a right element (nulls are simply outside the displayed range).
  const injective = new Set(mappedTargets).size === mappedTargets.length;
  const bijective = onto && injective;

  const yFor = (count: number, idx: number) => TOP + (count <= 1 ? 0 : (idx / (count - 1)) * (BOT - TOP));
  const reset = () => { setMapId('evens'); setN(8); };

  const edges = useMemo(() => left.map((_, i) => {
    const j = pairs[i];
    if (j === null) return null;
    const y1 = yFor(left.length, i);
    const y2 = yFor(right.length, j);
    const midX = (LX + RX) / 2;
    return `M ${LX} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${RX} ${y2}`;
  }), [mapId, N]);

  return (
    <WidgetFrame kicker="Interactive lab · philosophy of mathematics" title={title} subtitle={subtitle ?? 'Each line is a pairing. A bijection pairs every element on the left with exactly one on the right, and uses every element on the right exactly once.'} onReset={reset}>
      <div className="seg-row" style={{ marginBottom: 12 }}>
        {(Object.keys(MAPS) as MapId[]).map((id) => (
          <button key={id} type="button" className={`preset-btn${mapId === id ? ' active' : ''}`} onClick={() => setMapId(id)} style={{ height: 28, fontSize: 11 }}>{MAPS[id].label}</button>
        ))}
      </div>
      <div className="correspondence-grid">
        <div>
          <div className="viz-frame">
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Pairing diagram for the map ${def.label}`} className="correspondence-svg">
              <rect width={W} height={H} fill="var(--viz-surface)" />
              <text x={LX} y={16} textAnchor="middle" fontSize={10} fontFamily="var(--font-mono)" fill="var(--viz-muted)">LEFT SET · {left.length} elements</text>
              <text x={RX} y={16} textAnchor="middle" fontSize={10} fontFamily="var(--font-mono)" fill="var(--viz-muted)">RIGHT SET · {right.length} elements</text>
              {edges.map((d, i) => (d ? <path key={i} d={d} fill="none" stroke="var(--viz-blue)" strokeWidth={1.2} opacity={0.7} /> : null))}
              {left.map((lab, i) => (
                <g key={`l-${i}`}>
                  <circle cx={LX} cy={yFor(left.length, i)} r={pairs[i] === null ? 4 : 5.5} fill={pairs[i] === null ? 'var(--surface-3)' : 'var(--viz-blue)'} stroke="var(--viz-surface)" strokeWidth={1.5} />
                  <text x={LX - 14} y={yFor(left.length, i) + 3.5} textAnchor="end" fontSize={10.5} fill="var(--viz-ink)">{lab}</text>
                </g>
              ))}
              {right.map((lab, j) => (
                <g key={`r-${j}`}>
                  <circle cx={RX} cy={yFor(right.length, j)} r={matchedRight.has(j) ? 5.5 : 4.5} fill={matchedRight.has(j) ? 'var(--viz-red)' : 'var(--surface-3)'} stroke="var(--viz-surface)" strokeWidth={1.5} />
                  <text x={RX + 14} y={yFor(right.length, j) + 3.5} textAnchor="start" fontSize={10.5} fill={matchedRight.has(j) ? 'var(--viz-ink)' : 'var(--viz-faint)'}>{lab}</text>
                </g>
              ))}
            </svg>
            <div className="viz-caption"><span>blue: left elements · red: matched right elements · grey: unmatched</span><span>N = {N}</span></div>
          </div>
        </div>
        <div className="controls">
          <Slider label="Pair the first N elements" value={N} min={4} max={14} step={1} format={(v) => `N = ${Math.round(v)}`} onChange={(v) => setN(Math.round(v))} />
          <div className="stat-grid">
            <Stat label="Left elements" value={String(left.length)} />
            <Stat label="Right elements" value={String(right.length)} />
            <Stat label="Unmatched right elements" value={String(right.length - matchedRight.size)} tone={right.length - matchedRight.size === 0 ? 'green' : 'accent'} />
            <Stat label="Status" value={!injective ? 'not injective' : bijective ? 'bijection (one-to-one and onto)' : 'injection, not onto'} small />
          </div>
          <div className="formula-line">
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>f(n) = {mapId === 'evens' ? '2n' : mapId === 'odds' ? '2n − 1' : mapId === 'shift' ? 'n + 1' : mapId === 'squares' ? 'n²' : '2x'}</span>
          </div>
          <div className="note-line">{def.note}</div>
          <div className="note-line">
            <strong>Avicenna&apos;s use:</strong> in the Mapping Argument he treats one-to-one correspondence as a criterion of equal size and combines it with the axiom that a whole is greater than each of its proper parts. For an actually infinite collection those two principles collide. Modern set theory keeps the bijection criterion and gives up the whole–part axiom for infinite sets; Avicenna instead rejects actual infinity.
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}
