import { useMemo, useState } from 'react';
import { Segmented, Slider, Stat, WidgetFrame } from '../ui/Controls';
import { Tex } from '../mathematics/Tex';

type Mode = 'isentropic' | 'shock' | 'airfoil' | 'boundary' | 'atmosphere';

interface Props {
  mode?: Mode;
  title?: string;
  subtitle?: string;
}

const SIZE = 320;
const PAD = 30;
const GAMMA = 1.4;
const R_AIR = 287.05;
const G0 = 9.80665;

function PlotFrame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={label}>
      <rect width={SIZE} height={SIZE} fill="var(--viz-surface)" />
      {[0, 0.25, 0.5, 0.75, 1].map((g) => (
        <g key={g}>
          <line x1={PAD} y1={PAD + g * (SIZE - 2 * PAD)} x2={SIZE - PAD} y2={PAD + g * (SIZE - 2 * PAD)} stroke="var(--viz-grid)" />
          <line x1={PAD + g * (SIZE - 2 * PAD)} y1={PAD} x2={PAD + g * (SIZE - 2 * PAD)} y2={SIZE - PAD} stroke="var(--viz-grid)" />
        </g>
      ))}
      <line x1={PAD} y1={SIZE - PAD} x2={SIZE - PAD} y2={SIZE - PAD} stroke="var(--viz-axis)" />
      <line x1={PAD} y1={PAD} x2={PAD} y2={SIZE - PAD} stroke="var(--viz-axis)" />
      {children}
    </svg>
  );
}

function IsentropicMode() {
  const [M, setM] = useState(1.6);
  const t = 1 + 0.2 * M * M;
  const pRatio = Math.pow(t, -3.5);
  const tRatio = 1 / t;
  const rhoRatio = Math.pow(t, -2.5);
  const areaRatio = (1 / M) * Math.pow((5 + M * M) / 6, 3);
  const xOf = (m: number) => PAD + ((m - 0.1) / 2.9) * (SIZE - 2 * PAD);
  const yOf = (r: number) => SIZE - PAD - r * (SIZE - 2 * PAD);
  const curve = (f: (m: number) => number) => Array.from({ length: 90 }, (_, i) => {
    const m = 0.1 + (2.9 * i) / 89;
    return `${xOf(m).toFixed(1)},${yOf(f(m)).toFixed(1)}`;
  }).join(' ');
  return (
    <div className="widget-grid">
      <div className="controls">
        <div className="formula-line"><Tex display>{'\\frac{p_0}{p}=\\left(1+\\tfrac{\\gamma-1}{2}M^2\\right)^{\\gamma/(\\gamma-1)}\\quad (\\gamma=1.4)'}</Tex></div>
        <Slider label="Mach number M" value={M} min={0.1} max={3} step={0.01} format={(v) => v.toFixed(2)} onChange={setM} accent="blue" />
        <div className="stat-grid">
          <Stat label="p / p₀" value={pRatio.toFixed(4)} tone="accent" />
          <Stat label="T / T₀" value={tRatio.toFixed(4)} />
          <Stat label="ρ / ρ₀" value={rhoRatio.toFixed(4)} />
          <Stat label="A / A*" value={areaRatio.toFixed(3)} tone="green" />
          <Stat label="Mach regime" value={M < 0.3 ? 'Incompressible' : M < 0.8 ? 'Subsonic' : M < 1.2 ? 'Transonic' : M < 5 ? 'Supersonic' : 'Hypersonic'} small />
        </div>
        <div className="note-line">Stagnation (total) pressure and temperature are fixed by the reservoir; as M rises the static p, T and ρ drop. A/A* is the area ratio relative to the sonic throat (minimum at M = 1).</div>
      </div>
      <div className="viz-frame">
        <PlotFrame label="Isentropic pressure, temperature and density ratios versus Mach number">
          <polyline points={curve((m) => Math.pow(1 + 0.2 * m * m, -3.5))} fill="none" stroke="var(--viz-blue)" strokeWidth={2.2} />
          <polyline points={curve((m) => 1 / (1 + 0.2 * m * m))} fill="none" stroke="var(--viz-red)" strokeWidth={2} />
          <polyline points={curve((m) => Math.pow(1 + 0.2 * m * m, -2.5))} fill="none" stroke="var(--viz-green)" strokeWidth={1.6} />
          <circle cx={xOf(M)} cy={yOf(pRatio)} r={4.5} fill="var(--viz-blue)" />
          <text x={SIZE - PAD} y={20} textAnchor="end" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">M = {M.toFixed(2)}</text>
          <text x={PAD + 4} y={SIZE - 12} fontSize={9} fontFamily="var(--font-mono)" fill="var(--viz-muted)">M →</text>
        </PlotFrame>
        <div className="viz-caption"><span style={{ color: 'var(--viz-blue)' }}>— p / p₀</span><span style={{ color: 'var(--viz-red)' }}>— T / T₀</span><span style={{ color: 'var(--viz-green)' }}>— ρ / ρ₀</span></div>
      </div>
    </div>
  );
}

