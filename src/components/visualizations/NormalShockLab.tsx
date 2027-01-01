import { useState, type ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, Gauge, ShieldCheck } from 'lucide-react';
import { PresetButtons, Slider, Stat, WidgetFrame } from '../ui/Controls';
import { Tex } from '../mathematics/Tex';

type Mode = 'jump' | 'moving' | 'pitot' | 'second-law';

interface Props {
  mode?: Mode;
  title?: string;
  subtitle?: string;
}

const GAMMA = 1.4;
const R_AIR = 287.05;

interface ShockState {
  pRatio: number;
  rhoRatio: number;
  tRatio: number;
  mach2: number;
  p02p01: number;
  entropy: number;
}

function shockState(M: number): ShockState {
  const m2 = M * M;
  const pRatio = 1 + ((2 * GAMMA) / (GAMMA + 1)) * (m2 - 1);
  const rhoRatio = ((GAMMA + 1) * m2) / (2 + (GAMMA - 1) * m2);
  const tRatio = pRatio / rhoRatio;
  const mach2 = Math.sqrt((1 + ((GAMMA - 1) / 2) * m2) / (GAMMA * m2 - (GAMMA - 1) / 2));
  const p02p01 =
    Math.pow(((GAMMA + 1) * m2) / ((GAMMA - 1) * m2 + 2), GAMMA / (GAMMA - 1)) *
    Math.pow((GAMMA + 1) / (2 * GAMMA * m2 - (GAMMA - 1)), 1 / (GAMMA - 1));
  return { pRatio, rhoRatio, tRatio, mach2, p02p01, entropy: -Math.log(p02p01) };
}

function isentropicP0OverP(M: number): number {
  return Math.pow(1 + ((GAMMA - 1) / 2) * M * M, GAMMA / (GAMMA - 1));
}

