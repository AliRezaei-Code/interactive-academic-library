import { useMemo, useState } from 'react';
import { Segmented, Slider, Stat, WidgetFrame } from '../ui/Controls';
import { Tex } from '../mathematics/Tex';
import { normalBetween, normalCdf, normalPdf } from '../../engine/mathematics/probability';

type Kind = 'gaussian' | 'well';

const W = 560;
const H = 310;
const L0 = 44;
const R0 = 16;
const PW = W - L0 - R0;
const TOP = { y0: 28, y1: 128 };
const BOT = { y0: 166, y1: 268 };

export function WavefunctionExplorer({ title = 'Wave functions, probability, and uncertainty', subtitle }: { title?: string; subtitle?: string }) {
  const [kind, setKind] = useState<Kind>('gaussian');
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(0.7);
  const [zBound, setZBound] = useState(1);
  const [n, setN] = useState(1);
  const [L, setL] = useState(5);
  const [fracBound, setFracBound] = useState(0.65);

  const reset = () => { setKind('gaussian'); setMu(0); setSigma(0.7); setZBound(1); setN(1); setL(5); setFracBound(0.65); };

  const model = useMemo(() => {
    if (kind === 'gaussian') {
      const xLo = mu - 4.3 * sigma; const xHi = mu + 4.3 * sigma;
      const a = mu + zBound * sigma;
      const A = (2 * Math.PI * sigma * sigma) ** -0.25;
      const psi = (x: number) => A * Math.exp(-((x - mu) ** 2) / (4 * sigma * sigma));
      const dens = (x: number) => normalPdf(x, mu, sigma);
      const N = 241;
      const xs = Array.from({ length: N }, (_, i) => xLo + ((xHi - xLo) * i) / (N - 1));
      const ps = xs.map(psi);
      const ds = xs.map(dens);
      const ampMax = Math.max(...ps.map(Math.abs), 1e-9);
      const densMax = Math.max(...ds, 1e-9);
      const prob = normalCdf(a, mu, sigma);
      const dx = sigma; const dp = 1 / (2 * sigma); // ħ = 1
      return {
        xLo, xHi, a, xs, ps, ds, ampMax, densMax, prob,
        meanX: mu, meanP: 0, dx, dp, product: dx * dp,
        energy: null as number | null, nodes: 0, hbar: 1,
        formula: '\\psi(x) = (2\\pi\\sigma^2)^{-1/4}\\exp\\!\\left(-\\frac{(x-\\mu)^2}{4\\sigma^2}\\right)',
        probabilityLabel: `P(X ≤ ${a.toFixed(3)}) = ${(prob * 100).toFixed(2)}%`,
      };
    }
    const boxL = L;
    const norm = Math.sqrt(2 / boxL);
    const psi = (x: number) => norm * Math.sin((n * Math.PI * x) / boxL);
    const dens = (x: number) => psi(x) ** 2;
    const a = fracBound * boxL;
    const N = 281;
    const xs = Array.from({ length: N }, (_, i) => (boxL * i) / (N - 1));
    const ps = xs.map(psi);
    const ds = xs.map(dens);
    const ampMax = Math.max(...ps.map(Math.abs), 1e-9);
    const densMax = Math.max(...ds, 1e-9);
    // exact probability ∫₀ᵃ (2/L) sin²(nπx/L) dx = a/L − sin(2nπa/L)/(2nπ)
    const prob = Math.max(0, Math.min(1, fracBound - Math.sin(2 * n * Math.PI * fracBound) / (2 * n * Math.PI)));
    const dx = boxL * Math.sqrt(1 / 12 - 1 / (2 * n * n * Math.PI * Math.PI));
    const dp = (n * Math.PI) / boxL;
    const energy = (n * n * Math.PI * Math.PI) / (2 * boxL * boxL);
    return {
      xLo: 0, xHi: boxL, a, xs, ps, ds, ampMax, densMax, prob,
      meanX: boxL / 2, meanP: 0, dx, dp, product: dx * dp,
      energy, nodes: n - 1, hbar: 1,
      formula: '\\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\!\\left(\\frac{n\\pi x}{L}\\right),\\qquad x\\in[0,L]',
      probabilityLabel: `P(0 ≤ X ≤ ${a.toFixed(3)}) = ${(prob * 100).toFixed(2)}%`,
    };
  }, [kind, mu, sigma, zBound, n, L, fracBound]);

  const sx = (x: number) => L0 + ((x - model.xLo) / (model.xHi - model.xLo)) * PW;
  const syPsi = (v: number) => (TOP.y0 + TOP.y1) / 2 - (v / (model.ampMax * 1.12)) * ((TOP.y1 - TOP.y0) / 2);
  const syDens = (v: number) => BOT.y1 - (v / (model.densMax * 1.12)) * (BOT.y1 - BOT.y0);

  const psiPath = model.xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${sx(x).toFixed(1)},${syPsi(model.ps[i]).toFixed(1)}`).join(' ');
  const densPath = model.xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${sx(x).toFixed(1)},${syDens(model.ds[i]).toFixed(1)}`).join(' ');
  const shadePts = model.xs.filter((x) => x <= model.a);
  const shadePath = shadePts.length > 1
    ? `M${sx(shadePts[0]).toFixed(1)},${BOT.y1} ` + shadePts.map((x, i) => `L${sx(x).toFixed(1)},${syDens(model.ds[model.xs.indexOf(x)] ?? 0).toFixed(1)}`).join(' ') + ` L${sx(shadePts[shadePts.length - 1]).toFixed(1)},${BOT.y1} Z`
    : '';

  return (
    <WidgetFrame kicker="Interactive lab · quantum wave functions" title={title} subtitle={subtitle ?? 'ħ = 1, m = 1 units. The red curve is the probability density |ψ|²; the shaded region is the probability of finding the particle there.'} onReset={reset}>
      <div className="seg-row" style={{ marginBottom: 12 }}>
        <Segmented ariaLabel="State type" value={kind} onChange={(k) => { setKind(k); }} options={[{ value: 'gaussian', label: 'Gaussian wave packet' }, { value: 'well', label: 'Infinite square well' }]} />
      </div>
      <div className="widget-grid wide-controls">
        <div className="controls">
          {kind === 'gaussian' ? (
            <>
              <Slider label="Centre μ = ⟨x⟩" value={mu} min={-1.5} max={1.5} step={0.05} format={(v) => v.toFixed(2)} onChange={setMu} />
              <Slider label="Position spread σ = Δx" value={sigma} min={0.25} max={1.6} step={0.05} format={(v) => v.toFixed(2)} onChange={setSigma} accent="blue" />
              <Slider label="Boundary z = (x − μ)/σ" value={zBound} min={-3} max={3} step={0.05} format={(v) => v.toFixed(2)} onChange={setZBound} accent="red" hint={`x boundary = ${model.a.toFixed(3)}`} />
            </>
          ) : (
            <>
              <Slider label="Quantum number n" value={n} min={1} max={6} step={1} format={(v) => String(Math.round(v))} onChange={setN} hint={`${model.nodes} interior node${model.nodes === 1 ? '' : 's'} · ψ,n and |ψ|² for n = ${n}`} />
              <Slider label="Well width L" value={L} min={2} max={8} step={0.1} format={(v) => v.toFixed(1)} onChange={setL} />
              <Slider label="Boundary fraction a/L" value={fracBound} min={0} max={1} step={0.01} format={(v) => v.toFixed(2)} onChange={setFracBound} accent="red" hint={`a = ${model.a.toFixed(3)}`} />
            </>
          )}
          <div className="formula-line">
            <Tex display>{model.formula}</Tex>
          </div>
          <div className="stat-grid">
            <Stat label="Probability in shaded region" value={`${(model.prob * 100).toFixed(2)}%`} tone="accent" />
            <Stat label="⟨x⟩" value={model.meanX.toFixed(3)} />
            <Stat label="Δx" value={model.dx.toFixed(3)} />
            <Stat label="Δp" value={model.dp.toFixed(3)} />
            <Stat label="Δx · Δp" value={model.product.toFixed(3)} tone={model.product >= 0.5 - 1e-9 ? 'green' : 'red'} />
            <Stat label="⟨p⟩" value={model.meanP.toFixed(3)} />
            {model.energy !== null ? <Stat label="Energy E_n = n²π²/(2L²)" value={model.energy.toFixed(4)} tone="accent" /> : <Stat label="Energy" value="not an eigenstate (spread of E)" small />}
            {model.energy !== null ? <Stat label="Nodes inside the well" value={String(model.nodes)} /> : <Stat label="Normalization" value="∫|ψ|² dx = 1" small />}
          </div>
          <div className="note-line">
            {kind === 'gaussian'
              ? 'A narrow packet in position (small σ) is necessarily broad in momentum: Δp = ħ/(2σ). The product Δx Δp = ħ/2 is the minimum allowed by the uncertainty relation — this Gaussian is the unique saturating state.'
              : 'The infinite square well eigenstates have definite energy E_n ∝ n² and fixed shape |ψ_n|². Higher n means more nodes and larger momentum spread Δp = nπ/L, so the position-momentum product grows above ħ/2.'}
          </div>
        </div>
        <div>
          <div className="viz-frame">
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Wave function psi and probability density psi squared with shaded probability region">
              <rect width={W} height={H} fill="var(--viz-surface)" />
              {/* top plot: psi */}
              <line x1={L0} y1={(TOP.y0 + TOP.y1) / 2} x2={W - R0} y2={(TOP.y0 + TOP.y1) / 2} stroke="var(--viz-axis)" strokeDasharray="2 4" />
              <line x1={L0} y1={TOP.y0} x2={L0} y2={TOP.y1} stroke="var(--viz-axis)" />
              <path d={psiPath} fill="none" stroke="var(--viz-blue)" strokeWidth={2} />
              <text x={L0 + 6} y={TOP.y0 + 10} fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-blue)">ψ(x) — amplitude (real here)</text>
              <text x={L0 - 6} y={(TOP.y0 + TOP.y1) / 2 + 3} textAnchor="end" fontSize={9} fontFamily="var(--font-mono)" fill="var(--viz-muted)">0</text>
              {/* bottom plot: density */}
              {shadePath ? <path d={shadePath} fill="var(--viz-red)" opacity={0.25} /> : null}
              <line x1={L0} y1={BOT.y1} x2={W - R0} y2={BOT.y1} stroke="var(--viz-axis)" />
              <line x1={L0} y1={BOT.y0} x2={L0} y2={BOT.y1} stroke="var(--viz-axis)" />
              <path d={densPath} fill="none" stroke="var(--viz-red)" strokeWidth={2} />
              <line x1={sx(model.a)} y1={BOT.y0} x2={sx(model.a)} y2={BOT.y1} stroke="var(--viz-red)" strokeWidth={1.2} strokeDasharray="4 4" />
              <text x={L0 + 6} y={BOT.y0 + 10} fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-red)">|ψ(x)|² — probability density</text>
              <text x={sx(model.a) + 5} y={BOT.y0 + 12} fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-red)">boundary</text>
              {/* x ticks */}
              {[0, 0.25, 0.5, 0.75, 1].map((f) => {
                const xv = model.xLo + f * (model.xHi - model.xLo);
                return (
                  <g key={f}>
                    <line x1={L0 + f * PW} y1={BOT.y1} x2={L0 + f * PW} y2={BOT.y1 + 4} stroke="var(--viz-axis)" />
                    <text x={L0 + f * PW} y={BOT.y1 + 18} textAnchor="middle" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">{xv.toFixed(2)}</text>
                  </g>
                );
              })}
              <text x={L0 + PW / 2} y={H - 4} textAnchor="middle" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">x</text>
            </svg>
            <div className="viz-caption"><span>{model.probabilityLabel}</span><span>{kind === 'gaussian' ? `μ = ${mu.toFixed(2)}, σ = ${sigma.toFixed(2)}` : `n = ${n}, L = ${L.toFixed(1)}`}</span></div>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}

// keep imported helper referenced for future momentum-space view
void normalBetween;
