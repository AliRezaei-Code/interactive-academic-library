import { useMemo, useState } from 'react';
import { Stat, WidgetFrame } from '../ui/Controls';
import { Tex } from '../mathematics/Tex';
import { det, eigen2x2, rank as matrixRank, singularValues } from '../../engine/mathematics/linalg';

type M2 = [[number, number], [number, number]];

interface Props {
  initialMatrix?: M2;
  title?: string;
  subtitle?: string;
}

const PRESETS: { id: string; label: string; matrix: M2 }[] = [
  { id: 'identity', label: 'Identity', matrix: [[1, 0], [0, 1]] },
  { id: 'rotation', label: 'Rotation 30°', matrix: [[Math.cos(Math.PI / 6), -Math.sin(Math.PI / 6)], [Math.sin(Math.PI / 6), Math.cos(Math.PI / 6)]] },
  { id: 'shear', label: 'Shear', matrix: [[1, 0.6], [0, 1]] },
  { id: 'collapse', label: 'Rank collapse', matrix: [[1, 2], [0.5, 1]] },
  { id: 'reflection', label: 'Reflection', matrix: [[1, 0], [0, -1]] },
  { id: 'stretch', label: 'Anisotropic stretch', matrix: [[2, 0], [0, 0.5]] },
];

const W = 480;
const H = 480;
const SCALE = 52;
const cx = W / 2;
const cy = H / 2;
const clampVis = (v: number) => Math.max(-7, Math.min(7, v));
const toPx = (p: [number, number]) => [cx + p[0] * SCALE, cy - p[1] * SCALE] as const;

