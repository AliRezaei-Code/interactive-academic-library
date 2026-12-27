import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { Slider, Stat, WidgetFrame } from '../ui/Controls';

const G = 9.81;
const DEG = Math.PI / 180;

interface EnergySample { t: number; ke: number; pe: number; total: number; lost: number }
interface SimState { theta: number; omega: number; t: number; history: EnergySample[] }

function energies(theta: number, omega: number, m: number, L: number) {
  const v = L * omega;
  const ke = 0.5 * m * v * v;
  const pe = m * G * L * (1 - Math.cos(theta));
  return { ke, pe, total: ke + pe };
}

function rk4Step(s: SimState, dt: number, L: number, damping: number): SimState {
  const f = (th: number, om: number) => [om, -(G / L) * Math.sin(th) - damping * om] as const;
  const [k1a, k1b] = f(s.theta, s.omega);
  const [k2a, k2b] = f(s.theta + 0.5 * dt * k1a, s.omega + 0.5 * dt * k1b);
  const [k3a, k3b] = f(s.theta + 0.5 * dt * k2a, s.omega + 0.5 * dt * k2b);
  const [k4a, k4b] = f(s.theta + dt * k3a, s.omega + dt * k3b);
  return {
    ...s,
    theta: s.theta + (dt / 6) * (k1a + 2 * k2a + 2 * k3a + k4a),
    omega: s.omega + (dt / 6) * (k1b + 2 * k2b + 2 * k3b + k4b),
    t: s.t + dt,
  };
}

