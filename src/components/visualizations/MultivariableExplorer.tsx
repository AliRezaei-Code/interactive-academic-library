import { useMemo, useState } from 'react';
import { Segmented, Slider, Stat, WidgetFrame } from '../ui/Controls';
import { Tex } from '../mathematics/Tex';

type Mode = 'vectors' | 'curve' | 'gradient' | 'integral';

interface Props {
  mode?: Mode;
  title?: string;
  subtitle?: string;
}

const SIZE = 320;
const PAD = 28;
const CX = SIZE / 2;
const CY = SIZE / 2;

/** Axonometric projection of a 3-vector onto the widget's 2-D viewport. */
function project3(x: number, y: number, z: number, scale = 48): [number, number] {
  return [CX + (x - 0.55 * z) * scale, CY - (y - 0.36 * z) * scale];
}

function Arrow({ from, to, color, width = 2.2, label, markerId }: { from: [number, number]; to: [number, number]; color: string; width?: number; label?: string; markerId: string }) {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const head = Math.min(10, Math.max(5, len * 0.18));
  const bx = to[0] - ux * head;
  const by = to[1] - uy * head;
  const nx = -uy;
  const ny = ux;
  const p1 = `${(bx + nx * head * 0.48).toFixed(1)},${(by + ny * head * 0.48).toFixed(1)}`;
  const p2 = `${(bx - nx * head * 0.48).toFixed(1)},${(by - ny * head * 0.48).toFixed(1)}`;
  return (
    <g>
      <line x1={from[0]} y1={from[1]} x2={bx} y2={by} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <polygon points={`${to[0].toFixed(1)},${to[1].toFixed(1)} ${p1} ${p2}`} fill={color} />
      {label ? (
        <text x={to[0] + ux * 10} y={to[1] + uy * 10 + 3} fontSize={10.5} fontFamily="var(--font-mono)" fill={color} textAnchor="middle">
          {label}
        </text>
      ) : null}
    </g>
  );
}

