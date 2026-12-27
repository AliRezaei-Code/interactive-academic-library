import { useEffect, useMemo, useRef, useState } from 'react';
import { Slider, Stat, WidgetFrame } from '../ui/Controls';
import { gradientDescent } from '../../engine/mathematics/calculus';
import { useTheme } from '../../hooks/useTheme';

type FnKey = 'bowl' | 'saddle' | 'rosenbrock' | 'ripple';

interface FnDef {
  label: string;
  f: (x: number, y: number) => number;
  grad: (x: number, y: number) => [number, number];
  start: [number, number];
  lr: number;
  note: string;
}

const FUNCS: Record<FnKey, FnDef> = {
  bowl: {
    label: 'Anisotropic bowl',
    f: (x, y) => 0.6 * x * x + 1.8 * y * y,
    grad: (x, y) => [1.2 * x, 3.6 * y],
    start: [2.2, 1.9],
    lr: 0.2,
    note: 'A convex quadratic. Level sets are ellipses; gradient descent zig-zags when curvature differs across directions.',
  },
  saddle: {
    label: 'Saddle point',
    f: (x, y) => 0.4 * x * x - 0.4 * y * y,
    grad: (x, y) => [0.8 * x, -0.8 * y],
    start: [2.0, 0.25],
    lr: 0.15,
    note: 'The origin is a stationary point but not a minimum. Along x the curvature is positive; along y it is negative, so descent escapes in y.',
  },
  rosenbrock: {
    label: 'Rosenbrock valley',
    f: (x, y) => (1 - x) * (1 - x) + 8 * (y - x * x) * (y - x * x),
    grad: (x, y) => [-2 * (1 - x) - 32 * x * (y - x * x), 16 * (y - x * x)],
    start: [-1.5, 1.6],
    lr: 0.002,
    note: 'A curved, narrow valley. The global minimum is at (1, 1); small learning rates crawl along the valley wall, large ones overshoot.',
  },
  ripple: {
    label: 'Rippled bowl',
    f: (x, y) => 0.25 * (x * x + y * y) + 0.45 * Math.sin(2 * x) * Math.sin(2 * y),
    grad: (x, y) => [0.5 * x + 0.9 * Math.cos(2 * x) * Math.sin(2 * y), 0.5 * y + 0.9 * Math.sin(2 * x) * Math.cos(2 * y)],
    start: [-2.2, 1.9],
    lr: 0.12,
    note: 'A non-convex landscape with several local minima. Which basin you land in depends on where you start.',
  },
};

const SIZE = 420;
const LO = -2.7;
const HI = 2.7;