function Arrow({
  x1,
  y1,
  x2,
  y2,
  color,
  width = 2,
  opacity = 1,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  width?: number;
  opacity?: number;
}) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = 6.5;
  const spread = 0.48;
  const ax = x2 - head * Math.cos(angle - spread);
  const ay = y2 - head * Math.sin(angle - spread);
  const bx = x2 - head * Math.cos(angle + spread);
  const by = y2 - head * Math.sin(angle + spread);
  return (
    <g opacity={opacity}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${ax},${ay} ${bx},${by}`} fill={color} />
    </g>
  );
}

function RatioBars({ rows, title }: { rows: { label: string; value: string; pct: number; color: string }[]; title: string }) {
  return (
    <div className="nsl-bars" aria-label={title}>
      <div className="nsl-bars-title">{title}</div>
      {rows.map((row) => (
        <div className="nsl-bar" key={row.label}>
          <span className="k">{row.label}</span>
          <div className="track" aria-hidden="true">
            <span style={{ width: `${Math.max(2, Math.min(100, row.pct))}%`, background: row.color }} />
          </div>
          <span className="v">{row.value}</span>
        </div>
      ))}
    </div>
  );
}

function Insight({ children }: { children: ReactNode }) {
  return (
    <div className="nsl-insight">
      <ShieldCheck size={14} aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}

function pick(value: number, presets: { label: string; value: number }[], onPick: (v: number) => void) {
  return (
    <PresetButtons
      options={presets.map((p) => ({ value: String(p.value), label: p.label }))}
      value={presets.find((p) => Math.abs(p.value - value) < 1e-6)?.value.toString() ?? ''}
      onChange={(v) => onPick(Number(v))}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 1. Stationary normal shock: what jumps and what survives                    */
/* -------------------------------------------------------------------------- */

function JumpMode() {
  const [M1, setM1] = useState(2.0);
  const s = shockState(M1);
  const uRatio = 1 / s.rhoRatio;
  const heat = Math.min(1, Math.max(0, (s.tRatio - 1) / 4));
  const insight =
    M1 < 1.25
      ? `A weak shock barely changes the flow. Pressure rises only ${((s.pRatio - 1) * 100).toFixed(1)}% and the entropy rise is tiny (Δs/R = ${s.entropy.toFixed(3)}), so the jump is almost isentropic.`
      : M1 < 2.6
        ? `Static pressure jumps ${s.pRatio.toFixed(2)}×, but total pressure falls to ${s.p02p01.toFixed(3)}×. The missing ${((1 - s.p02p01) * 100).toFixed(1)}% is pressure recovery you can never get back.`
        : `This is a strong shock: density is approaching its 6× ceiling (${s.rhoRatio.toFixed(2)}× now), while only ${(s.p02p01 * 100).toFixed(1)}% of total pressure survives.`;

  return (
    <div className="nsl-layout">
      <div className="nsl-side">
        <div className="formula-line">
          <Tex display>{String.raw`\frac{p_2}{p_1}=1+\frac{2\gamma}{\gamma+1}(M_1^2-1)`}</Tex>
        </div>
        <Slider label="Upstream Mach number M₁" value={M1} min={1.02} max={4} step={0.01} format={(v) => v.toFixed(2)} onChange={setM1} accent="red" />
        {pick(M1, [{ label: 'Weak 1.2', value: 1.2 }, { label: 'Mach 2', value: 2 }, { label: 'Strong 3', value: 3 }], setM1)}
        <div className="note-line">
          Upstream is supersonic; downstream is always subsonic. The two conservation laws that matter most here are mass and momentum; energy fixes total temperature, not total pressure.
        </div>
      </div>

      <div className="nsl-main">
        <div className="nsl-canvas">
          <svg viewBox="0 0 360 216" role="img" aria-label={`Normal shock schematic at Mach ${M1.toFixed(2)}. Upstream supersonic flow decelerates to subsonic downstream while pressure, density and temperature rise.`}>
            <rect width="360" height="216" fill="var(--viz-surface)" />
            <rect x="0" y="58" width="172" height="112" fill="var(--viz-blue)" opacity="0.07" />
            <rect x="176" y="58" width="184" height="112" fill="var(--viz-red)" opacity={0.05 + 0.13 * heat} />
            <line x1="0" y1="58" x2="360" y2="58" stroke="var(--line-strong)" strokeWidth="1" />
            <line x1="0" y1="170" x2="360" y2="170" stroke="var(--line-strong)" strokeWidth="1" />
            <line x1="174" y1="42" x2="174" y2="186" stroke="var(--viz-red)" strokeWidth="3" strokeLinecap="round" />
            <line x1="174" y1="42" x2="174" y2="186" stroke="var(--viz-red)" strokeWidth="9" opacity="0.12" strokeLinecap="round" />

            <text x="14" y="21" fontSize="9.5" fontFamily="var(--font-mono)" letterSpacing="0.08em" fill="var(--viz-blue)">UPSTREAM · 1</text>
            <text x="14" y="39" fontSize="13" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--viz-ink)">M₁ = {M1.toFixed(2)}</text>
            <text x="14" y="53" fontSize="9.5" fontFamily="var(--font-ui)" fill="var(--viz-muted)">supersonic</text>
            <text x="346" y="21" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" letterSpacing="0.08em" fill="var(--viz-red)">DOWNSTREAM · 2</text>
            <text x="346" y="39" textAnchor="end" fontSize="13" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--viz-ink)">M₂ = {s.mach2.toFixed(3)}</text>
            <text x="346" y="53" textAnchor="end" fontSize="9.5" fontFamily="var(--font-ui)" fill="var(--viz-muted)">subsonic</text>
            <text x="174" y="38" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--viz-red)">normal shock</text>

            {[80, 100, 120, 140, 160].map((y) => (
              <Arrow key={y} x1={18} y1={y} x2={150} y2={y} color="var(--viz-blue)" width={2.2} />
            ))}
            {[66, 81, 96, 111, 126, 141, 156, 165].map((y) => (
              <Arrow key={y} x1={188} y1={y} x2={188 + Math.max(26, 92 * uRatio)} y2={y} color="var(--viz-red)" width={2.2} />
            ))}
            <text x="18" y="194" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--viz-muted)">fast &amp; light</text>
            <text x="342" y="194" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--viz-muted)">slow, compressed &amp; hot</text>
          </svg>
        </div>

        <RatioBars
          title="How each quantity changes across the shock"
          rows={[
            { label: 'static p₂/p₁', value: `${s.pRatio.toFixed(2)}×`, pct: (s.pRatio / 18.5) * 100, color: 'var(--viz-red)' },
            { label: 'density ρ₂/ρ₁', value: `${s.rhoRatio.toFixed(2)}×`, pct: (s.rhoRatio / 6) * 100, color: 'var(--viz-amber)' },
            { label: 'temp T₂/T₁', value: `${s.tRatio.toFixed(2)}×`, pct: (s.tRatio / 6) * 100, color: 'var(--viz-purple)' },
            { label: 'speed u₂/u₁', value: `${uRatio.toFixed(2)}×`, pct: uRatio * 100, color: 'var(--viz-blue)' },
            { label: 'total p₀₂/p₀₁', value: `${s.p02p01.toFixed(3)}×`, pct: s.p02p01 * 100, color: 'var(--viz-amber)' },
          ]}
        />
        <Insight>{insight}</Insight>
      </div>

      <div className="nsl-readouts">
        <Stat label="p₂ / p₁" value={s.pRatio.toFixed(4)} tone="accent" />
        <Stat label="ρ₂ / ρ₁" value={s.rhoRatio.toFixed(4)} />
        <Stat label="T₂ / T₁" value={s.tRatio.toFixed(4)} tone="green" />
        <Stat label="M₂ downstream" value={s.mach2.toFixed(4)} />
        <Stat label="p₀₂ / p₀₁" value={s.p02p01.toFixed(4)} />
        <Stat label="Δs / R" value={s.entropy.toFixed(4)} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Moving shock and shock tube                                             */
/* -------------------------------------------------------------------------- */

function MovingMode() {
  const [Ms, setMs] = useState(2.0);
  const [T1, setT1] = useState(288.15);
  const [time, setTime] = useState(0.8);
  const s = shockState(Ms);
  const a1 = Math.sqrt(GAMMA * R_AIR * T1);
  const Us = Ms * a1;
  const V2 = (2 / (GAMMA + 1)) * Us * (1 - 1 / (Ms * Ms));

  const tubeX0 = 22;
  const diaphragmX = 110;
  const tubeX1 = 338;
  const drivenLengthM = 1.8;
  const pxPerM = (tubeX1 - diaphragmX) / drivenLengthM;
  const shockM = Math.min(drivenLengthM, (Us * time) / 1000);
  const contactM = Math.min(shockM, (V2 * time) / 1000);
  const shockX = diaphragmX + shockM * pxPerM;
  const contactX = diaphragmX + contactM * pxPerM;
  const fanX = Math.max(tubeX0 + 12, diaphragmX - 10 - 38 * (time / 1.2));
  const arrowLen = Math.max(10, Math.min(42, (V2 / 600) * 36));

  const insight =
    Ms < 1.25
      ? `A weak moving shock travels only a little faster than sound (Uₛ = ${Us.toFixed(0)} m/s) and pushes the gas gently (V₂ = ${V2.toFixed(0)} m/s).`
      : `The shock outruns the gas behind it: ${Us.toFixed(0)} m/s versus ${V2.toFixed(0)} m/s. Lower T₁ to change both speeds while every pressure and density ratio stays fixed.`;

  return (
    <div className="nsl-layout">
      <div className="nsl-side">
        <div className="formula-line">
          <Tex display>{String.raw`\begin{aligned}U_s&=M_s a_1\\ V_2&=\frac{2}{\gamma+1}U_s\left(1-\frac{1}{M_s^2}\right)\end{aligned}`}</Tex>
        </div>
        <Slider label="Shock Mach number Mₛ" value={Ms} min={1.05} max={4} step={0.01} format={(v) => v.toFixed(2)} onChange={setMs} accent="red" />
        <Slider label="Upstream temperature T₁" value={T1} min={220} max={320} step={0.1} unit="K" format={(v) => v.toFixed(1)} onChange={setT1} />
        <Slider label="Time after rupture t" value={time} min={0.1} max={1.2} step={0.05} unit="ms" format={(v) => v.toFixed(2)} onChange={setTime} accent="blue" />
        {pick(Ms, [{ label: 'Ms 1.5', value: 1.5 }, { label: 'Ms 2', value: 2 }, { label: 'Ms 3', value: 3 }], setMs)}
      </div>

      <div className="nsl-main">
        <div className="nsl-canvas">
          <svg viewBox="0 0 360 216" role="img" aria-label={`Shock tube at time ${time.toFixed(2)} milliseconds. A shock at ${shockM.toFixed(2)} metres travels right into still gas while a contact surface follows behind it.`}>
            <rect width="360" height="216" fill="var(--viz-surface)" />
            <rect x={tubeX0} y="62" width={tubeX1 - tubeX0} height="92" fill="var(--viz-blue)" opacity="0.06" />
            <rect x={tubeX0} y="62" width={Math.max(0, contactX - tubeX0)} height="92" fill="var(--viz-amber)" opacity="0.16" />
            <rect x={contactX} y="62" width={Math.max(0, shockX - contactX)} height="92" fill="var(--viz-red)" opacity={Math.min(0.32, 0.1 + (s.pRatio / 18) * 0.2)} />
            <rect x={shockX} y="62" width={Math.max(0, tubeX1 - shockX)} height="92" fill="var(--viz-blue)" opacity="0.1" />

            <line x1={tubeX0} y1="62" x2={tubeX1} y2="62" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
            <line x1={tubeX0} y1="154" x2={tubeX1} y2="154" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
            <line x1={tubeX0} y1="62" x2={tubeX0} y2="154" stroke="var(--ink)" strokeWidth="2.4" />
            <line x1={tubeX1} y1="62" x2={tubeX1} y2="154" stroke="var(--ink)" strokeWidth="2.4" />

            <line x1={diaphragmX} y1="58" x2={diaphragmX} y2="158" stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="4 4" />
            <text x={diaphragmX} y="170" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--viz-muted)">original diaphragm</text>

            {[0, 1, 2].map((i) => (
              <line key={i} x1={diaphragmX} y1={64 + i * 30} x2={fanX} y2={78 + i * 30} stroke="var(--viz-amber)" strokeWidth="1" opacity="0.5" />
            ))}
            <text x={tubeX0 + 2} y="21" fontSize="9" fontFamily="var(--font-mono)" fill="var(--viz-amber)">driver gas · hot</text>
            <text x={tubeX0 + 2} y="35" fontSize="9" fontFamily="var(--font-mono)" fill="var(--viz-amber)">expansion fan</text>
            <text x={tubeX1 - 2} y="21" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--viz-blue)">driven gas at rest</text>

            <line x1={contactX} y1="62" x2={contactX} y2="154" stroke="var(--viz-purple)" strokeWidth="1.7" strokeDasharray="4 3" />
            <line x1={shockX} y1="56" x2={shockX} y2="160" stroke="var(--viz-red)" strokeWidth="3.2" strokeLinecap="round" />
            <line x1={shockX} y1="56" x2={shockX} y2="160" stroke="var(--viz-red)" strokeWidth="10" opacity="0.12" strokeLinecap="round" />

            <text x={Math.min(tubeX1 - 32, shockX + 6)} y="80" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--viz-red)">shock</text>

            {[88, 108, 128, 150].map((y) => (
              <circle key={`still-${y}`} cx={Math.min(tubeX1 - 12, shockX + 14)} cy={y} r="1.6" fill="var(--viz-blue)" opacity="0.5" />
            ))}
            {shockX - contactX > 34
              ? [86, 110, 134].map((y) => (
                  <Arrow key={`ind-${y}`} x1={contactX + 8} y1={y} x2={Math.min(shockX - 8, contactX + 8 + arrowLen)} y2={y} color="var(--viz-red)" width={2} />
                ))
              : null}

            <text x={tubeX0} y="194" fontSize="9" fontFamily="var(--font-mono)" fill="var(--viz-muted)">t = {time.toFixed(2)} ms</text>
            <text x={tubeX1} y="194" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--viz-muted)">shock at {shockM.toFixed(2)} m · tube 1.8 m</text>
          </svg>
        </div>
        <div className="viz-caption">
          <span style={{ color: 'var(--viz-red)' }}>— shock front</span>
          <span style={{ color: 'var(--viz-purple)' }}>- - contact surface</span>
          <span style={{ color: 'var(--viz-amber)' }}>— expansion fan</span>
          <span>dashed line = original diaphragm</span>
        </div>

        <RatioBars
          title="Laboratory-frame speeds (set by Mₛ and T₁)"
          rows={[
            { label: 'shock Uₛ', value: `${Us.toFixed(0)} m/s`, pct: (Us / 1434) * 100, color: 'var(--viz-red)' },
            { label: 'gas V₂', value: `${V2.toFixed(0)} m/s`, pct: (V2 / 1434) * 100, color: 'var(--viz-amber)' },
          ]}
        />
        <Insight>{insight}</Insight>
      </div>

      <div className="nsl-readouts">
        <Stat label="a₁ upstream sound speed" value={`${a1.toFixed(2)} m/s`} />
        <Stat label="Uₛ shock speed" value={`${Us.toFixed(1)} m/s`} tone="accent" />
        <Stat label="V₂ induced velocity" value={`${V2.toFixed(1)} m/s`} tone="green" />
        <Stat label="p₂ / p₁" value={s.pRatio.toFixed(4)} />
        <Stat label="T₂ / T₁" value={s.tRatio.toFixed(4)} />
        <Stat label="p₀₂ / p₀₁" value={s.p02p01.toFixed(4)} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Pitot probe: subsonic vs supersonic measurement                         */
/* -------------------------------------------------------------------------- */

function PitotMode() {
  const [M1, setM1] = useState(2.0);
  const supersonic = M1 > 1;
  const iso = isentropicP0OverP(M1);
  const s = shockState(M1);
  const measured = supersonic ? s.p02p01 * iso : iso;
  const inferred = Math.sqrt(5 * (Math.pow(measured, 2 / 7) - 1));
  const errorPct = ((inferred - M1) / M1) * 100;
  const errorDisplay = Math.abs(errorPct) < 0.05 ? '0.0%' : `${errorPct > 0 ? '+' : ''}${errorPct.toFixed(1)}%`;

  const insight = supersonic
    ? `Ignoring the shock would read this probe as Mach ${inferred.toFixed(2)} instead of ${M1.toFixed(2)} — a ${Math.abs(errorPct).toFixed(1)}% underestimate. The gap widens quickly at higher Mach.`
    : `No shock stands ahead of the probe. The flow decelerates smoothly to rest, so the port pressure is the upstream stagnation pressure and the isentropic formula is exact.`;

  return (
    <div className="nsl-layout">
      <div className="nsl-side">
        <div className="formula-line">
          <Tex display>{String.raw`\frac{p_{02}}{p_1}=\underbrace{\frac{p_{02}}{p_{01}}}_{\text{shock loss}}\;\underbrace{\frac{p_{01}}{p_1}}_{\text{isentropic}}`}</Tex>
        </div>
        <Slider label="True Mach number M₁" value={M1} min={0.3} max={4} step={0.01} format={(v) => v.toFixed(2)} onChange={setM1} accent="blue" />
        {pick(M1, [{ label: 'Subsonic 0.8', value: 0.8 }, { label: 'Mach 2', value: 2 }, { label: 'Mach 3', value: 3 }], setM1)}
        <div className="note-line">
          A pitot probe only reports one pressure. Interpreting it correctly depends on whether the stream reaching the port has passed through a shock.
        </div>
      </div>

      <div className="nsl-main">
        <div className="nsl-canvas">
          <svg viewBox="0 0 360 216" role="img" aria-label={supersonic ? `Supersonic pitot probe at Mach ${M1.toFixed(2)} with a normal shock standing ahead of the nose.` : `Subsonic pitot probe at Mach ${M1.toFixed(2)} with smooth flow around the nose.`}>
            <rect width="360" height="216" fill="var(--viz-surface)" />
            {supersonic ? (
              <>
                <rect x="0" y="52" width="196" height="116" fill="var(--viz-blue)" opacity="0.07" />
                <rect x="198" y="52" width="162" height="116" fill="var(--viz-red)" opacity="0.06" />
                <path d="M 200 52 Q 190 112 200 168" fill="none" stroke="var(--viz-red)" strokeWidth="3" strokeLinecap="round" />
                <path d="M 200 52 Q 190 112 200 168" fill="none" stroke="var(--viz-red)" strokeWidth="9" opacity="0.12" strokeLinecap="round" />
                <text x="196" y="42" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--viz-red)">normal shock</text>
                <text x="14" y="23" fontSize="9.5" fontFamily="var(--font-mono)" letterSpacing="0.08em" fill="var(--viz-blue)">SUPERSONIC · M₁ = {M1.toFixed(2)}</text>
                {[76, 104, 132, 160].map((y) => (
                  <Arrow key={y} x1={16} y1={y} x2={172} y2={y} color="var(--viz-blue)" width={2.1} />
                ))}
                {[84, 112, 140].map((y) => (
                  <Arrow key={y} x1={208} y1={y} x2={234} y2={y} color="var(--viz-red)" width={2.1} />
                ))}
              </>
            ) : (
              <>
                <rect x="0" y="52" width="360" height="116" fill="var(--viz-green)" opacity="0.05" />
                <text x="14" y="23" fontSize="9.5" fontFamily="var(--font-mono)" letterSpacing="0.08em" fill="var(--viz-green)">SUBSONIC · M₁ = {M1.toFixed(2)}</text>
                {[78, 106, 144].map((y) => (
                  <Arrow key={y} x1={16} y1={y} x2={200} y2={y} color="var(--viz-green)" width={2.1} />
                ))}
                <path d="M 196 84 Q 230 84 246 66" fill="none" stroke="var(--viz-green)" strokeWidth="1.6" />
                <path d="M 196 140 Q 230 140 246 158" fill="none" stroke="var(--viz-green)" strokeWidth="1.6" />
                <text x="14" y="40" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--viz-green)">no shock · smooth deceleration</text>
              </>
            )}

            <path d="M 286 82 H 342 V 154 H 286 Q 254 154 254 118 Q 254 82 286 82 Z" fill="var(--surface-2)" stroke="var(--line-strong)" strokeWidth="1.6" />
            <line x1="296" y1="100" x2="296" y2="136" stroke="var(--line-strong)" strokeWidth="1" />
            <circle cx="260" cy="118" r="7" fill="var(--bg-elevated)" stroke="var(--ink)" strokeWidth="1.6" />
            <circle cx="260" cy="118" r="2.2" fill="var(--accent)" />
            <text x="298" y="176" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--viz-muted)">pitot probe</text>
            <text x="18" y="194" fontSize="9" fontFamily="var(--font-mono)" fill="var(--viz-muted)">measured port pressure ÷ upstream static pressure</text>
            <text x="342" y="194" textAnchor="end" fontSize="13" fontFamily="var(--font-mono)" fontWeight="600" fill={supersonic ? 'var(--viz-red)' : 'var(--viz-green)'}>{measured.toFixed(3)}</text>
          </svg>
        </div>

        <RatioBars
          title="Port pressure compared with an isentropic reference"
          rows={[
            { label: 'probe reads p₀/p₁', value: measured.toFixed(2), pct: (measured / iso) * 100, color: supersonic ? 'var(--viz-red)' : 'var(--viz-green)' },
            { label: 'isentropic p₀₁/p₁', value: iso.toFixed(2), pct: 100, color: 'var(--viz-blue)' },
            { label: 'shock p₀₂/p₀₁', value: `${(supersonic ? s.p02p01 : 1).toFixed(3)}`, pct: (supersonic ? s.p02p01 : 1) * 100, color: 'var(--viz-amber)' },
          ]}
        />
        <Insight>{insight}</Insight>
      </div>

      <div className="nsl-readouts">
        <Stat label="True Mach M₁" value={M1.toFixed(3)} tone="accent" />
        <Stat label="Probe reading p₀ / p₁" value={measured.toFixed(4)} />
        <Stat label="Isentropic p₀₁ / p₁" value={iso.toFixed(4)} />
        <Stat label="Shock loss p₀₂ / p₀₁" value={(supersonic ? s.p02p01 : 1).toFixed(4)} tone={supersonic ? 'red' : 'green'} small={supersonic} />
        <Stat label="Mach from subsonic formula" value={inferred.toFixed(4)} />
        <Stat label="Mach error" value={errorDisplay} tone={supersonic ? 'red' : 'green'} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Second law: physical shock vs unphysical expansion discontinuity         */
/* -------------------------------------------------------------------------- */

function SecondLawMode() {
  const [M1, setM1] = useState(2.0);
  const s = shockState(M1);
  const valid = M1 > 1 && s.entropy >= 0;

  const xMin = 0.45;
  const xMax = 4;
  const yMin = -1.8;
  const yMax = 2.2;
  const x0 = 46;
  const x1 = 330;
  const yTop = 30;
  const yBottom = 172;
  const xOf = (m: number) => x0 + ((m - xMin) / (xMax - xMin)) * (x1 - x0);
  const yOf = (v: number) => yBottom - ((Math.max(yMin, Math.min(yMax, v)) - yMin) / (yMax - yMin)) * (yBottom - yTop);

  const sample = (from: number, to: number, n = 80) =>
    Array.from({ length: n }, (_, i) => {
      const m = from + ((to - from) * i) / (n - 1);
      return `${xOf(m).toFixed(1)},${yOf(shockState(m).entropy).toFixed(1)}`;
    }).join(' ');

  const physicalCurve = sample(1.01, xMax);
  const unphysicalCurve = sample(xMin, 0.99);

  return (
    <div className="nsl-layout">
      <div className="nsl-side">
        <div className="formula-line">
          <Tex display>{String.raw`\Delta s=-R\ln\frac{p_{02}}{p_{01}}\;\ge\;0`}</Tex>
        </div>
        <Slider label="Candidate upstream Mach number M₁" value={M1} min={xMin} max={xMax} step={0.01} format={(v) => v.toFixed(2)} onChange={setM1} accent="red" />
        {pick(M1, [{ label: 'Expansion 0.5', value: 0.5 }, { label: 'Physical 2', value: 2 }, { label: 'Strong 3.5', value: 3.5 }], setM1)}
        <div className="note-line">
          The jump algebra does not know the arrow of time. Drag below M₁ = 1 and watch entropy go negative, total pressure rise, and the downstream flow turn supersonic.
        </div>
      </div>

      <div className="nsl-main">
        <div className="nsl-canvas">
          <svg viewBox="0 0 360 216" role="img" aria-label={`Entropy rise across a candidate shock at Mach ${M1.toFixed(2)}. The physical branch M1 above one has positive entropy; the unphysical branch below one has negative entropy.`}>
            <rect width="360" height="216" fill="var(--viz-surface)" />
            <rect x={x0} y={yTop} width={xOf(1) - x0} height={yBottom - yTop} fill="var(--viz-red)" opacity="0.07" />
            <rect x={xOf(1)} y={yTop} width={x1 - xOf(1)} height={yBottom - yTop} fill="var(--viz-green)" opacity="0.07" />

            {[yMin, -0.8, 0, 1, 2].map((v) => (
              <g key={v}>
                <line x1={x0} y1={yOf(v)} x2={x1} y2={yOf(v)} stroke={v === 0 ? 'var(--viz-axis)' : 'var(--viz-grid)'} strokeWidth={v === 0 ? 1.2 : 1} />
                <text x={x0 - 6} y={yOf(v) + 3} textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--viz-muted)">{v.toFixed(1)}</text>
              </g>
            ))}
            {[1, 2, 3, 4].map((m) => (
              <g key={m}>
                <line x1={xOf(m)} y1={yTop} x2={xOf(m)} y2={yBottom} stroke="var(--viz-grid)" />
                <text x={xOf(m)} y={yBottom + 15} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--viz-muted)">{m}</text>
              </g>
            ))}
            <line x1={xOf(1)} y1={yTop} x2={xOf(1)} y2={yBottom} stroke="var(--viz-axis)" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x={x0 + 6} y={yTop + 14} fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--viz-red)">entropy falls ✕</text>
            <text x={x1 - 6} y={yTop + 14} textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--viz-green)">entropy rises ✓</text>
            <text x={xOf(1) - 5} y={yTop + 29} textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--viz-muted)">M₁ = 1</text>

            <polyline points={unphysicalCurve} fill="none" stroke="var(--viz-red)" strokeWidth="2" strokeDasharray="5 4" />
            <polyline points={physicalCurve} fill="none" stroke="var(--viz-green)" strokeWidth="2.4" />
            <line x1={xOf(M1)} y1={yOf(0)} x2={xOf(M1)} y2={yOf(s.entropy)} stroke={valid ? 'var(--viz-green)' : 'var(--viz-red)'} strokeWidth="1" strokeDasharray="2 3" />
            <circle cx={xOf(M1)} cy={yOf(s.entropy)} r="5" fill={valid ? 'var(--viz-green)' : 'var(--viz-red)'} stroke="var(--surface)" strokeWidth="1.5" />

            <text x={x1} y="206" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--viz-muted)">upstream Mach M₁ →</text>
            <text x="10" y="18" fontSize="9" fontFamily="var(--font-mono)" fill="var(--viz-muted)">Δs / R</text>
            <text x={xOf(M1) + (M1 > 3 ? -8 : 8)} y={Math.max(18, yOf(s.entropy) - 9)} textAnchor={M1 > 3 ? 'end' : 'start'} fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="600" fill={valid ? 'var(--viz-green)' : 'var(--viz-red)'}>
              {s.entropy >= 0 ? '+' : ''}{s.entropy.toFixed(2)}
            </text>
          </svg>
        </div>

        <div className={`nsl-verdict ${valid ? 'ok' : 'bad'}`} role="status">
          {valid ? <CheckCircle2 size={17} aria-hidden="true" /> : <AlertTriangle size={17} aria-hidden="true" />}
          <div>
            <div className="v-title">{valid ? 'Entropy increases: admissible compression shock' : 'Entropy falls: not a possible steady shock'}</div>
            <div className="v-text">
              {valid
                ? `M₁ > 1 and M₂ = ${s.mach2.toFixed(2)} < 1. Total pressure falls to ${s.p02p01.toFixed(3)}×, so Δs/R = ${s.entropy.toFixed(3)} is positive.`
                : `M₁ < 1 gives M₂ = ${s.mach2.toFixed(2)} > 1 and total pressure rises to ${s.p02p01.toFixed(3)}×. This would be an expansion shock with Δs/R = ${s.entropy.toFixed(3)}, forbidden by the second law.`}
            </div>
          </div>
        </div>
        <Insight>
          The vertical dashed line at M₁ = 1 is not an arbitrary cutoff — it is where Δs changes sign. Nature takes the branch where entropy increases, which is exactly the supersonic-to-subsonic compression branch.
        </Insight>
      </div>

      <div className="nsl-readouts">
        <Stat label="Candidate M₁" value={M1.toFixed(3)} tone="accent" />
        <Stat label="M₂ downstream" value={s.mach2.toFixed(4)} />
        <Stat label="p₂ / p₁" value={s.pRatio.toFixed(4)} />
        <Stat label="p₀₂ / p₀₁" value={s.p02p01.toFixed(4)} tone={valid ? 'green' : 'red'} />
        <Stat label="Δs / R" value={s.entropy.toFixed(4)} tone={valid ? 'green' : 'red'} />
        <Stat label="Second-law verdict" value={valid ? 'Physical compression' : 'Unphysical expansion'} tone={valid ? 'green' : 'red'} small />
      </div>
    </div>
  );
}

const COPY: Record<Mode, { kicker: string; title: string; subtitle: string }> = {
  jump: {
    kicker: 'Smart lab · stationary shock',
    title: 'Inside a normal shock: what jumps and what survives',
    subtitle: 'Drag Mach number and read the cross-section, the property bars, and the exact ratios together.',
  },
  moving: {
    kicker: 'Smart lab · moving shock',
    title: 'Shock tube: a moving shock in the laboratory frame',
    subtitle: 'Change shock Mach number, gas temperature, and time since rupture. Watch the front, contact surface, and induced gas velocity move.',
  },
  pitot: {
    kicker: 'Smart lab · supersonic measurement',
    title: 'Pitot probe: what the port actually measures',
    subtitle: 'Compare the true Mach number with the reading a probe gives when a shock stands in front of it.',
  },
  'second-law': {
    kicker: 'Smart lab · entropy admissibility',
    title: 'Second law on trial: which branch is physical?',
    subtitle: 'Explore both sides of M₁ = 1 and watch the entropy test accept the compression shock and reject the expansion discontinuity.',
  },
};

export function NormalShockLab({ mode = 'jump', title, subtitle }: Props) {
  const [resetSignal, setResetSignal] = useState(0);
  const copy = COPY[mode];
  return (
    <WidgetFrame
      kicker={copy.kicker}
      title={title ?? copy.title}
      subtitle={subtitle ?? copy.subtitle}
      onReset={() => setResetSignal((s) => s + 1)}
    >
      {mode === 'jump' ? <JumpMode key={resetSignal} /> : null}
      {mode === 'moving' ? <MovingMode key={resetSignal} /> : null}
      {mode === 'pitot' ? <PitotMode key={resetSignal} /> : null}
      {mode === 'second-law' ? <SecondLawMode key={resetSignal} /> : null}
      <div className="nsl-foot">
        <Gauge size={12} aria-hidden="true" /> Live values use γ = 1.4 and R = 287.05 J/(kg·K) for air. Formulas are evaluated in your browser; nothing is precomputed.
      </div>
    </WidgetFrame>
  );
}