function ShockMode() {
  const [M1, setM1] = useState(2.0);
  const m2 = M1 * M1;
  const pRatio = 1 + (2 * GAMMA / (GAMMA + 1)) * (m2 - 1);
  const rhoRatio = ((GAMMA + 1) * m2) / (2 + (GAMMA - 1) * m2);
  const tRatio = pRatio / rhoRatio;
  const M2 = Math.sqrt((1 + 0.2 * m2) / (1.4 * m2 - 0.2));
  const p02p01 = Math.pow(((GAMMA + 1) * m2) / ((GAMMA - 1) * m2 + 2), GAMMA / (GAMMA - 1)) * Math.pow((GAMMA + 1) / (2 * GAMMA * m2 - (GAMMA - 1)), 1 / (GAMMA - 1));
  const xOf = (m: number) => PAD + ((m - 1) / 3) * (SIZE - 2 * PAD);
  const yMax = 16;
  const yOf = (r: number) => SIZE - PAD - Math.min(1, (r - 1) / (yMax - 1)) * (SIZE - 2 * PAD);
  const curve = Array.from({ length: 90 }, (_, i) => {
    const m = 1 + (3 * i) / 89;
    const p = 1 + (2 * GAMMA / (GAMMA + 1)) * (m * m - 1);
    return `${xOf(m).toFixed(1)},${yOf(p).toFixed(1)}`;
  }).join(' ');
  return (
    <div className="widget-grid">
      <div className="controls">
        <div className="formula-line"><Tex display>{'\\frac{p_2}{p_1}=1+\\frac{2\\gamma}{\\gamma+1}(M_1^2-1),\\qquad \\frac{\\rho_2}{\\rho_1}=\\frac{(\\gamma+1)M_1^2}{2+(\\gamma-1)M_1^2}'}</Tex></div>
        <Slider label="Upstream Mach number M₁" value={M1} min={1.02} max={4} step={0.01} format={(v) => v.toFixed(2)} onChange={setM1} accent="red" />
        <div className="stat-grid">
          <Stat label="p₂ / p₁" value={pRatio.toFixed(4)} tone="accent" />
          <Stat label="T₂ / T₁" value={tRatio.toFixed(4)} />
          <Stat label="ρ₂ / ρ₁" value={rhoRatio.toFixed(4)} />
          <Stat label="M₂ (downstream)" value={M2.toFixed(4)} tone="green" />
          <Stat label="p₀₂ / p₀₁ (total-pressure loss)" value={p02p01.toFixed(4)} small />
          <Stat label="Static-pressure rise" value={`${((pRatio - 1) * 100).toFixed(1)}%`} small />
        </div>
        <div className="note-line">Across a normal shock the flow is decelerated from supersonic (M₁ &gt; 1) to subsonic (M₂ &lt; 1), static pressure, temperature and density jump, and total pressure falls. The colour curve plots p₂/p₁ against M₁.</div>
      </div>
      <div className="viz-frame">
        <PlotFrame label="Normal-shock static pressure ratio p2 over p1 versus upstream Mach number">
          <polyline points={curve} fill="none" stroke="var(--viz-red)" strokeWidth={2.3} />
          <circle cx={xOf(M1)} cy={yOf(pRatio)} r={4.5} fill="var(--viz-red)" />
          <text x={SIZE - PAD} y={20} textAnchor="end" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">M₁ = {M1.toFixed(2)}</text>
          <text x={PAD + 4} y={SIZE - 12} fontSize={9} fontFamily="var(--font-mono)" fill="var(--viz-muted)">M₁ →</text>
        </PlotFrame>
        <div className="viz-caption"><span style={{ color: 'var(--viz-red)' }}>— p₂/p₁</span><span>vertical scale 1 to 16</span></div>
      </div>
    </div>
  );
}

