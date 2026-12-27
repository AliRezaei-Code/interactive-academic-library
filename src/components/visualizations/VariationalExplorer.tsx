import { useMemo, useState } from 'react';
import { Segmented, Slider, Stat, WidgetFrame } from '../ui/Controls';
import { Tex } from '../mathematics/Tex';
import { simpson } from '../../engine/mathematics/calculus';

type Mode = 'shortest' | 'brachistochrone';
const G = 9.8;
const PAD = 36;
const SIZE = 280;

function solveCycloidTheta(ratio: number): number {
  let lo = 1e-5; let hi = 2 * Math.PI - 1e-5;
  const f = (th: number) => (1 - Math.cos(th)) / (th - Math.sin(th)) - ratio;
  for (let i = 0; i < 80; i += 1) {
    const mid = (lo + hi) / 2;
    if (f(mid) > 0) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

function cycloidSolution(x1: number, y1: number) {
  const theta = solveCycloidTheta(y1 / x1);
  const a = x1 / (theta - Math.sin(theta));
  const time = Math.sqrt(a / G) * theta;
  const pts: [number, number][] = Array.from({ length: 81 }, (_, i) => {
    const th = (i / 80) * theta;
    return [a * (th - Math.sin(th)), a * (1 - Math.cos(th))];
  });
  return { theta, a, time, pts };
}

/** Descent time for y(x) = x + c x (1 − x), endpoints (0,0) → (1,1), using x = u² to remove the endpoint singularity. */
function trialTime(c: number): number {
  if (1 + c <= 1e-6) return Infinity;
  const integrand = (u: number) => {
    const x = u * u;
    const y = x + c * x * (1 - x);
    if (y <= 1e-14) return Infinity;
    const dydx = 1 + c * (1 - 2 * x);
    const factor = 2 * u * Math.sqrt((1 + dydx * dydx) / (2 * G * y));
    if (u < 1e-10) return 2 * Math.sqrt((1 + (1 + c) ** 2) / (2 * G * (1 + c)));
    return factor;
  };
  const t = simpson(integrand, 0, 1, 400);
  return Number.isFinite(t) ? t : Infinity;
}

export function VariationalExplorer({ title = 'Optimizing over curves: functionals in action', subtitle }: { title?: string; subtitle?: string }) {
  const [mode, setMode] = useState<Mode>('shortest');
  const [eps, setEps] = useState(0.3);
  const [c, setC] = useState(0);

  const reset = () => { setEps(0.3); setC(0); };

  // Shortest path data
  const shortest = useMemo(() => {
    const y = (x: number) => x + eps * Math.sin(Math.PI * x);
    const dydx = (x: number) => 1 + eps * Math.PI * Math.cos(Math.PI * x);
    const length = simpson((x) => Math.sqrt(1 + dydx(x) ** 2), 0, 1, 200);
    const pts: [number, number][] = Array.from({ length: 81 }, (_, i) => {
      const x = i / 80; return [x, y(x)];
    });
    return { length, straight: Math.SQRT2, pts };
  }, [eps]);

  // Brachistochrone data
  const brach = useMemo(() => {
    const cyc = cycloidSolution(1, 1);
    const straightTime = 2 / Math.sqrt(G);
    const trial = trialTime(c);
    // Best c in this family (grid + golden refinement around best)
    let bestC = 0; let bestT = Infinity;
    for (let cc = -0.8; cc <= 2.5; cc += 0.02) {
      const t = trialTime(cc);
      if (t < bestT) { bestT = t; bestC = cc; }
    }
    let lo = bestC - 0.03; let hi = bestC + 0.03;
    for (let i = 0; i < 25; i += 1) {
      const m1 = lo + (hi - lo) / 3; const m2 = hi - (hi - lo) / 3;
      if (trialTime(m1) < trialTime(m2)) hi = m2; else lo = m1;
    }
    const refinedC = (lo + hi) / 2; const refinedT = trialTime(refinedC);
    const trialPts: [number, number][] = Array.from({ length: 81 }, (_, i) => {
      const x = i / 80; return [x, x + c * x * (1 - x)];
    });
    return { cyc, straightTime, trial, bestC: refinedC, bestT: refinedT, trialPts };
  }, [c]);

  const mapPt = (p: [number, number], yDown: boolean): [number, number] => {
    const xmin = mode === 'shortest' ? -0.1 : 0; const xmax = 1.05;
    const ymin = mode === 'shortest' ? -0.5 : 0; const ymax = mode === 'shortest' ? 1.5 : 1.05;
    const px = PAD + ((p[0] - xmin) / (xmax - xmin)) * (SIZE - PAD - 12);
    const frac = (p[1] - ymin) / (ymax - ymin);
    const py = yDown ? PAD + frac * (SIZE - PAD - 12) : SIZE - PAD - frac * (SIZE - PAD - 12);
    return [px, py];
  };

  return (
    <WidgetFrame kicker="Interactive lab · calculus of variations" title={title} subtitle={subtitle ?? 'A functional takes an entire curve and returns one number. Move the shape parameter and watch the functional change.'} onReset={reset}>
      <div className="var-tabs" style={{ marginBottom: 12 }}>
        <Segmented
          ariaLabel="Variational problem"
          value={mode}
          onChange={(m) => { setMode(m); setEps(0.3); setC(0); }}
          options={[
            { value: 'shortest', label: 'Shortest path' },
            { value: 'brachistochrone', label: 'Brachistochrone' },
          ]}
        />
      </div>
      {mode === 'shortest' ? (
        <div className="widget-grid">
          <div className="controls">
            <div className="formula-line"><Tex display>{'L[y] = \\int_0^1 \\sqrt{1 + y\'^{2}}\\,dx'}</Tex></div>
            <Slider label="Bowing ε in y = x + ε sin(πx)" value={eps} min={-1} max={1} step={0.01} format={(v) => v.toFixed(2)} onChange={setEps} accent="red" />
            <div className="stat-grid">
              <Stat label="Length L(ε)" value={shortest.length.toFixed(5)} tone="accent" />
              <Stat label="Straight-line length √2" value={shortest.straight.toFixed(5)} />
              <Stat label="Excess ΔL" value={(shortest.length - shortest.straight).toFixed(5)} tone={Math.abs(shortest.length - shortest.straight) < 1e-5 ? 'green' : undefined} />
              <Stat label="Stationary curve" value="y = x (straight line)" small />
            </div>
            <div className="note-line">
              The Euler–Lagrange equation for <Tex>{'F = \\sqrt{1+y\'^2}'}</Tex> simplifies to <Tex>{'y\'\' = 0'}</Tex>, whose solutions are straight lines. In this symmetric one-parameter family, ε = 0 is the unique minimum.
            </div>
          </div>
          <div className="viz-frame">
            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="Straight line versus bowed trial path between two fixed endpoints">
              <rect width={SIZE} height={SIZE} fill="var(--viz-surface)" />
              {[0, 0.25, 0.5, 0.75, 1].map((g) => (
                <g key={g}>
                  <line x1={mapPt([g, 0], false)[0]} y1={PAD} x2={mapPt([g, 0], false)[0]} y2={SIZE - PAD} stroke="var(--viz-grid)" />
                  <line x1={PAD} y1={mapPt([0, g], false)[1]} x2={SIZE - 12} y2={mapPt([0, g], false)[1]} stroke="var(--viz-grid)" />
                </g>
              ))}
              <line x1={PAD} y1={SIZE - PAD} x2={SIZE - 12} y2={SIZE - PAD} stroke="var(--viz-axis)" />
              <line x1={PAD} y1={PAD} x2={PAD} y2={SIZE - PAD} stroke="var(--viz-axis)" />
              <polyline points={[mapPt([0, 0], false), mapPt([1, 1], false)].map((p) => p.join(',')).join(' ')} stroke="var(--viz-blue)" strokeWidth={2} strokeDasharray="5 4" fill="none" />
              <polyline points={shortest.pts.map((p) => mapPt(p, false).join(',')).join(' ')} stroke="var(--viz-red)" strokeWidth={2.4} fill="none" />
              <circle cx={mapPt([0, 0], false)[0]} cy={mapPt([0, 0], false)[1]} r={4.5} fill="var(--viz-ink)" />
              <circle cx={mapPt([1, 1], false)[0]} cy={mapPt([1, 1], false)[1]} r={4.5} fill="var(--viz-ink)" />
              <text x={SIZE - 12} y={20} textAnchor="end" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-ink)">y(x) · endpoints fixed</text>
            </svg>
            <div className="viz-caption"><span style={{ color: 'var(--viz-blue)' }}>— — straight line (y = x)</span><span style={{ color: 'var(--viz-red)' }}>— trial curve</span></div>
          </div>
        </div>
      ) : (
        <div className="widget-grid">
          <div className="controls">
            <div className="formula-line"><Tex display>{'T[y] = \\int_0^1 \\frac{\\sqrt{1+y\'^{2}}}{\\sqrt{2 g y}}\\,dx'}</Tex></div>
            <Slider label="Shape c in y = x + c·x(1 − x)" value={c} min={-0.8} max={2.5} step={0.02} format={(v) => v.toFixed(2)} onChange={setC} accent="red" />
            <div className="stat-grid">
              <Stat label="Trial descent time T(c)" value={Number.isFinite(brach.trial) ? `${brach.trial.toFixed(4)} s` : 'diverges'} tone="accent" />
              <Stat label="Best c in this family" value={`c ≈ ${brach.bestC.toFixed(3)} · ${brach.bestT.toFixed(4)} s`} small />
              <Stat label="Straight ramp" value={`${brach.straightTime.toFixed(4)} s`} />
              <Stat label="Cycloid (true optimum)" value={`${brach.cyc.time.toFixed(4)} s`} tone="green" />
            </div>
            <div className="note-line">
              Descent time from rest is a functional of the whole curve. The cycloid is the true minimizer here; it begins with a vertical drop (steep early) and beats both the straight ramp and the best curve in our polynomial family. Try c ≈ 1: steeper start, shorter time.
            </div>
            <div className="note-line">
              Unlike the shortest-path problem, this integrand does not depend explicitly on <Tex>{'x'}</Tex>, so the Beltrami identity <Tex>{'F - y\'F_{y\'} = \\text{const}'}</Tex> gives a first integral whose solutions are cycloids.
            </div>
          </div>
          <div className="viz-frame">
            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="Straight ramp, trial curve and cycloid for the brachistochrone problem; y points downward">
              <rect width={SIZE} height={SIZE} fill="var(--viz-surface)" />
              {[0, 0.25, 0.5, 0.75, 1].map((g) => (
                <g key={g}>
                  <line x1={mapPt([g, 0], true)[0]} y1={PAD} x2={mapPt([g, 0], true)[0]} y2={SIZE - PAD} stroke="var(--viz-grid)" />
                  <line x1={PAD} y1={mapPt([0, g], true)[1]} x2={SIZE - 12} y2={mapPt([0, g], true)[1]} stroke="var(--viz-grid)" />
                </g>
              ))}
              <line x1={PAD} y1={PAD} x2={PAD} y2={SIZE - PAD} stroke="var(--viz-axis)" />
              <line x1={PAD} y1={PAD} x2={SIZE - 12} y2={PAD} stroke="var(--viz-axis)" />
              <polyline points={[mapPt([0, 0], true), mapPt([1, 1], true)].map((p) => p.join(',')).join(' ')} stroke="var(--viz-blue)" strokeWidth={1.8} strokeDasharray="5 4" fill="none" />
              <polyline points={brach.cyc.pts.map((p) => mapPt(p, true).join(',')).join(' ')} stroke="var(--viz-green)" strokeWidth={2.2} fill="none" />
              <polyline points={brach.trialPts.map((p) => mapPt(p, true).join(',')).join(' ')} stroke="var(--viz-red)" strokeWidth={2.3} fill="none" />
              <circle cx={mapPt([0, 0], true)[0]} cy={mapPt([0, 0], true)[1]} r={4.5} fill="var(--viz-ink)" />
              <circle cx={mapPt([1, 1], true)[0]} cy={mapPt([1, 1], true)[1]} r={4.5} fill="var(--viz-ink)" />
              <text x={PAD + 4} y={SIZE - 8} fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">x →</text>
              <text x={SIZE - 12} y={PAD + 18} textAnchor="end" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">y ↓ (down)</text>
            </svg>
            <div className="viz-caption"><span style={{ color: 'var(--viz-blue)' }}>— — straight ramp</span><span style={{ color: 'var(--viz-red)' }}>— trial family</span><span style={{ color: 'var(--viz-green)' }}>— cycloid</span></div>
          </div>
        </div>
      )}
    </WidgetFrame>
  );
}
