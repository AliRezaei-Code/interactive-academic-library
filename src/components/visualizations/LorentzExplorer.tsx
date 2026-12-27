import { useMemo, useState } from 'react';
import { Slider, Stat, WidgetFrame } from '../ui/Controls';
import { Tex } from '../mathematics/Tex';

const W = 460;
const H = 460;
const SCALE = 48;
const CX = W / 2;
const CY = H / 2 + 10;
const toPx = (x: number, ct: number): [number, number] => [CX + x * SCALE, CY - ct * SCALE];

export function LorentzExplorer({ title = 'Lorentz boosts and the invariant interval', subtitle }: { title?: string; subtitle?: string }) {
  const [beta, setBeta] = useState(0.6);
  const [ct, setCt] = useState(2.4);
  const [x, setX] = useState(1.2);

  const reset = () => { setBeta(0.6); setCt(2.4); setX(1.2); };

  const model = useMemo(() => {
    const b = Math.max(0, Math.min(0.95, beta));
    const gamma = 1 / Math.sqrt(1 - b * b);
    const ctP = gamma * (ct - b * x);
    const xP = gamma * (x - b * ct);
    const s2 = ct * ct - x * x;
    const s2P = ctP * ctP - xP * xP;
    const kind = Math.abs(s2) < 1e-8 ? 'lightlike (on the light cone)' : s2 > 0 ? 'timelike (inside the light cone)' : 'spacelike (outside the light cone)';
    return { b, gamma, ctP, xP, s2, s2P, kind };
  }, [beta, ct, x]);

  const [ex, ey] = toPx(x, ct);
  const [xAxisEnd] = toPx(4.6, 0);
  const [yAxisTop] = toPx(0, 4.6);
  const [yAxisBottom] = toPx(0, -4.6);
  const [lcUpRightX, lcUpRightY] = toPx(4.5, 4.5);
  const [lcDownLeftX, lcDownLeftY] = toPx(-4.5, -4.5);
  const [lcUpLeftX, lcUpLeftY] = toPx(-4.5, 4.5);
  const [lcDownRightX, lcDownRightY] = toPx(4.5, -4.5);

  // Primed axes directions in lab coordinates
  const dirXp: [number, number] = [model.gamma, model.gamma * model.b]; // x' = 1, ct' = 0
  const dirCtp: [number, number] = [model.gamma * model.b, model.gamma]; // x' = 0, ct' = 1
  const projXp: [number, number] = [model.xP * dirXp[0], model.xP * dirXp[1]];
  const projCtp: [number, number] = [model.ctP * dirCtp[0], model.ctP * dirCtp[1]];

  const lineFromOrigin = (dx: number, dy: number, length: number, color: string, width: number, dash?: string) => {
    const [x2, y2] = toPx(dx * length, dy * length);
    return <line x1={CX} y1={CY} x2={x2} y2={y2} stroke={color} strokeWidth={width} strokeDasharray={dash} />;
  };

  // Draw primed coordinate grid lines at integer ticks x' and ct' for illustration (a few lines)
  const primedGrid: React.ReactNode[] = [];
  for (let k = -4; k <= 4; k += 1) {
    if (k === 0) continue;
    const baseCtp: [number, number] = [k * dirCtp[0], k * dirCtp[1]];
    const a1 = toPx(baseCtp[0] - 4.4 * dirXp[0], baseCtp[1] - 4.4 * dirXp[1]);
    const a2 = toPx(baseCtp[0] + 4.4 * dirXp[0], baseCtp[1] + 4.4 * dirXp[1]);
    primedGrid.push(<line key={`gx-${k}`} x1={a1[0]} y1={a1[1]} x2={a2[0]} y2={a2[1]} stroke="var(--viz-blue)" strokeWidth={0.6} opacity={0.25} />);
    const baseXp: [number, number] = [k * dirXp[0], k * dirXp[1]];
    const b1 = toPx(baseXp[0] - 4.4 * dirCtp[0], baseXp[1] - 4.4 * dirCtp[1]);
    const b2 = toPx(baseXp[0] + 4.4 * dirCtp[0], baseXp[1] + 4.4 * dirCtp[1]);
    primedGrid.push(<line key={`gct-${k}`} x1={b1[0]} y1={b1[1]} x2={b2[0]} y2={b2[1]} stroke="var(--viz-blue)" strokeWidth={0.6} opacity={0.25} />);
  }

  return (
    <WidgetFrame kicker="Interactive lab · special relativity" title={title} subtitle={subtitle ?? 'Units: c = 1. Drag the boost β and move event B. The interval s² = ct² − x² stays the same in every inertial frame.'} onReset={reset}>
      <div className="widget-grid wide-controls">
        <div className="controls">
          <Slider label="Boost speed β = v/c" value={beta} min={0} max={0.95} step={0.01} format={(v) => v.toFixed(2)} onChange={setBeta} />
          <Slider label="Event B: time coordinate ct" value={ct} min={0} max={4.2} step={0.05} format={(v) => v.toFixed(2)} onChange={setCt} />
          <Slider label="Event B: position x" value={x} min={-4.2} max={4.2} step={0.05} format={(v) => v.toFixed(2)} onChange={setX} accent="red" />
          <div className="formula-line">
            <Tex display>{'s^2 = c^2\\Delta t^2 - \\Delta x^2'}</Tex>
          </div>
          <div className="stat-grid">
            <Stat label="Lorentz factor γ" value={model.gamma.toFixed(3)} />
            <Stat label="ct′ (boosted frame)" value={model.ctP.toFixed(3)} />
            <Stat label="x′ (boosted frame)" value={model.xP.toFixed(3)} />
            <Stat label="Interval s² (both frames)" value={model.s2.toFixed(3)} tone="accent" />
            <Stat label="s′² check" value={model.s2P.toFixed(3)} tone="green" />
            <Stat label="Separation type" value={model.kind} small wide />
          </div>
          <div className="note-line">
            {model.s2 > 1e-8
              ? `Timelike: the events lie within each other's light cones. A clock travelling from the origin to B records proper time τ = √s² = ${Math.sqrt(model.s2).toFixed(3)} (in c = 1 units), less than the lab time ct = ${ct.toFixed(2)}.`
              : model.s2 < -1e-8
                ? `Spacelike: no signal can travel between the events. In a suitably boosted frame they are simultaneous; their proper spatial separation is √(−s²) = ${Math.sqrt(-model.s2).toFixed(3)}.`
                : 'Lightlike: the events are connected by a light signal, s² = 0.'}
          </div>
          <div className="note-line">
            The boosted axes tilt toward the light cone (yellow). As β → 1, γ → ∞ and the primed grid flattens onto the diagonal: this is why |v| &lt; c is a hard limit for massive observers.
          </div>
        </div>
        <div>
          <div className="viz-frame">
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Minkowski diagram showing lab and boosted axes and an event B">
              <rect width={W} height={H} fill="var(--viz-surface)" />
              {/* Rest frame grid */}
              {[-4, -3, -2, -1, 1, 2, 3, 4].map((g) => (
                <g key={g}>
                  <line x1={CX + g * SCALE} y1={0} x2={CX + g * SCALE} y2={H} stroke="var(--viz-grid)" />
                  <line x1={0} y1={CY - g * SCALE} x2={W} y2={CY - g * SCALE} stroke="var(--viz-grid)" />
                </g>
              ))}
              {/* Primed grid */}
              {primedGrid}
              {/* Light cone */}
              <line x1={lcDownLeftX} y1={lcDownLeftY} x2={lcUpRightX} y2={lcUpRightY} stroke="var(--viz-amber)" strokeWidth={1.4} strokeDasharray="5 5" opacity={0.9} />
              <line x1={lcUpLeftX} y1={lcUpLeftY} x2={lcDownRightX} y2={lcDownRightY} stroke="var(--viz-amber)" strokeWidth={1.4} strokeDasharray="5 5" opacity={0.9} />
              {/* Lab axes */}
              <line x1={0} y1={CY} x2={xAxisEnd + 20} y2={CY} stroke="var(--viz-axis)" strokeWidth={1.3} />
              <line x1={CX} y1={yAxisBottom} x2={CX} y2={yAxisTop - 10} stroke="var(--viz-axis)" strokeWidth={1.3} />
              {/* Primed axes */}
              {lineFromOrigin(dirXp[0], dirXp[1], 4.6 * (1 / model.gamma) * model.gamma, 'var(--viz-blue)', 2.2)}
              {lineFromOrigin(-dirXp[0], -dirXp[1], 4.6, 'var(--viz-blue)', 1.6, '3 5')}
              {lineFromOrigin(dirCtp[0], dirCtp[1], 4.6, 'var(--viz-blue)', 2.2)}
              {lineFromOrigin(-dirCtp[0], -dirCtp[1], 4.6, 'var(--viz-blue)', 1.6, '3 5')}
              {/* Projections lab frame */}
              <line x1={ex} y1={ey} x2={ex} y2={CY} stroke="var(--viz-red)" strokeWidth={1} strokeDasharray="2 3" />
              <line x1={ex} y1={ey} x2={CX} y2={ey} stroke="var(--viz-red)" strokeWidth={1} strokeDasharray="2 3" />
              {/* Projections primed frame */}
              <line x1={ex} y1={ey} x2={toPx(projXp[0], projXp[1])[0]} y2={toPx(projXp[0], projXp[1])[1]} stroke="var(--viz-blue)" strokeWidth={1} strokeDasharray="3 3" />
              <line x1={ex} y1={ey} x2={toPx(projCtp[0], projCtp[1])[0]} y2={toPx(projCtp[0], projCtp[1])[1]} stroke="var(--viz-blue)" strokeWidth={1} strokeDasharray="3 3" />
              <circle cx={CX} cy={CY} r={4} fill="var(--viz-ink)" />
              <circle cx={ex} cy={ey} r={6} fill="var(--viz-red)" stroke="var(--viz-surface)" strokeWidth={1.5} />
              <text x={ex + 10} y={ey - 8} fontFamily="var(--font-mono)" fontSize={11} fill="var(--viz-red)">B</text>
              {/* origin & labels */}
              <text x={CX + 5} y={CY + 14} fontFamily="var(--font-mono)" fontSize={10} fill="var(--viz-muted)">O</text>
              <text x={W - 34} y={CY - 7} fontFamily="var(--font-mono)" fontSize={10.5} fill="var(--viz-muted)">x</text>
              <text x={CX + 7} y={16} fontFamily="var(--font-mono)" fontSize={10.5} fill="var(--viz-muted)">ct</text>
              <text x={toPx(4.0 * dirXp[0], 4.0 * dirXp[1])[0] - 8} y={toPx(4.0 * dirXp[0], 4.0 * dirXp[1])[1] + 14} fontFamily="var(--font-mono)" fontSize={10.5} fill="var(--viz-blue)">x′</text>
              <text x={toPx(4.0 * dirCtp[0], 4.0 * dirCtp[1])[0] + 6} y={toPx(4.0 * dirCtp[0], 4.0 * dirCtp[1])[1] - 3} fontFamily="var(--font-mono)" fontSize={10.5} fill="var(--viz-blue)">ct′</text>
            </svg>
            <div className="viz-caption"><span>grey: lab frame · blue: boosted frame (β = {model.b.toFixed(2)})</span><span style={{ color: 'var(--viz-amber)' }}>yellow dashed: light cone</span></div>
          </div>
          <div className="vec-legend">
            <span><i style={{ background: 'var(--viz-red)' }} /> event B</span>
            <span><i style={{ background: 'var(--viz-blue)' }} /> axes &amp; projections of boosted frame</span>
            <span><i style={{ background: 'var(--viz-amber)' }} /> null directions x = ±ct</span>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}