function AirfoilMode() {
  const [alpha, setAlpha] = useState(4);
  const [V, setV] = useState(60);
  const [chord, setChord] = useState(1.5);
  const [rho, setRho] = useState(1.225);
  const ar = (alpha * Math.PI) / 180;
  const Cl = 2 * Math.PI * ar;
  const q = 0.5 * rho * V * V;
  const liftPerSpan = q * chord * Cl;
  const deg = (alpha * Math.PI) / 180;
  const cx = SIZE / 2 - 85 * Math.cos(deg);
  const cy = SIZE / 2 + 85 * Math.sin(deg);
  const tx = SIZE / 2 + 85 * Math.cos(deg);
  const ty = SIZE / 2 - 85 * Math.sin(deg);
  const liftLen = Math.min(70, 12 + Math.abs(Cl) * 28);
  return (
    <div className="widget-grid">
      <div className="controls">
        <div className="formula-line"><Tex display>{'C_l = 2\\pi\\alpha \\;\\;(\\alpha\\text{ in radians}),\\qquad L\' = \\tfrac12\\rho V^2 c\\,C_l'}</Tex></div>
        <Slider label="Angle of attack α" value={alpha} min={-8} max={12} step={0.5} unit="°" onChange={setAlpha} accent="blue" />
        <Slider label="Airspeed V" value={V} min={10} max={150} step={1} unit="m/s" onChange={setV} accent="red" />
        <Slider label="Chord c" value={chord} min={0.5} max={3} step={0.05} unit="m" format={(v) => v.toFixed(2)} onChange={setChord} />
        <Slider label="Density ρ" value={rho} min={0.4} max={1.3} step={0.01} unit="kg/m³" format={(v) => v.toFixed(2)} onChange={setRho} />
        <div className="stat-grid">
          <Stat label="Lift coefficient C_l" value={Cl.toFixed(3)} tone="accent" />
          <Stat label="Dynamic pressure q" value={`${q.toFixed(1)} Pa`} />
          <Stat label="Lift per unit span L′" value={`${liftPerSpan.toFixed(1)} N/m`} tone="green" />
          <Stat label="Zero-lift angle" value="0° (symmetric thin airfoil)" small />
        </div>
        <div className="note-line">Thin-airfoil theory predicts lift growing linearly with α and zero lift at α = 0 for a symmetric section. The resultant lift acts at the quarter-chord; as α grows, the lift arrow lengthens.</div>
      </div>
      <div className="viz-frame">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="Thin symmetric airfoil at angle of attack with lift vector">
          <rect width={SIZE} height={SIZE} fill="var(--viz-surface)" />
          <line x1={cx} y1={cy} x2={tx} y2={ty} stroke="var(--viz-blue)" strokeWidth={2} />
          <path d={`M ${cx} ${cy} Q ${(cx + tx) / 2} ${(cy + ty) / 2 - 12} ${tx} ${ty} Q ${(cx + tx) / 2} ${(cy + ty) / 2 + 12} ${cx} ${cy} Z`} fill="var(--viz-blue)" opacity={0.18} stroke="var(--viz-blue)" strokeWidth={1.4} />
          <line x1={cx} y1={cy} x2={tx} y2={ty} stroke="var(--viz-blue)" strokeWidth={0} />
          <line x1={cx} y1={cy} x2={cx + liftLen} y2={cy - liftLen} stroke="var(--viz-red)" strokeWidth={2.4} />
          <polygon points={`${(cx + liftLen).toFixed(1)},${(cy - liftLen).toFixed(1)} ${(cx + liftLen - 5).toFixed(1)},${(cy - liftLen + 10).toFixed(1)} ${(cx + liftLen + 5).toFixed(1)},${(cy - liftLen + 10).toFixed(1)}`} fill="var(--viz-red)" />
          <text x={cx + liftLen + 10} y={cy - liftLen} fontSize={10} fontFamily="var(--font-mono)" fill="var(--viz-red)">L′</text>
          <text x={PAD} y={18} fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">c = {chord.toFixed(2)} m · α = {alpha.toFixed(1)}°</text>
        </svg>
        <div className="viz-caption"><span style={{ color: 'var(--viz-blue)' }}>— chord / thin airfoil</span><span style={{ color: 'var(--viz-red)' }}>— lift per unit span</span></div>
      </div>
    </div>
  );
}

