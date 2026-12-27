import { useEffect, useMemo, useRef, useState } from 'react';
import { Crosshair, Radio, Waves } from 'lucide-react';
import { Segmented, Slider, Stat, WidgetFrame } from '../ui/Controls';
import { Tex } from '../mathematics/Tex';
import { seededRandom } from '../../engine/mathematics/probability';

type Mode = 'bullets' | 'waves' | 'electrons';

const W = 580;
const H = 320;
const PAD = { l: 42, r: 16, t: 22, b: 66 };
const PW = W - PAD.l - PAD.r;
const PH = H - PAD.t - PAD.b;

interface Props {
  title?: string;
  subtitle?: string;
}

export function DoubleSlitExplorer({ title = 'The double-slit experiment, three ways', subtitle }: Props) {
  const [mode, setMode] = useState<Mode>('electrons');
  const [d, setD] = useState(2.0); // nm
  const [lambda, setLambda] = useState(0.05); // nm
  const [L, setL] = useState(1.0); // m
  const [distinguish, setDistinguish] = useState(0); // 0..1
  const [hits, setHits] = useState<number[]>([]);
  const [seedTick, setSeedTick] = useState(0);
  const runCount = useRef(0);

  const reset = () => { setMode('electrons'); setD(2); setLambda(0.05); setL(1); setDistinguish(0); setHits([]); };

  const spacing = (lambda * 1e-9 * L) / (d * 1e-9);
  const xMax = Math.max(1e-7, 3.5 * spacing);
  const visibility = mode === 'electrons' ? 1 - distinguish : mode === 'waves' ? 1 : 0;

  const intensity = useMemo(() => {
    const slitWidth = 0.25 * d * 1e-9;
    const env = (x: number) => {
      const arg = (Math.PI * slitWidth * x) / (lambda * 1e-9 * L);
      return Math.abs(arg) < 1e-12 ? 1 : (Math.sin(arg) / arg) ** 2;
    };
    const phase = (x: number) => (2 * Math.PI * d * 1e-9 * x) / (lambda * 1e-9 * L);
    const raw = (x: number) => env(x) * (1 + visibility * Math.cos(phase(x)));
    const N = 361;
    const xs = Array.from({ length: N }, (_, i) => -xMax + (2 * xMax * i) / (N - 1));
    const ys = xs.map(raw);
    const max = Math.max(...ys, 1e-9);
    return { xs, ys, max, raw, env, phase };
  }, [d, lambda, L, visibility, xMax]);

  useEffect(() => {
    setHits([]);
    runCount.current = 0;
  }, [mode, d, lambda, L, distinguish]);

  const sample = (count: number) => {
    if (mode === 'waves') return;
    const rng = seededRandom(1234567 + seedTick * 7919 + runCount.current * 104729 + Math.round(d * 100) + Math.round(lambda * 1000) + Math.round(L * 100) + Math.round(distinguish * 100));
    const picked: number[] = [];
    let guard = 0;
    while (picked.length < count && guard < count * 80) {
      guard += 1;
      const x = -xMax + rng() * 2 * xMax;
      const y = rng();
      if (y <= intensity.raw(x) / (intensity.max * 1.02)) picked.push(x);
    }
    runCount.current += 1;
    setSeedTick((t) => t + 1);
    setHits((prev) => [...prev, ...picked].slice(-1200));
  };

  useEffect(() => {
    if (mode === 'waves') { setHits([]); return; }
    // initial batch so the screen is never empty
    if (hits.length === 0) {
      const rng = seededRandom(424242 + (mode === 'electrons' ? Math.round(distinguish * 1000) : 7) + Math.round(d * 10) + Math.round(lambda * 1000) + Math.round(L * 100));
      const picked: number[] = [];
      let guard = 0;
      while (picked.length < 260 && guard < 260 * 80) {
        guard += 1;
        const x = -xMax + rng() * 2 * xMax;
        if (rng() <= intensity.raw(x) / (intensity.max * 1.02)) picked.push(x);
      }
      setHits(picked);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, d, lambda, L, distinguish]);

  const sx = (x: number) => PAD.l + ((x + xMax) / (2 * xMax)) * PW;
  const sy = (y: number) => PAD.t + PH - (y / (intensity.max * 1.12)) * PH;
  const curve = intensity.xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${sx(x).toFixed(1)},${sy(intensity.ys[i]).toFixed(1)}`).join(' ');
  const area = `${curve} L${sx(xMax).toFixed(1)},${PAD.t + PH} L${sx(-xMax).toFixed(1)},${PAD.t + PH} Z`;
  const fringeMm = spacing * 1000;
  const modeLabel = mode === 'electrons' ? 'Electrons (quantum)' : mode === 'waves' ? 'Classical waves' : 'Classical bullets';

  return (
    <WidgetFrame kicker="Interactive lab · quantum interference" title={title} subtitle={subtitle ?? 'Bullets, waves, and electrons feel the same geometry — yet only electrons (and waves) build an interference pattern, and a which-path detector destroys it.'} onReset={reset}>
      <div className="sl-slit-tabs" style={{ marginBottom: 10 }}>
        <Segmented
          ariaLabel="Experiment type"
          value={mode}
          onChange={(m) => { setMode(m); setHits([]); }}
          options={[
            { value: 'bullets', label: 'Bullets' },
            { value: 'waves', label: 'Waves' },
            { value: 'electrons', label: 'Electrons' },
          ]}
        />
        <span className="note-line">{modeLabel}</span>
      </div>
      <div className="widget-grid wide-controls">
        <div className="controls">
          <Slider label="Slit separation d" value={d} min={0.8} max={5} step={0.05} unit="nm" format={(v) => `${v.toFixed(2)} nm`} onChange={setD} />
          <Slider label="de Broglie wavelength λ" value={lambda} min={0.01} max={0.2} step={0.005} unit="nm" format={(v) => `${v.toFixed(3)} nm`} onChange={setLambda} />
          <Slider label="Screen distance L" value={L} min={0.5} max={2} step={0.05} unit="m" format={(v) => `${v.toFixed(2)} m`} onChange={setL} />
          {mode === 'electrons' ? (
            <Slider
              label="Which-path distinguishability D"
              value={distinguish}
              min={0}
              max={1}
              step={0.01}
              format={(v) => v.toFixed(2)}
              onChange={setDistinguish}
              hint="D = 0: paths indistinguishable, full interference. D = 1: a perfect detector knows the slit, fringes vanish."
              accent="red"
            />
          ) : null}
          <div className="seg-row">
            {mode !== 'waves' ? (
              <>
                <button type="button" className="btn sm primary" onClick={() => sample(mode === 'electrons' ? 220 : 120)}>
                  {mode === 'electrons' ? 'Detect 220 electrons' : 'Fire 120 bullets'}
                </button>
                <button type="button" className="btn sm ghost" onClick={() => { setHits([]); setSeedTick((t) => t + 1); }}>Clear screen</button>
              </>
            ) : <span className="note-line">A classical wave deposits energy continuously — no discrete dots.</span>}
          </div>
          <div className="formula-line">
            <Tex display>{mode === 'waves' || (mode === 'electrons' && distinguish < 1) ? 'I(x)\\propto \\operatorname{sinc}^2\\!\\left(\\frac{\\pi a x}{\\lambda L}\\right)\\left[1 + V\\cos\\!\\left(\\frac{2\\pi d x}{\\lambda L}\\right)\\right]' : 'I(x)\\propto \\operatorname{sinc}^2\\!\\left(\\frac{\\pi a x}{\\lambda L}\\right)'}</Tex>
          </div>
          <div className="stat-grid">
            <Stat label="Fringe spacing λL/d" value={`${fringeMm.toFixed(2)} mm`} />
            <Stat label="Visibility V" value={mode === 'electrons' ? (1 - distinguish).toFixed(2) : mode === 'waves' ? '1.00' : '0.00'} tone={visibility > 0.5 ? 'green' : 'accent'} />
            <Stat label="Detections recorded" value={String(hits.length)} />
            <Stat label="Path difference at x" value={`δ = d·x/L`} small />
          </div>
          <div className="note-line">
            {mode === 'bullets' ? 'Each bullet goes through one slit or the other; the arrival distribution is just the sum of two broad beams. No fringes: adding probabilities, not amplitudes.'
              : mode === 'waves' ? 'Two coherent waves overlap and their amplitudes add before squaring. Constructive and destructive interference produce bright and dark fringes.'
                : distinguish === 0 ? 'No detector records the path, so the alternatives are indistinguishable. The amplitudes add first: ψ = ψ₁ + ψ₂, and P = |ψ₁ + ψ₂|² shows interference. Each electron still arrives as one localized dot.'
                  : distinguish >= 0.999 ? 'A perfect which-path detector makes the alternatives distinguishable in principle. The cross term vanishes and the pattern reduces to two overlapping beams — the same as classical bullets.'
                    : 'With partial which-path information, the interference term is multiplied by visibility V = 1 − D. Fringes fade continuously as the paths become distinguishable.'}
          </div>
        </div>
        <div>
          <div className="viz-frame">
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Double-slit intensity pattern and detector screen">
              <rect width={W} height={H} fill="var(--viz-surface)" />
              {/* intensity area */}
              {mode !== 'waves' ? (
                <path d={area} fill="var(--viz-blue)" opacity={0.14} />
              ) : (
                <path d={area} fill="var(--viz-blue)" opacity={0.3} />
              )}
              <path d={curve} fill="none" stroke="var(--viz-blue)" strokeWidth={2} />
              <line x1={PAD.l} y1={PAD.t + PH} x2={W - PAD.r} y2={PAD.t + PH} stroke="var(--viz-axis)" />
              <line x1={PAD.l} y1={PAD.t} x2={PAD.l} y2={PAD.t + PH} stroke="var(--viz-axis)" />
              {/* center line */}
              <line x1={sx(0)} y1={PAD.t} x2={sx(0)} y2={PAD.t + PH} stroke="var(--viz-axis)" strokeDasharray="2 4" opacity={0.5} />
              {/* detector hits */}
              {mode !== 'waves' ? hits.map((xh, i) => {
                const px = sx(xh);
                const jitter = ((i * 37) % 13) - 6;
                return <circle key={i} cx={px} cy={PAD.t + PH + 20 + jitter * 0.9} r={2.2} fill={mode === 'electrons' ? 'var(--viz-red)' : 'var(--viz-amber)'} opacity={0.78} />;
              }) : (
                <rect x={PAD.l} y={PAD.t + PH + 12} width={PW} height={22} fill="var(--viz-blue)" opacity={0.18} />
              )}
              <text x={PAD.l} y={PAD.t + PH + 52} fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">detector screen · arrivals build the distribution</text>
              {/* x ticks */}
              {[-1, -0.5, 0, 0.5, 1].map((f) => (
                <g key={f}>
                  <line x1={sx(f * xMax)} y1={PAD.t + PH} x2={sx(f * xMax)} y2={PAD.t + PH + 5} stroke="var(--viz-axis)" />
                  <text x={sx(f * xMax)} y={H - 4} textAnchor="middle" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">{(f * xMax * 1000).toFixed(1)} mm</text>
                </g>
              ))}
              <text x={12} y={PAD.t + PH / 2} transform={`rotate(-90 12 ${PAD.t + PH / 2})`} textAnchor="middle" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">intensity / probability density</text>
              <text x={W - PAD.r} y={18} textAnchor="end" fontSize={9.5} fontFamily="var(--font-mono)" fill={mode === 'electrons' ? 'var(--viz-red)' : 'var(--viz-blue)'}>{modeLabel} · V = {visibility.toFixed(2)}</text>
            </svg>
            <div className="viz-caption"><span>λ = {lambda.toFixed(3)} nm · d = {d.toFixed(2)} nm · L = {L.toFixed(2)} m</span><span>fringe spacing {fringeMm.toFixed(2)} mm</span></div>
          </div>
          <div className="vec-legend">
            {mode === 'bullets' ? <span><Crosshair size={11} /> localized bullets, added probabilities</span> : mode === 'waves' ? <span><Waves size={11} /> continuous classical wave intensity</span> : <span><Radio size={11} /> electrons detected as individual dots; distribution follows |ψ|²</span>}
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}
