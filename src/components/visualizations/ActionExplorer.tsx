import { useMemo, useState } from 'react';
import { Slider, Stat, WidgetFrame } from '../ui/Controls';
import { Tex } from '../mathematics/Tex';
import { simpson } from '../../engine/mathematics/calculus';

interface Props {
  mass?: number;
  epsilon?: number;
  title?: string;
  subtitle?: string;
}

const W1 = 280;
const H1 = 260;
const PAD = 34;

function pathX(t: number, eps: number): number {
  return t + eps * Math.sin(Math.PI * t);
}

function mapPath(t: number, x: number): [number, number] {
  const xmin = -0.8; const xmax = 2.4;
  const px = PAD + (t - 0) * (W1 - PAD - 10);
  const py = H1 - PAD - ((x - xmin) / (xmax - xmin)) * (H1 - PAD - 14);
  return [px, py];
}

export function ActionExplorer({ mass: initialMass = 1, epsilon: initialEps = 0.3, title = "Why the straight path minimizes free-particle action", subtitle }: Props) {
  const [mass, setMass] = useState(initialMass);
  const [eps, setEps] = useState(initialEps);

  const reset = () => { setMass(initialMass); setEps(initialEps); };

  const S = useMemo(() => {
    // S = ∫₀¹ ½ m (1 + ε π cos πt)² dt
    const integrand = (t: number) => 0.5 * mass * (1 + eps * Math.PI * Math.cos(Math.PI * t)) ** 2;
    return simpson(integrand, 0, 1, 200);
  }, [mass, eps]);
  const S0 = 0.5 * mass;
  const delta = S - S0;

  const pathPts = useMemo(() => Array.from({ length: 121 }, (_, i) => {
    const t = i / 120;
    return { t, x: pathX(t, eps), px: mapPath(t, pathX(t, eps)) };
  }), [eps]);
  const straightPts = useMemo(() => Array.from({ length: 2 }, (_, i) => {
    const t = i;
    return mapPath(t, t);
  }), []);
  const actualPts = useMemo(() => Array.from({ length: 61 }, (_, i) => {
    const t = i / 60;
    return mapPath(t, t);
  }), []);

  // S(ε) curve
  const W2 = 260; const H2 = 220; const P2 = 34;
  const epsMin = -1.5; const epsMax = 1.5;
  const sMax = 0.5 * mass * (1 + (epsMax * Math.PI) ** 2 / 2);
  const sx = (e: number) => P2 + ((e - epsMin) / (epsMax - epsMin)) * (W2 - P2 - 10);
  const sy = (s: number) => H2 - P2 - (s / sMax) * (H2 - P2 - 14);
  const curve = Array.from({ length: 81 }, (_, i) => {
    const e = epsMin + (i / 80) * (epsMax - epsMin);
    return [sx(e), sy(0.5 * mass * (1 + (e * Math.PI) ** 2 / 2))] as const;
  });

  return (
    <WidgetFrame kicker="Interactive lab · least action" title={title} subtitle={subtitle ?? 'Compare the true trajectory x(t) = t with a trial path x(t) = t + ε sin(πt). Both start at 0 and end at 1 at time T = 1.'} onReset={reset}>
      <div className="widget-grid">
        <div className="controls">
          <div className="formula-line">
            <Tex display>{'S[x] = \\int_0^1 \\tfrac12 m\\,\\dot x^2\\,dt'}</Tex>
          </div>
          <Slider label="Mass m" value={mass} min={0.5} max={3} step={0.1} unit="kg" format={(v) => v.toFixed(1)} onChange={setMass} />
          <Slider label="Trial distortion ε" value={eps} min={-1.5} max={1.5} step={0.01} format={(v) => (v >= 0 ? '+' : '') + v.toFixed(2)} onChange={setEps} accent="red" />
          <div className="stat-grid">
            <Stat label="Action of trial path S(ε)" value={S.toFixed(4)} tone="accent" />
            <Stat label="Action of true path S(0)" value={S0.toFixed(4)} />
            <Stat label="Excess ΔS = S(ε) − S(0)" value={delta.toFixed(4)} tone={Math.abs(delta) < 1e-4 ? 'green' : undefined} />
            <Stat label="Strict minimum at" value="ε = 0" tone="green" />
          </div>
          <div className="note-line">
            Because <Tex>{'x(t) = t + \\varepsilon\\sin(\\pi t)'}</Tex> has <Tex>{'\\dot x = 1 + \\varepsilon\\pi\\cos(\\pi t)'}</Tex>, the action evaluates exactly to <Tex>{'S(\\varepsilon) = \\tfrac12 m\\left(1 + \\tfrac12\\pi^2\\varepsilon^2\\right)'}</Tex>. The linear term vanishes: the true path is <em>stationary</em>, and here the second variation is positive, so it is a minimum.
          </div>
          <div className="note-line">
            The equations of motion are recovered by demanding stationarity for <em>every</em> admissible variation, not just this one-parameter family. That gives the Euler–Lagrange equation.
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 10 }}>
          <div>
            <div className="viz-frame">
              <svg viewBox={`0 0 ${W1} ${H1}`} role="img" aria-label="Space-time plot of the true straight path and the distorted trial path">
                <rect width={W1} height={H1} fill="var(--viz-surface)" />
                {[0, 0.5, 1].map((t) => (
                  <g key={t}>
                    <line x1={mapPath(t, -0.8)[0]} y1={14} x2={mapPath(t, -0.8)[0]} y2={H1 - PAD} stroke="var(--viz-grid)" />
                    <text x={mapPath(t, -0.8)[0]} y={H1 - PAD + 16} textAnchor="middle" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">t = {t}</text>
                  </g>
                ))}
                {[0, 0.5, 1, 1.5, 2].map((x) => (
                  <g key={x}>
                    <line x1={PAD} y1={mapPath(0, x)[1]} x2={W1 - 10} y2={mapPath(0, x)[1]} stroke="var(--viz-grid)" />
                    <text x={PAD - 6} y={mapPath(0, x)[1] + 3} textAnchor="end" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">{x}</text>
                  </g>
                ))}
                <line x1={PAD} y1={H1 - PAD} x2={W1 - 10} y2={H1 - PAD} stroke="var(--viz-axis)" />
                <line x1={PAD} y1={14} x2={PAD} y2={H1 - PAD} stroke="var(--viz-axis)" />
                <polyline points={actualPts.map((p) => p.join(',')).join(' ')} fill="none" stroke="var(--viz-blue)" strokeWidth={2} strokeDasharray="5 4" />
                <polyline points={pathPts.map((p) => p.px.join(',')).join(' ')} fill="none" stroke="var(--viz-red)" strokeWidth={2.4} />
                <circle cx={straightPts[0][0]} cy={straightPts[0][1]} r={4.5} fill="var(--viz-ink)" />
                <circle cx={straightPts[1][0]} cy={straightPts[1][1]} r={4.5} fill="var(--viz-ink)" />
                <text x={W1 - 12} y={20} textAnchor="end" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-ink)">x(t)</text>
              </svg>
              <div className="viz-caption"><span style={{ color: 'var(--viz-blue)' }}>— — true path x = t</span><span style={{ color: 'var(--viz-red)' }}>— trial path (ε = {eps.toFixed(2)})</span></div>
            </div>
          </div>
          <div>
            <div className="viz-frame">
              <svg viewBox={`0 0 ${W2} ${H2}`} role="img" aria-label="Action as a function of the distortion epsilon, a convex parabola">
                <rect width={W2} height={H2} fill="var(--viz-surface)" />
                <line x1={P2} y1={H2 - P2} x2={W2 - 8} y2={H2 - P2} stroke="var(--viz-axis)" />
                <line x1={P2} y1={12} x2={P2} y2={H2 - P2} stroke="var(--viz-axis)" />
                <line x1={sx(0)} y1={12} x2={sx(0)} y2={H2 - P2} stroke="var(--viz-axis)" strokeDasharray="2 4" opacity={0.7} />
                <polyline points={curve.map((p) => p.join(',')).join(' ')} fill="none" stroke="var(--viz-blue)" strokeWidth={2.2} />
                <line x1={sx(eps)} y1={sy(S)} x2={sx(eps)} y2={H2 - P2} stroke="var(--viz-red)" strokeDasharray="3 3" />
                <circle cx={sx(eps)} cy={sy(S)} r={5} fill="var(--viz-red)" stroke="#fff" strokeWidth={1.2} />
                <circle cx={sx(0)} cy={sy(S0)} r={4} fill="var(--viz-green)" stroke="#fff" strokeWidth={1.2} />
                {[-1, 0, 1].map((e) => (
                  <text key={e} x={sx(e)} y={H2 - P2 + 16} textAnchor="middle" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">{e}</text>
                ))}
                <text x={W2 - 8} y={H2 - 8} textAnchor="end" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-ink)">ε · S(ε)</text>
              </svg>
              <div className="viz-caption"><span>S(ε) = ½m(1 + ½π²ε²)</span><span>minimum at ε = 0</span></div>
            </div>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}