function BoundaryMode() {
  const [V, setV] = useState(40);
  const [x, setX] = useState(3);
  const rho = 1.225;
  const mu = 1.7894e-5;
  const nu = mu / rho;
  const Rex = (V * x) / nu;
  const deltaLam = 5 * x / Math.sqrt(Rex);
  const cfLam = 1.328 / Math.sqrt(Rex);
  const deltaTurb = 0.37 * x / Math.pow(Rex, 0.2);
  const cfTurb = 0.074 / Math.pow(Rex, 0.2);
  const ratio = deltaTurb / deltaLam;
  const barMax = Math.max(deltaLam, deltaTurb);
  const plateY = SIZE / 2 + 40;
  const lamH = 90 * (deltaLam / barMax);
  const turbH = 90 * (deltaTurb / barMax);
  return (
    <div className="widget-grid">
      <div className="controls">
        <div className="formula-line"><Tex display>{'\\delta_{\\rm lam}=\\frac{5x}{\\sqrt{Re_x}},\\quad C_{f,\\rm lam}=\\frac{1.328}{\\sqrt{Re_x}},\\quad \\delta_{\\rm turb}=\\frac{0.37x}{Re_x^{1/5}}'}</Tex></div>
        <Slider label="Freestream speed V" value={V} min={5} max={150} step={1} unit="m/s" onChange={setV} accent="blue" />
        <Slider label="Distance along plate x" value={x} min={0.1} max={10} step={0.1} unit="m" format={(v) => v.toFixed(1)} onChange={setX} accent="red" />
        <div className="stat-grid">
          <Stat label="Reynolds number Re_x" value={Rex.toExponential(3)} tone="accent" />
          <Stat label="Laminar δ" value={`${(deltaLam * 1000).toFixed(2)} mm`} />
          <Stat label="Turbulent δ" value={`${(deltaTurb * 1000).toFixed(2)} mm`} tone="green" />
          <Stat label="Skin friction C_f (lam / turb)" value={`${cfLam.toFixed(4)} / ${cfTurb.toFixed(4)}`} small />
          <Stat label="δ_turb / δ_lam" value={ratio.toFixed(2)} small />
        </div>
        <div className="note-line">Sea-level air (ρ = 1.225 kg/m³, μ = 1.789×10⁻⁵ Pa·s). At high Re_x the turbulent boundary layer is thinner relative to its growth rate but has a higher skin-friction coefficient than the laminar estimate at the same Re_x.</div>
      </div>
      <div className="viz-frame">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="Laminar versus turbulent flat-plate boundary-layer thickness growing along a plate">
          <rect width={SIZE} height={SIZE} fill="var(--viz-surface)" />
          <line x1={PAD} y1={plateY} x2={SIZE - PAD} y2={plateY} stroke="var(--viz-ink)" strokeWidth={2} />
          <path d={`M ${PAD} ${plateY} Q ${SIZE / 2} ${plateY - lamH * 0.8} ${SIZE - PAD} ${plateY - lamH} L ${SIZE - PAD} ${plateY} Z`} fill="var(--viz-blue)" opacity={0.22} stroke="var(--viz-blue)" />
          <path d={`M ${PAD} ${plateY} Q ${SIZE / 2 - 20} ${plateY - turbH * 0.8} ${SIZE - PAD} ${plateY - turbH} L ${SIZE - PAD} ${plateY} Z`} fill="var(--viz-red)" opacity={0.18} stroke="var(--viz-red)" strokeDasharray="5 4" />
          <text x={PAD} y={18} fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">flat plate · x = {x.toFixed(1)} m · V = {V} m/s</text>
          <text x={PAD} y={plateY + 18} fontSize={9} fontFamily="var(--font-mono)" fill="var(--viz-muted)">leading edge → x</text>
        </svg>
        <div className="viz-caption"><span style={{ color: 'var(--viz-blue)' }}>— laminar δ (scaled)</span><span style={{ color: 'var(--viz-red)' }}>— turbulent δ (scaled)</span></div>
      </div>
    </div>
  );
}