function VectorsMode() {
  const [ux, setUx] = useState(1.6);
  const [uy, setUy] = useState(0.8);
  const [uz, setUz] = useState(0.4);
  const [vx, setVx] = useState(-0.6);
  const [vy, setVy] = useState(1.5);
  const [vz, setVz] = useState(1.0);
  const reset = () => { setUx(1.6); setUy(0.8); setUz(0.4); setVx(-0.6); setVy(1.5); setVz(1.0); };

  const u = [ux, uy, uz] as const;
  const v = [vx, vy, vz] as const;
  const dot = ux * vx + uy * vy + uz * vz;
  const cross: [number, number, number] = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
  const nu = Math.hypot(ux, uy, uz);
  const nv = Math.hypot(vx, vy, vz);
  const nc = Math.hypot(...cross);
  const angle = nu > 1e-9 && nv > 1e-9 ? (Math.acos(Math.max(-1, Math.min(1, dot / (nu * nv)))) * 180) / Math.PI : 0;
  const proj = nu > 1e-9 ? dot / nu : 0;

  const O = project3(0, 0, 0);
  const U = project3(ux, uy, uz);
  const V = project3(vx, vy, vz);
  const C = project3(cross[0] * 0.55, cross[1] * 0.55, cross[2] * 0.55);
  const axes: { p: [number, number]; label: string; color: string }[] = [
    { p: project3(2.4, 0, 0), label: 'x', color: 'var(--viz-axis)' },
    { p: project3(0, 2.4, 0), label: 'y', color: 'var(--viz-axis)' },
    { p: project3(0, 0, 2.4), label: 'z', color: 'var(--viz-axis)' },
  ];

  return (
    <div className="widget-grid">
      <div className="controls">
        <div className="formula-line"><Tex display>{'\\mathbf u\\cdot\\mathbf v=u_xv_x+u_yv_y+u_zv_z,\\qquad \\mathbf u\\times\\mathbf v=\\det\\begin{vmatrix}\\mathbf i&\\mathbf j&\\mathbf k\\\\ u_x&u_y&u_z\\\\ v_x&v_y&v_z\\end{vmatrix}'}</Tex></div>
        <Slider label="uₓ" value={ux} min={-2.5} max={2.5} step={0.05} format={(x) => x.toFixed(2)} onChange={setUx} accent="blue" />
        <Slider label="u_y" value={uy} min={-2.5} max={2.5} step={0.05} format={(x) => x.toFixed(2)} onChange={setUy} accent="blue" />
        <Slider label="u_z" value={uz} min={-2.5} max={2.5} step={0.05} format={(x) => x.toFixed(2)} onChange={setUz} accent="blue" />
        <Slider label="vₓ" value={vx} min={-2.5} max={2.5} step={0.05} format={(x) => x.toFixed(2)} onChange={setVx} accent="red" />
        <Slider label="v_y" value={vy} min={-2.5} max={2.5} step={0.05} format={(x) => x.toFixed(2)} onChange={setVy} accent="red" />
        <Slider label="v_z" value={vz} min={-2.5} max={2.5} step={0.05} format={(x) => x.toFixed(2)} onChange={setVz} accent="red" />
        <div className="stat-grid">
          <Stat label="u · v" value={dot.toFixed(3)} tone="accent" />
          <Stat label="|u| , |v|" value={`${nu.toFixed(3)} , ${nv.toFixed(3)}`} />
          <Stat label="Angle between u and v" value={`${angle.toFixed(1)}°`} />
          <Stat label="|u × v| = area of parallelogram" value={nc.toFixed(3)} tone="green" />
          <Stat label="u × v" value={`(${cross.map((x) => x.toFixed(2)).join(', ')})`} small />
          <Stat label="Projection of v on u" value={proj.toFixed(3)} small />
        </div>
        <div className="note-line">The cross product is perpendicular to both vectors, and its length is the area of the parallelogram they span. Set u · v = 0 to make the vectors orthogonal; set u × v = (0, 0, 0) to make them parallel.</div>
      </div>
      <div className="viz-frame">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="Interactive 3-D vector view: u, v, their cross product, and the coordinate axes">
          <rect width={SIZE} height={SIZE} fill="var(--viz-surface)" />
          {axes.map((a) => (
            <g key={a.label}>
              <line x1={O[0]} y1={O[1]} x2={a.p[0]} y2={a.p[1]} stroke="var(--viz-axis)" strokeWidth={1} />
              <text x={a.p[0] + 4} y={a.p[1]} fontSize={10} fontFamily="var(--font-mono)" fill="var(--viz-muted)">{a.label}</text>
            </g>
          ))}
          <polygon points={`${O.join(',')} ${U.join(',')} ${[U[0] + V[0] - O[0], U[1] + V[1] - O[1]].join(',')} ${V.join(',')}`} fill="var(--viz-blue)" opacity={0.1} stroke="var(--viz-blue)" strokeDasharray="4 4" strokeWidth={1} />
          <Arrow from={O} to={U} color="var(--viz-blue)" label="u" markerId="u" />
          <Arrow from={O} to={V} color="var(--viz-red)" label="v" markerId="v" />
          <Arrow from={O} to={C} color="var(--viz-green)" width={1.8} label="u × v" markerId="c" />
          <circle cx={O[0]} cy={O[1]} r={3} fill="var(--viz-ink)" />
          <text x={PAD} y={18} fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">3-D space · axonometric view</text>
        </svg>
        <div className="viz-caption"><span style={{ color: 'var(--viz-blue)' }}>— u</span><span style={{ color: 'var(--viz-red)' }}>— v</span><span style={{ color: 'var(--viz-green)' }}>— u × v (scaled)</span></div>
      </div>
    </div>
  );
}