export function EnergyLab({ angle: initialAngle = 35, length: initialLength = 1.2, mass: initialMass = 1, damping: initialDamping = 0, title = 'Conservation of mechanical energy', subtitle }: { angle?: number; length?: number; mass?: number; damping?: number; title?: string; subtitle?: string }) {
  const [angleDeg, setAngleDeg] = useState(initialAngle);
  const [length, setLength] = useState(initialLength);
  const [mass, setMass] = useState(initialMass);
  const [damping, setDamping] = useState(initialDamping);
  const [playing, setPlaying] = useState(true);
  const paramsRef = useRef({ L: initialLength, m: initialMass, b: initialDamping });
  const e0Ref = useRef(initialMass * G * initialLength * (1 - Math.cos(initialAngle * DEG)));
  const simRef = useRef<SimState>({ theta: initialAngle * DEG, omega: 0, t: 0, history: [] });
  const [frame, setFrame] = useState(0);
  const lastTsRef = useRef<number | null>(null);

  const e0 = e0Ref.current;

  const resetSim = (deg = angleDeg, L = length, m = mass) => {
    const initialE = m * G * L * (1 - Math.cos(deg * DEG));
    e0Ref.current = initialE;
    simRef.current = { theta: deg * DEG, omega: 0, t: 0, history: [{ t: 0, ke: 0, pe: initialE, total: initialE, lost: 0 }] };
    paramsRef.current = { L, m, b: damping };
    lastTsRef.current = null;
    setFrame((f) => f + 1);
  };

  useEffect(() => {
    paramsRef.current = { L: length, m: mass, b: damping };
  }, [length, mass, damping]);

  useEffect(() => {
    if (!playing) { lastTsRef.current = null; return; }
    let raf = 0;
    const tick = (ts: number) => {
      const prev = lastTsRef.current;
      lastTsRef.current = ts;
      const dtRaw = prev === null ? 0 : Math.min(0.04, (ts - prev) / 1000);
      if (dtRaw > 0) {
        const { L, m, b } = paramsRef.current;
        let s = simRef.current;
        const sub = 2;
        for (let i = 0; i < sub; i += 1) s = rk4Step(s, dtRaw / sub, L, b);
        // sample energy history ~40 Hz
        const last = s.history[s.history.length - 1];
        if (!last || s.t - last.t >= 0.025) {
          const { ke, pe, total } = energies(s.theta, s.omega, m, L);
          s.history = [...s.history.slice(-360), { t: s.t, ke, pe, total, lost: Math.max(0, e0Ref.current - total) }];
        }
        simRef.current = s;
      }
      setFrame((f) => (f + 1) % 1_000_000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const s = simRef.current;
  const L = length; const m = mass;
  const { ke, pe, total } = energies(s.theta, s.omega, L, m);
  const lost = Math.max(0, e0Ref.current - total);
  const scale = Math.max(e0 * 1.05, 1e-6);
  const history = s.history;
  const plotW = 460; const plotH = 170; const P = 30;
  const tMax = Math.max(6, history.length ? history[history.length - 1].t : 6);
  const px = (t: number) => P + (t / tMax) * (plotW - P - 10);
  const py = (e: number) => plotH - 24 - (e / scale) * (plotH - 38);
  const pathOf = (key: 'ke' | 'pe' | 'total' | 'lost') => history.map((h, i) => `${i === 0 ? 'M' : 'L'}${px(h.t).toFixed(1)},${py(h[key]).toFixed(1)}`).join(' ');

  // pendulum geometry
  const pivot = { x: 150, y: 30 };
  const rod = 130;
  const bx = pivot.x + rod * Math.sin(s.theta);
  const by = pivot.y + rod * Math.cos(s.theta);

  return (
    <WidgetFrame
      kicker="Interactive lab · energy bookkeeping"
      title={title}
      subtitle={subtitle ?? 'A pendulum integrated with fourth-order Runge–Kutta. With zero damping the total energy is constant; friction moves it into internal energy.'}
      actions={<button type="button" className="btn sm primary" onClick={() => setPlaying((p) => !p)}>{playing ? <Pause size={13} /> : <Play size={13} />}{playing ? 'Pause' : 'Play'}</button>}
      onReset={() => { setAngleDeg(initialAngle); setLength(initialLength); setMass(initialMass); setDamping(initialDamping); resetSim(initialAngle, initialLength, initialMass); setPlaying(true); }}
    >
      <div className="widget-grid">
        <div className="controls">
          <Slider label="Release angle θ₀" value={angleDeg} min={5} max={85} step={1} unit="°" format={(v) => `${v.toFixed(0)}°`} onChange={(v) => { setAngleDeg(v); resetSim(v, length, mass); }} />
          <Slider label="Pendulum length L" value={length} min={0.5} max={2} step={0.05} unit="m" format={(v) => `${v.toFixed(2)} m`} onChange={(v) => { setLength(v); resetSim(angleDeg, v, mass); }} />
          <Slider label="Bob mass m" value={mass} min={0.5} max={2} step={0.1} unit="kg" format={(v) => `${v.toFixed(1)} kg`} onChange={(v) => { setMass(v); resetSim(angleDeg, length, v); }} />
          <Slider label="Damping b" value={damping} min={0} max={0.6} step={0.01} format={(v) => v.toFixed(2)} onChange={setDamping} accent="red" />
          <div className="energy-bars" aria-label="Energy breakdown">
            <div className="energy-bar ke"><span>Kinetic T</span><div className="track"><span className="fill" style={{ width: `${Math.min(100, (ke / scale) * 100)}%` }} /></div><span className="val">{ke.toFixed(3)} J</span></div>
            <div className="energy-bar pe"><span>Potential V</span><div className="track"><span className="fill" style={{ width: `${Math.min(100, (pe / scale) * 100)}%` }} /></div><span className="val">{pe.toFixed(3)} J</span></div>
            <div className="energy-bar tot"><span>Total T + V</span><div className="track"><span className="fill" style={{ width: `${Math.min(100, (total / scale) * 100)}%` }} /></div><span className="val">{total.toFixed(3)} J</span></div>
            <div className="energy-bar loss"><span>Lost to heat</span><div className="track"><span className="fill" style={{ width: `${Math.min(100, (lost / scale) * 100)}%` }} /></div><span className="val">{lost.toFixed(3)} J</span></div>
          </div>
          <div className="stat-grid">
            <Stat label="Initial energy E₀" value={`${e0.toFixed(3)} J`} />
            <Stat label="Drift |E − E₀|" value={`${Math.abs(total - e0).toFixed(4)} J`} tone={Math.abs(total - e0) < 0.01 * Math.max(1, e0) ? 'green' : undefined} />
            <Stat label="Angle θ" value={`${(s.theta / DEG).toFixed(1)}°`} />
            <Stat label="Angular speed ω" value={`${s.omega.toFixed(2)} rad/s`} />
          </div>
          <div className="note-line">
            {damping === 0
              ? 'No damping: T + V is conserved to within the numerical integrator error (try pausing, or changing the mass — E₀ scales with m).'
              : 'Damping removes mechanical energy. Notice that total T + V falls by the same amount that “lost to heat” rises: energy is not destroyed, only transferred to microscopic motion.'}
          </div>
        </div>
        <div style={{ display: 'grid', gap: 10 }}>
          <div className="viz-frame">
            <svg viewBox="0 0 300 190" role="img" aria-label="Animated pendulum">
              <rect width={300} height={190} fill="var(--viz-surface)" />
              <line x1={pivot.x - 46} y1={pivot.y} x2={pivot.x + 46} y2={pivot.y} stroke="var(--viz-axis)" strokeWidth={2} />
              <line x1={pivot.x} y1={pivot.y} x2={bx} y2={by} stroke="var(--viz-ink)" strokeWidth={2} />
              <line x1={pivot.x} y1={pivot.y} x2={pivot.x} y2={pivot.y + rod + 14} stroke="var(--viz-grid)" strokeDasharray="3 4" />
              <circle cx={bx} cy={by} r={10 + 5 * (m / 2)} fill="var(--viz-red)" />
              <circle cx={pivot.x} cy={pivot.y} r={4} fill="var(--viz-ink)" />
              <path d={`M ${pivot.x} ${pivot.y + 46} A 46 46 0 0 1 ${pivot.x + 46 * Math.sin(s.theta)} ${pivot.y + 46 * Math.cos(s.theta)}`} fill="none" stroke="var(--viz-blue)" strokeWidth={1.2} />
              <text x={pivot.x + 10} y={pivot.y + 66} fontSize={10} fontFamily="var(--font-mono)" fill="var(--viz-blue)">θ</text>
            </svg>
            <div className="viz-caption"><span>θ measured from the vertical</span><span>m = {m.toFixed(1)} kg · L = {L.toFixed(2)} m</span></div>
          </div>
          <div className="viz-frame">
            <svg viewBox={`0 0 ${plotW} ${plotH}`} role="img" aria-label="Energy versus time plot">
              <rect width={plotW} height={plotH} fill="var(--viz-surface)" />
              <line x1={P} y1={plotH - 24} x2={plotW - 10} y2={plotH - 24} stroke="var(--viz-axis)" />
              <line x1={P} y1={10} x2={P} y2={plotH - 24} stroke="var(--viz-axis)" />
              <text x={P - 6} y={16} textAnchor="end" fontSize={9} fontFamily="var(--font-mono)" fill="var(--viz-muted)">{scale.toFixed(2)} J</text>
              <text x={P - 6} y={plotH - 24} textAnchor="end" fontSize={9} fontFamily="var(--font-mono)" fill="var(--viz-muted)">0</text>
              <text x={plotW - 10} y={plotH - 7} textAnchor="end" fontSize={9} fontFamily="var(--font-mono)" fill="var(--viz-muted)">t = {tMax.toFixed(1)} s</text>
              {history.length > 1 ? (
                <>
                  <path d={pathOf('pe')} fill="none" stroke="var(--viz-blue)" strokeWidth={1.6} />
                  <path d={pathOf('ke')} fill="none" stroke="var(--viz-red)" strokeWidth={1.6} />
                  <path d={pathOf('total')} fill="none" stroke="var(--viz-ink)" strokeWidth={2} />
                  {damping > 0 ? <path d={pathOf('lost')} fill="none" stroke="var(--viz-amber)" strokeWidth={1.6} strokeDasharray="4 3" /> : null}
                </>
              ) : null}
            </svg>
            <div className="viz-caption"><span style={{ color: 'var(--viz-ink)' }}>— total</span><span style={{ color: 'var(--viz-red)' }}>— kinetic</span><span style={{ color: 'var(--viz-blue)' }}>— potential</span>{damping > 0 ? <span style={{ color: 'var(--viz-amber)' }}>— lost</span> : null}</div>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}