function AtmosphereMode() {
  const [h, setH] = useState(5); // km
  const hM = h * 1000;
  const T0 = 288.15; const p0 = 101325; const L = 0.0065; const T11 = 216.65; const h11 = 11000;
  let T: number; let p: number;
  if (hM <= h11) {
    T = T0 - L * hM;
    p = p0 * Math.pow(T / T0, G0 / (R_AIR * L));
  } else {
    T = T11;
    const p11 = p0 * Math.pow(T11 / T0, G0 / (R_AIR * L));
    p = p11 * Math.exp((-G0 * (hM - h11)) / (R_AIR * T11));
  }
  const rho = p / (R_AIR * T);
  const a = Math.sqrt(GAMMA * R_AIR * T);
  const xOf = (hh: number) => PAD + (hh / 20) * (SIZE - 2 * PAD);
  const yOf = (pr: number) => SIZE - PAD - (pr / 1) * (SIZE - 2 * PAD);
  const curve = Array.from({ length: 90 }, (_, i) => {
    const hh = (20 * i) / 89;
    const hm = hh * 1000;
    let pp: number;
    if (hm <= h11) { const tt = T0 - L * hm; pp = p0 * Math.pow(tt / T0, G0 / (R_AIR * L)); }
    else { const p11 = p0 * Math.pow(T11 / T0, G0 / (R_AIR * L)); pp = p11 * Math.exp((-G0 * (hm - h11)) / (R_AIR * T11)); }
    return `${xOf(hh).toFixed(1)},${yOf(pp / p0).toFixed(1)}`;
  }).join(' ');
  return (
    <div className="widget-grid">
      <div className="controls">
        <div className="formula-line"><Tex display>{'T=T_0-Lh,\\qquad p=p_0\\left(\\frac{T}{T_0}\\right)^{g/(RL)},\\qquad \\rho=\\frac{p}{RT}'}</Tex></div>
        <Slider label="Altitude h" value={h} min={0} max={20} step={0.1} unit="km" format={(v) => v.toFixed(1)} onChange={setH} accent="blue" />
        <div className="stat-grid">
          <Stat label="Temperature T" value={`${T.toFixed(2)} K (${(T - 273.15).toFixed(1)} °C)`} tone="accent" />
          <Stat label="Pressure p" value={`${(p / 1000).toFixed(3)} kPa`} />
          <Stat label="Density ρ" value={`${rho.toFixed(4)} kg/m³`} />
          <Stat label="Speed of sound a" value={`${a.toFixed(2)} m/s`} tone="green" />
          <Stat label="p / p₀" value={(p / p0).toFixed(4)} small />
          <Stat label="Pressure altitude" value={`${(44330 * (1 - Math.pow(p / p0, 1 / 5.25588)) / 1000).toFixed(2)} km`} small />
        </div>
        <div className="note-line">ISA troposphere (0–11 km) and lower stratosphere (11–20 km): temperature falls by 6.5 K/km up to 11 km and is then constant at 216.65 K. In the standard atmosphere the pressures and densities above must be multiplied by the appropriate units/scale for English engineering units.</div>
      </div>
      <div className="viz-frame">
        <PlotFrame label="Standard-atmosphere pressure ratio p over p0 versus altitude in kilometres">
          <polyline points={curve} fill="none" stroke="var(--viz-blue)" strokeWidth={2.3} />
          <circle cx={xOf(h)} cy={yOf(p / p0)} r={4.5} fill="var(--viz-blue)" />
          <text x={SIZE - PAD} y={20} textAnchor="end" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">h = {h.toFixed(1)} km</text>
          <text x={PAD + 4} y={SIZE - 12} fontSize={9} fontFamily="var(--font-mono)" fill="var(--viz-muted)">h (km) →</text>
        </PlotFrame>
        <div className="viz-caption"><span style={{ color: 'var(--viz-blue)' }}>— p / p₀</span><span>0–20 km</span></div>
      </div>
    </div>
  );
}

const MODE_COPY: Record<Mode, { kicker: string; label: string }> = {
  isentropic: { kicker: 'Interactive lab · compressible flow', label: 'Isentropic flow' },
  shock: { kicker: 'Interactive lab · shock waves', label: 'Normal shock' },
  airfoil: { kicker: 'Interactive lab · airfoil theory', label: 'Thin airfoil' },
  boundary: { kicker: 'Interactive lab · viscous flow', label: 'Boundary layer' },
  atmosphere: { kicker: 'Interactive lab · standard atmosphere', label: 'Atmosphere' },
};

export function AerodynamicsExplorer({ mode: initialMode = 'isentropic', title, subtitle }: Props) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [resetSignal, setResetSignal] = useState(0);
  const copy = MODE_COPY[mode];
  return (
    <WidgetFrame
      kicker={copy.kicker}
      title={title ?? 'Aerodynamics explorer'}
      subtitle={subtitle ?? 'Move the sliders and watch the flow quantities update live.'}
      onReset={() => setResetSignal((s) => s + 1)}
    >
      <div className="var-tabs" style={{ marginBottom: 12 }}>
        <Segmented
          ariaLabel="Aerodynamics mode"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'isentropic', label: 'Isentropic' },
            { value: 'shock', label: 'Normal shock' },
            { value: 'airfoil', label: 'Airfoil' },
            { value: 'boundary', label: 'Boundary layer' },
            { value: 'atmosphere', label: 'Atmosphere' },
          ]}
        />
      </div>
      {mode === 'isentropic' ? <IsentropicMode key={resetSignal} /> : null}
      {mode === 'shock' ? <ShockMode key={resetSignal} /> : null}
      {mode === 'airfoil' ? <AirfoilMode key={resetSignal} /> : null}
      {mode === 'boundary' ? <BoundaryMode key={resetSignal} /> : null}
      {mode === 'atmosphere' ? <AtmosphereMode key={resetSignal} /> : null}
    </WidgetFrame>
  );
}