export function MatrixTransformer({ initialMatrix = [[1, 0.5], [0, 1]], title = 'What does a matrix do to space?', subtitle }: Props) {
  const [m, setM] = useState<M2>(initialMatrix.map((r) => [...r]) as M2);
  const [dragEntry, setDragEntry] = useState<string | null>(null);
  const [preset, setPreset] = useState<string>('custom');

  const A = m;
  const [a, b] = A[0];
  const [c, d] = A[1];
  const determinant = a * d - b * c;
  const r = matrixRank(A);
  const eig = useMemo(() => eigen2x2(A), [a, b, c, d]);
  const sv = useMemo(() => singularValues(A), [a, b, c, d]);
  const areaScale = Math.abs(determinant);
  const orientation = Math.abs(determinant) < 1e-9 ? 'collapsed' : determinant > 0 ? 'preserved' : 'reversed';
  const rankText = r === 2 ? 'full rank — information preserved' : r === 1 ? 'rank 1 — plane collapses onto a line' : 'rank 0 — everything collapses to the origin';
  const transform = (x: number, y: number): [number, number] => [a * x + b * y, c * x + d * y];

  const reset = () => { setM(initialMatrix.map((rw) => [...rw]) as M2); setPreset('custom'); };
  const applyPreset = (p: (typeof PRESETS)[number]) => {
    setM(p.matrix.map((rw) => rw.map((x) => Math.round(x * 1000) / 1000)) as M2);
    setPreset(p.id);
  };
  const update = (i: 0 | 1, j: 0 | 1, value: number) => {
    const next = m.map((rw) => [...rw]) as M2;
    next[i][j] = Number.isFinite(value) ? Math.max(-4, Math.min(4, value)) : 0;
    setM(next);
    setPreset('custom');
  };

  const line = (p: [number, number], q: [number, number], stroke: string, width: number, dash?: string) => {
    const [x1, y1] = toPx([clampVis(p[0]), clampVis(p[1])]);
    const [x2, y2] = toPx([clampVis(q[0]), clampVis(q[1])]);
    return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth={width} strokeDasharray={dash} />;
  };

  const gridValues = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
  const unitSquare = [transform(0, 0), transform(1, 0), transform(1, 1), transform(0, 1)];
  const e1: [number, number] = [a, c];
  const e2: [number, number] = [b, d];
  const unitVec = (x: number, y: number): [number, number] => {
    const n = Math.hypot(x, y);
    return n < 1e-9 ? [0, 0] : [x / n, y / n];
  };

  return (
    <WidgetFrame kicker="Interactive lab · matrix transformations" title={title} subtitle={subtitle ?? 'Edit the matrix entries and watch the coordinate grid, area, and orientation respond in real time.'} onReset={reset}>
      <div className="widget-grid">
        <div className="controls">
          <div className="controls-section">
            <div className="eyebrow">Matrix entries</div>
            <div className="matrix-inputs">
              <label>a₁₁ <input className="mono-input" type="number" step={0.1} value={a} aria-label="Entry a11" onChange={(e) => update(0, 0, Number(e.target.value))} /></label>
              <label>a₁₂ <input className="mono-input" type="number" step={0.1} value={b} aria-label="Entry a12" onChange={(e) => update(0, 1, Number(e.target.value))} /></label>
              <label>a₂₁ <input className="mono-input" type="number" step={0.1} value={c} aria-label="Entry a21" onChange={(e) => update(1, 0, Number(e.target.value))} /></label>
              <label>a₂₂ <input className="mono-input" type="number" step={0.1} value={d} aria-label="Entry a22" onChange={(e) => update(1, 1, Number(e.target.value))} /></label>
            </div>
            <div className="preset-row">
              {PRESETS.map((p) => (
                <button key={p.id} type="button" className={`preset-btn${preset === p.id ? ' active' : ''}`} onClick={() => applyPreset(p)}>{p.label}</button>
              ))}
            </div>
          </div>
          <div className="formula-line">
            <Tex display>{`A = \\begin{bmatrix}${a.toFixed(2)} & ${b.toFixed(2)}\\\\ ${c.toFixed(2)} & ${d.toFixed(2)}\\end{bmatrix}`}</Tex>
          </div>
          <div className="stat-grid">
            <Stat label="Determinant" value={determinant.toFixed(2)} tone={r === 2 ? undefined : 'accent'} />
            <Stat label="Rank" value={String(r)} tone={r === 2 ? 'green' : 'accent'} />
            <Stat label={`Area scale |det|`} value={areaScale.toFixed(2)} />
            <Stat label="Orientation" value={orientation} tone={orientation === 'reversed' ? 'red' : orientation === 'collapsed' ? 'accent' : 'green'} />
            <Stat label="Eigenvalues" value={eig.eigenvalues.map((e) => (Math.abs(e.im) < 1e-9 ? e.re.toFixed(2) : `${e.re.toFixed(2)}${e.im >= 0 ? '+' : '−'}${Math.abs(e.im).toFixed(2)}i`)).join(', ')} small wide />
            <Stat label="Singular values σ₁, σ₂" value={sv.map((s) => s.toFixed(2)).join(', ')} />
          </div>
          <div className="note-line"><strong>{rankText}.</strong> {r === 2 ? `The transformation scales area by ${areaScale.toFixed(2)} and ${orientation === 'preserved' ? 'preserves' : 'reverses'} orientation.` : determinant === 0 ? 'The columns are linearly dependent, so distinct inputs map to the same output: the map is not invertible.' : ''}</div>
          {!eig.isReal ? <div className="note-line">The eigenvalues are complex conjugates: the map includes a genuine rotation plus scaling.</div> : null}
        </div>
        <div>
          <div className="viz-frame">
            <svg className="canvas-xy" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Coordinate grid under the linear transformation">
              <rect width={W} height={H} fill="var(--viz-surface)" />
              {/* Original grid (faint dotted) */}
              {gridValues.map((g) => (
                <g key={`orig-${g}`} opacity={0.55}>
                  {line([g, -7], [g, 7], 'var(--viz-axis)', 0.7, '2 5')}
                  {line([-7, g], [7, g], 'var(--viz-axis)', 0.7, '2 5')}
                </g>
              ))}
              {/* Transformed grid */}
              {gridValues.map((g) => {
                const pA = transform(g, -7);
                const pB = transform(g, 7);
                const qA = transform(-7, g);
                const qB = transform(7, g);
                return (
                  <g key={`tr-${g}`}>
                    {line(pA, pB, 'var(--viz-blue)', 1)}
                    {line(qA, qB, 'var(--viz-blue)', 1)}
                  </g>
                );
              })}
              {/* Transformed unit square */}
              <polygon points={unitSquare.map((p) => toPx(p).join(',')).join(' ')} fill="var(--viz-red)" fillOpacity={0.18} stroke="var(--viz-red)" strokeWidth={1.6} />
              {/* Eigenvectors if real */}
              {eig.isReal && eig.eigenvectors && r > 0 ? (() => {
                const [v1, v2] = [unitVec(eig.eigenvectors[0][0], eig.eigenvectors[1][0]), unitVec(eig.eigenvectors[0][1], eig.eigenvectors[1][1])];
                return (
                  <g>
                    {line([-3 * v1[0], -3 * v1[1]], [3 * v1[0], 3 * v1[1]], 'var(--viz-purple)', 1.4, '6 4')}
                    {r === 2 && Math.abs(Math.abs(v1[0] * v2[1] - v1[1] * v2[0]) - 1) > 1e-4 ? line([-3 * v2[0], -3 * v2[1]], [3 * v2[0], 3 * v2[1]], 'var(--viz-purple)', 1.4, '2 4') : null}
                  </g>
                );
              })() : null}
              {/* Original basis axes */}
              {line([-7, 0], [7, 0], 'var(--viz-axis)', 1.2)}
              {line([0, -7], [0, 7], 'var(--viz-axis)', 1.2)}
              {/* Images of basis vectors */}
              {line([0, 0], e1, 'var(--viz-red)', 3)}
              {line([0, 0], e2, 'var(--viz-green)', 3)}
              <circle cx={toPx(e1)[0]} cy={toPx(e1)[1]} r={4.5} fill="var(--viz-red)" />
              <circle cx={toPx(e2)[0]} cy={toPx(e2)[1]} r={4.5} fill="var(--viz-green)" />
              <text x={toPx(e1)[0] + 7} y={toPx(e1)[1] - 6} fontFamily="var(--font-mono)" fontSize={11} fill="var(--viz-red)">Ae₁</text>
              <text x={toPx(e2)[0] + 7} y={toPx(e2)[1] - 6} fontFamily="var(--font-mono)" fontSize={11} fill="var(--viz-green)">Ae₂</text>
            </svg>
            <div className="viz-caption"><span>Dashed grey: original grid · blue: transformed grid</span><span>purple dashed: real eigen-directions</span></div>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}