function CurveMode({ resetSignal }: { resetSignal: number }) {
  void resetSignal;
  const [R, setR] = useState(1);
  const [c, setC] = useState(0.35);
  const [t0, setT0] = useState(1.2);
  const reset = () => { setR(1); setC(0.35); setT0(1.2); };
  const tRange = 3.2;
  const pts = useMemo(() => {
    const out: [number, number][] = [];
    for (let i = 0; i <= 120; i += 1) {
      const t = -tRange + (2 * tRange * i) / 120;
      out.push(project3(R * Math.cos(t), R * Math.sin(t), c * t, 40));
    }
    return out;
  }, [R, c]);
  const P = project3(R * Math.cos(t0), R * Math.sin(t0), c * t0, 40);
  const vel = [-R * Math.sin(t0), R * Math.cos(t0), c];
  const Tp = project3(R * Math.cos(t0) + 0.8 * vel[0], R * Math.sin(t0) + 0.8 * vel[1], c * t0 + 0.8 * vel[2], 40);
  const speed = Math.hypot(...vel);
  const curvature = R / (R * R + c * c);
  const torsion = c / (R * R + c * c);
  const arc = speed * 2 * tRange;
  const axis = project3(0, 0, -tRange * c - 0.4, 40);
  const axisTop = project3(0, 0, tRange * c + 0.4, 40);
  return (
    <div className="widget-grid">
      <div className="controls">
        <div className="formula-line"><Tex display>{'\\mathbf r(t)=\\langle R\\cos t,\\,R\\sin t,\\,ct\\rangle,\\qquad \\kappa=\\dfrac{R}{R^2+c^2},\\quad \\tau=\\dfrac{c}{R^2+c^2}'}</Tex></div>
        <Slider label="Helix radius R" value={R} min={0.3} max={2} step={0.05} format={(x) => x.toFixed(2)} onChange={setR} accent="blue" />
        <Slider label="Vertical rise c" value={c} min={0} max={2} step={0.05} format={(x) => x.toFixed(2)} onChange={setC} accent="red" />
        <Slider label="Point parameter t₀" value={t0} min={-tRange} max={tRange} step={0.05} format={(x) => x.toFixed(2)} onChange={setT0} />
        <div className="stat-grid">
          <Stat label="Position r(t₀)" value={`(${(R * Math.cos(t0)).toFixed(2)}, ${(R * Math.sin(t0)).toFixed(2)}, ${(c * t0).toFixed(2)})`} small />
          <Stat label="Speed |r′(t₀)|" value={speed.toFixed(3)} tone="accent" />
          <Stat label="Curvature κ" value={curvature.toFixed(4)} />
          <Stat label="Torsion τ" value={torsion.toFixed(4)} tone="green" />
          <Stat label="Arc length, −3.2 ≤ t ≤ 3.2" value={arc.toFixed(3)} small />
          <Stat label="Tangent r′(t₀)" value={`(${vel.map((x) => x.toFixed(2)).join(', ')})`} small />
        </div>
        <div className="note-line">A circular helix has constant curvature and torsion. With c = 0 it becomes a circle (κ = 1/R, τ = 0); increasing the rise stretches the helix and reduces both.</div>
      </div>
      <div className="viz-frame">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="Interactive space curve: a circular helix with tangent vector at the selected point">
          <rect width={SIZE} height={SIZE} fill="var(--viz-surface)" />
          <line x1={axis[0]} y1={axis[1]} x2={axisTop[0]} y2={axisTop[1]} stroke="var(--viz-axis)" strokeWidth={1} />
          <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke="var(--viz-blue)" strokeWidth={2.4} />
          <Arrow from={P} to={Tp} color="var(--viz-red)" label="r′(t₀)" markerId="tangent" />
          <circle cx={P[0]} cy={P[1]} r={4.5} fill="var(--viz-ink)" />
          <text x={PAD} y={18} fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">circular helix · r(t)</text>
        </svg>
        <div className="viz-caption"><span style={{ color: 'var(--viz-blue)' }}>— r(t)</span><span style={{ color: 'var(--viz-red)' }}>— tangent vector</span></div>
      </div>
    </div>
  );
}

