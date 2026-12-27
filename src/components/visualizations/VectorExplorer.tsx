import { useRef, useState } from 'react';
import { Slider, Stat, WidgetFrame } from '../ui/Controls';
import { Tex } from '../mathematics/Tex';

type P = [number, number];

interface Props {
  initialU?: P;
  initialV?: P;
  initialA?: number;
  initialB?: number;
  title?: string;
  subtitle?: string;
}

const W = 440;
const H = 440;
const RANGE = 5.2;
const SCALE = W / (2 * RANGE);
const cx = W / 2;
const cy = H / 2;
const toPx = (p: P) => [cx + p[0] * SCALE, cy - p[1] * SCALE] as const;
const fromPx = (x: number, y: number): P => [(x - cx) / SCALE, (cy - y) / SCALE];
const clamp = (v: number, lo = -4.6, hi = 4.6) => Math.max(lo, Math.min(hi, v));
const round1 = (v: number) => Math.round(v * 10) / 10;

function gridPts(min: number, max: number, step = 1): number[] {
  const out: number[] = [];
  for (let v = min; v <= max + 1e-9; v += step) out.push(Number(v.toFixed(6)));
  return out;
}

export function VectorExplorer({ initialU = [2, 1], initialV = [1, 2], initialA = 1.5, initialB = 1, title = 'Linear combinations, span, and dependence', subtitle }: Props) {
  const [u, setU] = useState<P>(initialU);
  const [v, setV] = useState<P>(initialV);
  const [a, setA] = useState(initialA);
  const [b, setB] = useState(initialB);
  const [drag, setDrag] = useState<'u' | 'v' | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const w: P = [a * u[0] + b * v[0], a * u[1] + b * v[1]];
  const det = u[0] * v[1] - u[1] * v[0];
  const independent = Math.abs(det) > 1e-9;
  const uLen = Math.hypot(u[0], u[1]);
  const vLen = Math.hypot(v[0], v[1]);
  const zeroU = uLen < 1e-9;
  const zeroV = vLen < 1e-9;
  const spanText = independent ? 'a plane (all of ℝ²)' : (zeroU && zeroV) ? 'only the origin {0}' : 'a line through the origin';

  const reset = () => { setU(initialU); setV(initialV); setA(initialA); setB(initialB); };

  const pointerPos = (e: React.PointerEvent) => {
    const rect = svgRef.current!.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const y = ((e.clientY - rect.top) / rect.height) * H;
    return fromPx(x, y);
  };
  const onPointerDown = (target: 'u' | 'v') => (e: React.PointerEvent) => {
    e.preventDefault();
    setDrag(target);
    svgRef.current?.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag) return;
    const p = pointerPos(e);
    const q: P = [round1(clamp(p[0])), round1(clamp(p[1]))];
    if (drag === 'u') setU(q); else setV(q);
  };
  const onPointerUp = () => setDrag(null);

  const arrow = (p: P, color: string, label: string, width = 2.4, dashed = false) => {
    const [x2, y2] = toPx(p);
    if (Math.hypot(p[0], p[1]) < 1e-9) return null;
    return (
      <g>
        <line x1={cx} y1={cy} x2={x2} y2={y2} stroke={color} strokeWidth={width} strokeDasharray={dashed ? '5 4' : undefined} />
        <circle cx={x2} cy={y2} r={5} fill={color} />
        <text x={x2 + 8} y={y2 - 7} fill={color} fontSize={13} fontFamily="var(--font-mono)" fontWeight={600}>{label}</text>
      </g>
    );
  };

  return (
    <WidgetFrame kicker="Interactive lab · linear algebra" title={title} subtitle={subtitle ?? 'Drag the tips of u and v, or use the sliders. The red vector is the linear combination a·u + b·v.'} onReset={reset}>
      <div className="widget-grid">
        <div className="controls">
          <div className="controls-section">
            <div className="eyebrow">Basis vectors</div>
            <div className="matrix-inputs">
              <div>
                <div className="control-label"><span className="k" style={{ color: 'var(--viz-blue)' }}>u = (x, y)</span></div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 5, marginTop: 5 }}>
                  <input className="mono-input" type="number" step={0.1} value={u[0]} aria-label="u x component" onChange={(e) => setU([round1(clamp(Number(e.target.value) || 0)), u[1]])} />
                  <input className="mono-input" type="number" step={0.1} value={u[1]} aria-label="u y component" onChange={(e) => setU([u[0], round1(clamp(Number(e.target.value) || 0))])} />
                </div>
              </div>
              <div>
                <div className="control-label"><span className="k" style={{ color: 'var(--viz-green)' }}>v = (x, y)</span></div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 5, marginTop: 5 }}>
                  <input className="mono-input" type="number" step={0.1} value={v[0]} aria-label="v x component" onChange={(e) => setV([round1(clamp(Number(e.target.value) || 0)), v[1]])} />
                  <input className="mono-input" type="number" step={0.1} value={v[1]} aria-label="v y component" onChange={(e) => setV([v[0], round1(clamp(Number(e.target.value) || 0))])} />
                </div>
              </div>
            </div>
            <div className="preset-row">
              <button type="button" className="preset-btn" onClick={() => { setU([1, 0]); setV([0, 1]); }}>Standard basis</button>
              <button type="button" className="preset-btn" onClick={() => { setU([1, 0.5]); setV([2, 1]); }}>Dependent</button>
              <button type="button" className="preset-btn" onClick={() => { setU([2, 1]); setV([1, 2]); }}>Independent</button>
              <button type="button" className="preset-btn" onClick={() => { setU([0, 0]); setV([1, 1]); }}>Zero vector</button>
            </div>
          </div>
          <div className="controls-section">
            <div className="eyebrow">Coefficients</div>
            <Slider label="a · coefficient of u" value={a} min={-3} max={3} step={0.05} format={(x) => x.toFixed(2)} onChange={setA} accent="blue" />
            <Slider label="b · coefficient of v" value={b} min={-3} max={3} step={0.05} format={(x) => x.toFixed(2)} onChange={setB} accent="blue" />
          </div>
          <div className="formula-line">
            <Tex display>{`\\mathbf w = ${a.toFixed(2)}\\,${vecLatex(u)} + ${b.toFixed(2)}\\,${vecLatex(v)} = ${vecLatex(w)}`}</Tex>
          </div>
          <div className="stat-grid">
            <Stat label="det(u, v)" value={det.toFixed(3)} tone={independent ? undefined : 'accent'} />
            <Stat label="rank" value={independent ? '2' : (zeroU && zeroV ? '0' : '1')} tone={independent ? 'green' : 'accent'} />
            <Stat label="span of {u, v}" value={spanText} small wide />
          </div>
          <div className="note-line">
            {independent
              ? 'u and v are linearly independent: no nontrivial combination gives zero, so their span is the entire plane.'
              : (zeroU && zeroV) ? 'Both vectors are zero; the span contains only the origin.' : 'u and v are linearly dependent: one is a scalar multiple of the other, so every combination stays on a single line.'}
          </div>
        </div>
        <div>
          <div className="viz-frame">
            <svg ref={svgRef} className="canvas-xy" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Linear combination of two vectors on a coordinate grid" onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
              <rect x={0} y={0} width={W} height={H} fill="var(--viz-surface)" />
              {gridPts(-5, 5).map((g) => (
                <g key={g}>
                  <line x1={cx + g * SCALE} y1={0} x2={cx + g * SCALE} y2={H} stroke="var(--viz-grid)" strokeWidth={1} />
                  <line x1={0} y1={cy - g * SCALE} x2={W} y2={cy - g * SCALE} stroke="var(--viz-grid)" strokeWidth={1} />
                </g>
              ))}
              <line x1={0} y1={cy} x2={W} y2={cy} stroke="var(--viz-axis)" strokeWidth={1.2} />
              <line x1={cx} y1={0} x2={cx} y2={H} stroke="var(--viz-axis)" strokeWidth={1.2} />
              {[-4, -2, 2, 4].map((t) => (
                <g key={t} fill="var(--viz-muted)" fontSize={10} fontFamily="var(--font-mono)">
                  <text x={cx + t * SCALE - 5} y={cy + 14}>{t}</text>
                  <text x={cx - 18} y={cy - t * SCALE + 4}>{t}</text>
                </g>
              ))}
              {/* Parallelogram spanned by a·u and b·v */}
              {Math.abs(a) > 1e-6 && Math.abs(b) > 1e-6 ? (
                <polygon
                  points={[toPx([a * u[0], a * u[1]]), toPx(w), toPx([b * v[0], b * v[1]]), toPx([0, 0])].map((p) => p.join(',')).join(' ')}
                  fill="var(--viz-red)" opacity={0.07} stroke="var(--viz-red)" strokeWidth={0.8} strokeDasharray="3 4"
                />
              ) : null}
              {Math.abs(a) > 1e-6 ? arrow([a * u[0], a * u[1]], 'var(--viz-blue)', 'a·u', 1.6, true) : null}
              {Math.abs(b) > 1e-6 ? arrow([b * v[0], b * v[1]], 'var(--viz-green)', 'b·v', 1.6, true) : null}
              {arrow(w, 'var(--viz-red)', 'w', 3)}
              {arrow(u, 'var(--viz-blue)', 'u', 2.6)}
              {arrow(v, 'var(--viz-green)', 'v', 2.6)}
              <circle cx={toPx(u)[0]} cy={toPx(u)[1]} r={11} fill="transparent" style={{ cursor: 'grab' }} onPointerDown={onPointerDown('u')} />
              <circle cx={toPx(v)[0]} cy={toPx(v)[1]} r={11} fill="transparent" style={{ cursor: 'grab' }} onPointerDown={onPointerDown('v')} />
              {zeroU ? <text x={cx + 8} y={cy + 18} fontSize={11} fill="var(--viz-blue)" fontFamily="var(--font-mono)">u = 0 (drag origin?)</text> : null}
            </svg>
            <div className="viz-caption"><span>Drag the dots at the tips of u and v</span><span>grid = 1 unit</span></div>
          </div>
          <div className="vec-legend">
            <span><i style={{ background: 'var(--viz-blue)' }} /> u</span>
            <span><i style={{ background: 'var(--viz-green)' }} /> v</span>
            <span><i style={{ background: 'var(--viz-red)' }} /> w = a·u + b·v</span>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}

function vecLatex(p: P): string {
  return `\\begin{bmatrix}${p[0].toFixed(2)}\\\\${p[1].toFixed(2)}\\end{bmatrix}`;
}