function hexToRgb(hex: string): [number, number, number] {
  let h = hex.trim();
  if (!h.startsWith('#')) return [80, 80, 80];
  if (h.length === 4) h = `#${h[1]}${h[1]}${h[2]}${h[2]}${h[3]}${h[3]}`;
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function GradientDescentLab({ title = 'Gradient descent on real landscapes', subtitle }: { title?: string; subtitle?: string }) {
  const { resolved } = useTheme();
  const [fnKey, setFnKey] = useState<FnKey>('bowl');
  const [lr, setLr] = useState(FUNCS.bowl.lr);
  const [steps, setSteps] = useState(60);
  const [start, setStart] = useState<[number, number]>(FUNCS.bowl.start);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const fn = FUNCS[fnKey];
  const reset = () => { const d = FUNCS.bowl; setFnKey('bowl'); setLr(d.lr); setSteps(60); setStart(d.start); };
  const choose = (k: FnKey) => { const d = FUNCS[k]; setFnKey(k); setLr(d.lr); setStart(d.start); };

  const run = useMemo(() => {
    const res = gradientDescent({
      f: (v) => fn.f(v[0], v[1]),
      grad: (v) => fn.grad(v[0], v[1]),
      x0: start,
      learningRate: lr,
      steps,
      tolerance: 1e-4,
    });
    const last = res.history[res.history.length - 1];
    const g = fn.grad(last.x[0], last.x[1]);
    const diverged = !Number.isFinite(last.f) || Math.abs(last.x[0]) > 50 || Math.abs(last.x[1]) > 50 || last.f > 1e6;
    return {
      history: res.history,
      converged: res.converged,
      diverged,
      used: res.history.length - 1,
      finalF: last.f,
      finalGrad: Math.hypot(g[0], g[1]),
      startF: fn.f(start[0], start[1]),
    };
  }, [fn, start, lr, steps]);

  // Heatmap
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const style = getComputedStyle(document.documentElement);
    const low = hexToRgb(style.getPropertyValue('--viz-surface') || '#ffffff');
    const high = hexToRgb(style.getPropertyValue('--viz-blue') || '#2f5cb5');
    const mid = hexToRgb(style.getPropertyValue('--viz-red') || '#c14a32');
    const N = 104;
    const off = document.createElement('canvas');
    off.width = N; off.height = N;
    const octx = off.getContext('2d');
    if (!octx) return;
    const img = octx.createImageData(N, N);
    const values: number[] = [];
    for (let r = 0; r < N; r += 1) {
      const y = HI - ((r + 0.5) / N) * (HI - LO);
      for (let c = 0; c < N; c += 1) {
        const x = LO + ((c + 0.5) / N) * (HI - LO);
        const fv = fn.f(x, y);
        values.push(Number.isFinite(fv) ? fv : 1e9);
      }
    }
    const finite = values.filter((v) => v < 1e8);
    const vmin = Math.min(...finite); const vmax = Math.max(...finite);
    // nonlinear scaling (sqrt) emphasises low-lying valleys
    for (let i = 0; i < values.length; i += 1) {
      const t = Math.pow(Math.max(0, Math.min(1, (values[i] - vmin) / Math.max(1e-9, vmax - vmin))), 0.45);
      let rC: number; let gC: number; let bC: number;
      if (t < 0.35) {
        const u = t / 0.35;
        rC = low[0] + (mid[0] - low[0]) * u * 0.32; gC = low[1] + (mid[1] - low[1]) * u * 0.32; bC = low[2] + (mid[2] - low[2]) * u * 0.32;
      } else {
        const u = (t - 0.35) / 0.65;
        const a = [low[0] + (mid[0] - low[0]) * 0.32, low[1] + (mid[1] - low[1]) * 0.32, low[2] + (mid[2] - low[2]) * 0.32];
        rC = a[0] + (high[0] - a[0]) * u; gC = a[1] + (high[1] - a[1]) * u; bC = a[2] + (high[2] - a[2]) * u;
      }
      img.data[i * 4] = rC; img.data[i * 4 + 1] = gC; img.data[i * 4 + 2] = bC; img.data[i * 4 + 3] = 255;
    }
    octx.putImageData(img, 0, 0);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = true;
    ctx.clearRect(0, 0, SIZE, SIZE);
    ctx.drawImage(off, 0, 0, SIZE, SIZE);
    // contour for f = 0 if domain spans zero
    if (vmin < 0 && vmax > 0) {
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      const M = 90;
      for (let r = 0; r < M; r += 1) for (let c = 0; c < M; c += 1) {
        const x0 = LO + (c / M) * (HI - LO); const x1 = LO + ((c + 1) / M) * (HI - LO);
        const y0 = HI - (r / M) * (HI - LO); const y1 = HI - ((r + 1) / M) * (HI - LO);
        const a = fn.f(x0, y0); const b = fn.f(x1, y0); const cc = fn.f(x0, y1); const d = fn.f(x1, y1);
        if ((a < 0) !== (b < 0)) { ctx.moveTo(((c + 0.5) / M) * SIZE, (r / M) * SIZE); ctx.lineTo(((c + 0.5) / M) * SIZE, ((r + 1) / M) * SIZE); }
        if ((a < 0) !== (cc < 0)) { ctx.moveTo((c / M) * SIZE, ((r + 0.5) / M) * SIZE); ctx.lineTo(((c + 1) / M) * SIZE, ((r + 0.5) / M) * SIZE); }
        void d;
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }, [fn, resolved]);

  const toPx = (p: number[]): [number, number] => [((p[0] - LO) / (HI - LO)) * SIZE, ((HI - p[1]) / (HI - LO)) * SIZE];
  const clampedHistory = run.history.slice(0, 200);
  const polyline = clampedHistory.map((h) => toPx(h.x));
  const startPx = toPx(start);
  const lastPoint = clampedHistory[clampedHistory.length - 1];
  const lastPx = toPx(lastPoint.x);

  const onPlotClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = LO + ((e.clientX - rect.left) / rect.width) * (HI - LO);
    const y = HI - ((e.clientY - rect.top) / rect.height) * (HI - LO);
    if (Number.isFinite(x) && Number.isFinite(y)) setStart([Math.round(x * 100) / 100, Math.round(y * 100) / 100]);
  };

  const statusText = run.diverged ? 'Diverged' : run.converged ? 'Converged' : 'Not yet converged';
  const statusTone = run.diverged ? 'red' : run.converged ? 'green' : 'accent';

  return (
    <WidgetFrame kicker="Interactive lab · optimization" title={title} subtitle={subtitle ?? 'Click anywhere on the landscape to choose a starting point. The path is computed by real gradient steps.'} onReset={reset}>
      <div className="widget-grid">
        <div className="controls">
          <div className="controls-section">
            <div className="eyebrow">Landscape</div>
            <div className="preset-row">
              {(Object.keys(FUNCS) as FnKey[]).map((k) => (
                <button key={k} type="button" className={`preset-btn${fnKey === k ? ' active' : ''}`} onClick={() => choose(k)}>{FUNCS[k].label}</button>
              ))}
            </div>
            <div className="formula-line" style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, lineHeight: 1.5 }}>{functionFormula(fnKey)}</div>
          </div>
          <div className="controls-section">
            <Slider label="Learning rate η" value={lr} min={0.001} max={0.4} step={0.001} format={(v) => v.toFixed(3)} onChange={setLr} />
            <Slider label="Steps" value={steps} min={5} max={300} step={5} format={(v) => String(Math.round(v))} onChange={setSteps} />
            <Slider label="Start x₀" value={start[0]} min={-2.6} max={2.6} step={0.05} format={(v) => v.toFixed(2)} onChange={(v) => setStart([v, start[1]])} accent="blue" />
            <Slider label="Start y₀" value={start[1]} min={-2.6} max={2.6} step={0.05} format={(v) => v.toFixed(2)} onChange={(v) => setStart([start[0], v])} accent="blue" />
          </div>
          <div className="stat-grid">
            <Stat label="Initial f(x₀)" value={Number.isFinite(run.startF) ? run.startF.toFixed(3) : '—'} />
            <Stat label="Final f(x)" value={run.diverged ? 'diverged' : run.finalF.toFixed(4)} tone={statusTone as 'accent' | 'green' | 'red'} />
            <Stat label="Final ‖∇f‖" value={run.diverged ? '—' : run.finalGrad.toExponential(2)} />
            <Stat label="Status" value={`${statusText} · ${run.used} steps`} tone={statusTone as 'accent' | 'green' | 'red'} small />
          </div>
          <div className="note-line">{fn.note}</div>
          {run.diverged ? <div className="warn-line">The iterates left the plotted region and the objective is blowing up. Reduce the learning rate — or note that this landscape is unbounded below along the displayed direction, so no minimum exists there.</div> : null}
          {!run.diverged && !run.converged ? <div className="note-line">After {steps} steps the gradient is still {run.finalGrad.toExponential(2)}. Try more steps, a different learning rate, or another starting point.</div> : null}
        </div>
        <div>
          <div className="viz-frame" style={{ position: 'relative' }}>
            <canvas ref={canvasRef} width={SIZE} height={SIZE} style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true" />
            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', cursor: 'crosshair' }} onClick={onPlotClick} role="img" aria-label={`Gradient descent trajectory on the ${fn.label}`}>
              <polyline points={polyline.map((p) => p.join(',')).join(' ')} fill="none" stroke="var(--viz-red)" strokeWidth={2} strokeLinejoin="round" opacity={0.95} />
              {polyline.slice(0, -1).filter((_, i) => i % Math.max(1, Math.floor(polyline.length / 14)) === 0).map((p, i) => (
                <circle key={i} cx={p[0]} cy={p[1]} r={2.2} fill="#fff" stroke="var(--viz-red)" strokeWidth={1.2} />
              ))}
              <circle cx={startPx[0]} cy={startPx[1]} r={6} fill="var(--viz-green)" stroke="#fff" strokeWidth={1.5} />
              <circle cx={lastPx[0]} cy={lastPx[1]} r={5.5} fill="var(--viz-red)" stroke="#fff" strokeWidth={1.5} />
              <circle cx={lastPx[0]} cy={lastPx[1]} r={11} fill="none" stroke="var(--viz-red)" strokeWidth={1} opacity={0.5} />
            </svg>
            <div className="viz-caption"><span>Heatmap: low f (dark) → high f (blue) · click to set the start</span><span>start ● green · final ● red</span></div>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}

function functionFormula(k: FnKey): string {
  if (k === 'bowl') return 'f(x, y) = 0.6x² + 1.8y²   ·   ∇f = (1.2x, 3.6y)';
  if (k === 'saddle') return 'f(x, y) = 0.4x² − 0.4y²   ·   ∇f = (0.8x, −0.8y)';
  if (k === 'rosenbrock') return 'f(x, y) = (1 − x)² + 8(y − x²)²';
  return 'f(x, y) = 0.25(x² + y²) + 0.45 sin(2x) sin(2y)';
}