function GradientMode() {
  const [x, setX] = useState(1.1);
  const [y, setY] = useState(0.7);
  const [theta, setTheta] = useState(35);
  const reset = () => { setX(1.1); setY(0.7); setTheta(35); };
  // f(x,y) = (x^2 - y^2)/2; contour field rendered as a heat-map grid.
  const f = (px: number, py: number) => (px * px - py * py) / 2;
  const gx = x;
  const gy = -y;
  const th = (theta * Math.PI) / 180;
  const dir = [Math.cos(th), Math.sin(th)] as const;
  const du = gx * dir[0] + gy * dir[1];
  const N = 25;
  const span = 2.4;
  const cell = (SIZE - 2 * PAD) / N;
  const toScreen = (px: number, py: number): [number, number] => [PAD + ((px + span) / (2 * span)) * (SIZE - 2 * PAD), PAD + ((span - py) / (2 * span)) * (SIZE - 2 * PAD)];
  const fs = useMemo(() => {
    const vals: number[] = [];
    for (let j = 0; j < N; j += 1) for (let i = 0; i < N; i += 1) {
      const px = -span + ((i + 0.5) / N) * 2 * span;
      const py = span - ((j + 0.5) / N) * 2 * span;
      vals.push(f(px, py));
    }
    return vals;
  }, []);
  const maxAbs = Math.max(...fs.map((v) => Math.abs(v)));
  const P = toScreen(x, y);
  const G = toScreen(x + 0.35 * gx, y + 0.35 * gy);
  const D = toScreen(x + 0.8 * dir[0], y + 0.8 * dir[1]);
  const O = toScreen(0, 0);
  return (
    <div className="widget-grid">
      <div className="controls">
        <div className="formula-line"><Tex display>{'f(x,y)=\\tfrac12(x^2-y^2),\\qquad \\nabla f=(x,-y),\\qquad D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u'}</Tex></div>
        <Slider label="x" value={x} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} onChange={setX} accent="blue" />
        <Slider label="y" value={y} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} onChange={setY} accent="red" />
        <Slider label="Direction angle θ" value={theta} min={0} max={360} step={1} unit="°" onChange={setTheta} />
        <div className="stat-grid">
          <Stat label="f(x, y)" value={f(x, y).toFixed(3)} tone="accent" />
          <Stat label="∇f(x, y)" value={`(${gx.toFixed(2)}, ${gy.toFixed(2)})`} />
          <Stat label="|∇f|" value={Math.hypot(gx, gy).toFixed(3)} />
          <Stat label="Directional derivative D_u f" value={du.toFixed(3)} tone={du > 0 ? 'green' : 'red'} />
          <Stat label="Unit direction u" value={`(${dir[0].toFixed(2)}, ${dir[1].toFixed(2)})`} small />
          <Stat label="Critical point" value="(0, 0) — saddle" small />
        </div>
        <div className="note-line">The gradient arrow (green) points uphill, perpendicular to the level curves. The directional derivative is largest when u is parallel to ∇f and zero when u is tangent to a level curve. At the origin ∇f = 0: a saddle point.</div>
      </div>
      <div className="viz-frame">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="Heat map of f(x,y) = (x^2 - y^2)/2 with gradient and directional derivative vectors">
          <rect width={SIZE} height={SIZE} fill="var(--viz-surface)" />
          {fs.map((v, k) => {
            const i = k % N; const j = Math.floor(k / N);
            const t = Math.abs(v) / maxAbs;
            const color = v >= 0 ? `rgba(192, 68, 44, ${(0.08 + 0.55 * t).toFixed(3)})` : `rgba(47, 95, 168, ${(0.08 + 0.55 * t).toFixed(3)})`;
            return <rect key={k} x={PAD + i * cell} y={PAD + j * cell} width={cell + 0.4} height={cell + 0.4} fill={color} />;
          })}
          <line x1={PAD} y1={O[1]} x2={SIZE - PAD} y2={O[1]} stroke="var(--viz-axis)" strokeWidth={1} />
          <line x1={O[0]} y1={PAD} x2={O[0]} y2={SIZE - PAD} stroke="var(--viz-axis)" strokeWidth={1} />
          <Arrow from={P} to={G} color="var(--viz-green)" label="∇f" markerId="grad" />
          <Arrow from={P} to={D} color="var(--viz-purple, #7a4a9a)" width={1.8} label="u" markerId="dir" />
          <circle cx={P[0]} cy={P[1]} r={4.5} fill="var(--viz-ink)" />
          <text x={PAD} y={16} fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">red: f &gt; 0 · blue: f &lt; 0</text>
        </svg>
        <div className="viz-caption"><span style={{ color: 'var(--viz-green)' }}>— gradient ∇f</span><span>— chosen direction u</span></div>
      </div>
    </div>
  );
}

function IntegralMode() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(1.5);
  const [n, setN] = useState(4);
  const reset = () => { setA(2); setB(1.5); setN(4); };
  // Double integral of x^2 + y^2 over [0,a] x [0,b], midpoint rule.
  const exact = (a ** 3 * b + a * b ** 3) / 3;
  const dx = a / n;
  const dy = b / n;
  let sum = 0;
  for (let i = 0; i < n; i += 1) for (let j = 0; j < n; j += 1) {
    const px = (i + 0.5) * dx;
    const py = (j + 0.5) * dy;
    sum += (px * px + py * py) * dx * dy;
  }
  const err = sum - exact;
  const maxF = a * a + b * b;
  const mapX = (px: number) => PAD + (px / a) * (SIZE - 2 * PAD);
  const mapY = (py: number) => SIZE - PAD - (py / b) * (SIZE - 2 * PAD);
  const cells = [];
  for (let i = 0; i < n; i += 1) for (let j = 0; j < n; j += 1) {
    const px = (i + 0.5) * dx;
    const py = (j + 0.5) * dy;
    const val = px * px + py * py;
    const shade = 0.1 + 0.55 * Math.sqrt(val / maxF);
    cells.push(
      <rect key={`${i}-${j}`} x={mapX(i * dx)} y={mapY((j + 1) * dy)} width={(SIZE - 2 * PAD) * (dx / a)} height={(SIZE - 2 * PAD) * (dy / b)} fill={`rgba(192, 68, 44, ${shade.toFixed(3)})`} stroke="var(--viz-surface)" strokeWidth={0.6} />,
    );
  }
  return (
    <div className="widget-grid">
      <div className="controls">
        <div className="formula-line"><Tex display>{'\\iint_D (x^2+y^2)\\,dA = \\dfrac{a^3b+ab^3}{3},\\qquad D=[0,a]\\times[0,b]'}</Tex></div>
        <Slider label="Width a" value={a} min={0.5} max={3} step={0.05} format={(v) => v.toFixed(2)} onChange={setA} accent="blue" />
        <Slider label="Height b" value={b} min={0.5} max={3} step={0.05} format={(v) => v.toFixed(2)} onChange={setB} accent="red" />
        <Slider label="Subdivisions n per axis" value={n} min={1} max={12} step={1} format={(v) => v.toFixed(0)} onChange={(v) => setN(Math.round(v))} />
        <div className="stat-grid">
          <Stat label="Midpoint Riemann sum" value={sum.toFixed(4)} tone="accent" />
          <Stat label="Exact double integral" value={exact.toFixed(4)} />
          <Stat label="Error (sum − exact)" value={err.toFixed(4)} tone={Math.abs(err) < 0.01 ? 'green' : 'red'} />
          <Stat label="Subrectangles" value={`${n * n} cells · ΔA = ${(dx * dy).toFixed(3)}`} small />
        </div>
        <div className="note-line">Each rectangle uses the midpoint value of the integrand. Increasing n shrinks the approximation error; the exact value follows from iterating the inner and outer integrals.</div>
      </div>
      <div className="viz-frame">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="Midpoint Riemann-sum partition of a rectangle for a double integral">
          <rect width={SIZE} height={SIZE} fill="var(--viz-surface)" />
          <rect x={PAD} y={PAD} width={SIZE - 2 * PAD} height={SIZE - 2 * PAD} fill="none" stroke="var(--viz-axis)" strokeWidth={1} />
          {cells}
          <text x={PAD} y={16} fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">[0, {a.toFixed(1)}] × [0, {b.toFixed(1)}] · darker = larger x²+y²</text>
        </svg>
        <div className="viz-caption"><span>{n} × {n} midpoint cells</span><span>shade ∝ √(x²+y²)</span></div>
      </div>
    </div>
  );
}

const MODE_COPY: Record<Mode, { kicker: string; label: string }> = {
  vectors: { kicker: 'Interactive lab · vector geometry', label: 'Space vectors' },
  curve: { kicker: 'Interactive lab · vector functions', label: 'Space curve' },
  gradient: { kicker: 'Interactive lab · partial derivatives', label: 'Gradient & directional derivative' },
  integral: { kicker: 'Interactive lab · multiple integrals', label: 'Double integral' },
};

export function MultivariableExplorer({ mode: initialMode = 'vectors', title, subtitle }: Props) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [resetSignal, setResetSignal] = useState(0);
  const copy = MODE_COPY[mode];
  return (
    <WidgetFrame
      kicker={copy.kicker}
      title={title ?? 'Multivariable calculus explorer'}
      subtitle={subtitle ?? 'Move the parameters and watch the geometry, derivatives and integrals update live.'}
      onReset={() => setResetSignal((s) => s + 1)}
    >
      <div className="var-tabs" style={{ marginBottom: 12 }}>
        <Segmented
          ariaLabel="Multivariable mode"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'vectors', label: 'Vectors' },
            { value: 'curve', label: 'Space curve' },
            { value: 'gradient', label: 'Gradient' },
            { value: 'integral', label: 'Double integral' },
          ]}
        />
      </div>
      {mode === 'vectors' ? <VectorsMode key={resetSignal} /> : null}
      {mode === 'curve' ? <CurveMode key={resetSignal} resetSignal={resetSignal} /> : null}
      {mode === 'gradient' ? <GradientMode key={resetSignal} /> : null}
      {mode === 'integral' ? <IntegralMode key={resetSignal} /> : null}
    </WidgetFrame>
  );
}
