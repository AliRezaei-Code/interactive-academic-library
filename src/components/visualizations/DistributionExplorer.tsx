import { useMemo, useState } from 'react';
import { Segmented, Slider, Stat, WidgetFrame } from '../ui/Controls';
import { Tex } from '../mathematics/Tex';
import {
  binomialCdf, binomialPmf, exponentialCdf, exponentialPdf, normalCdf, normalPdf, poissonCdf, poissonPmf,
} from '../../engine/mathematics/probability';

type Dist = 'normal' | 'binomial' | 'poisson' | 'exponential';

interface DistModel {
  error: string | null;
  continuous: boolean;
  xs: number[];
  ys: number[];
  pmf: number[];
  ymax: number;
  xb: number;
  kb: number;
  lo: number;
  hi: number;
  shade: [number, number][];
  prob: number;
  mean: number;
  variance: number;
  xLabel: string;
  bLabel: string;
  formula: string;
}

interface Props {
  initial?: Dist;
  title?: string;
  subtitle?: string;
}

const W = 560;
const H = 300;
const PAD = { l: 46, r: 16, t: 18, b: 36 };
const PW = W - PAD.l - PAD.r;
const PH = H - PAD.t - PAD.b;

export function DistributionExplorer({ initial = 'normal', title = 'Probability distributions', subtitle }: Props) {
  const [dist, setDist] = useState<Dist>(initial);
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1);
  const [xBound, setXBound] = useState(1);
  const [n, setN] = useState(12);
  const [p, setP] = useState(0.35);
  const [kBound, setKBound] = useState(5);
  const [lambda, setLambda] = useState(4);
  const [eBound, setEBound] = useState(1);
  const [seed, setSeed] = useState(false);

  const reset = () => {
    setMu(0); setSigma(1); setXBound(1);
    setN(12); setP(0.35); setKBound(5);
    setLambda(4); setEBound(1);
  };

  const model = useMemo<DistModel>(() => {
    try {
      if (dist === 'normal') {
        const lo = mu - 4.2 * sigma; const hi = mu + 4.2 * sigma;
        const xb = Math.max(lo, Math.min(hi, xBound));
        const N = 180;
        const xs = Array.from({ length: N + 1 }, (_, i) => lo + ((hi - lo) * i) / N);
        const ys = xs.map((x) => normalPdf(x, mu, sigma));
        const ymax = Math.max(...ys, 1e-9) * 1.1;
        const shadePts = xs.filter((x) => x <= xb);
        const shade = shadePts.map((x) => [x, normalPdf(x, mu, sigma)] as [number, number]);
        const prob = normalCdf(xb, mu, sigma);
        return {
          error: null, continuous: true, xs, ys, pmf: [], ymax, xb, kb: 0, lo, hi, shade, prob,
          mean: mu, variance: sigma * sigma,
          xLabel: 'x', bLabel: `P(X ≤ ${xb.toFixed(2)}) = ${(prob * 100).toFixed(2)}%`,
          formula: 'P(X\\le x) = \\int_{-\\infty}^{x} \\frac{1}{\\sigma\\sqrt{2\\pi}}\\,e^{-\\frac{(t-\\mu)^2}{2\\sigma^2}}\\,dt',
        };
      }
      if (dist === 'binomial') {
        const nn = Math.round(n);
        const kb = Math.max(0, Math.min(nn, Math.round(kBound)));
        const pmf = Array.from({ length: nn + 1 }, (_, k) => binomialPmf(k, nn, p));
        const ymax = Math.max(...pmf, 1e-9) * 1.15;
        const prob = binomialCdf(kb, nn, p);
        return {
          error: null, continuous: false, xs: [], ys: [], pmf, ymax, xb: 0, kb, lo: 0, hi: nn, shade: [], prob,
          mean: nn * p, variance: nn * p * (1 - p),
          xLabel: 'k', bLabel: `P(X ≤ ${kb}) = ${(prob * 100).toFixed(2)}%`,
          formula: 'P(X\\le k) = \\sum_{j=0}^{k} \\binom{n}{j} p^{j}(1-p)^{n-j}',
        };
      }
      if (dist === 'poisson') {
        const kmax = Math.max(12, Math.ceil(lambda + 4 * Math.sqrt(lambda + 1)));
        const kb = Math.max(0, Math.min(kmax, Math.round(kBound)));
        const pmf = Array.from({ length: kmax + 1 }, (_, k) => poissonPmf(k, lambda));
        const ymax = Math.max(...pmf, 1e-9) * 1.15;
        const prob = poissonCdf(kb, lambda);
        return {
          error: null, continuous: false, xs: [], ys: [], pmf, ymax, xb: 0, kb, lo: 0, hi: kmax, shade: [], prob,
          mean: lambda, variance: lambda,
          xLabel: 'k', bLabel: `P(X ≤ ${kb}) = ${(prob * 100).toFixed(2)}%`,
          formula: 'P(X\\le k) = \\sum_{j=0}^{k} e^{-\\lambda}\\frac{\\lambda^{j}}{j!}',
        };
      }
      const hi = Math.max(4, 4.5 / lambda);
      const xb = Math.max(0, Math.min(hi, eBound));
      const N = 180;
      const xs = Array.from({ length: N + 1 }, (_, i) => (hi * i) / N);
      const ys = xs.map((x) => exponentialPdf(x, lambda));
      const ymax = Math.max(...ys, 1e-9) * 1.1;
      const shade = xs.filter((x) => x <= xb).map((x) => [x, exponentialPdf(x, lambda)] as [number, number]);
      const prob = exponentialCdf(xb, lambda);
      return {
        error: null, continuous: true, xs, ys, pmf: [], ymax, xb, kb: 0, lo: 0, hi, shade, prob,
        mean: 1 / lambda, variance: 1 / (lambda * lambda),
        xLabel: 'x', bLabel: `P(X ≤ ${xb.toFixed(2)}) = ${(prob * 100).toFixed(2)}%`,
        formula: 'P(X\\le x) = \\int_0^x \\lambda e^{-\\lambda t}\\,dt = 1 - e^{-\\lambda x}',
      };
    } catch (e) {
      return { error: e instanceof Error ? e.message : 'Invalid parameters', continuous: true, xs: [], ys: [], pmf: [], ymax: 1, xb: 0, kb: 0, lo: 0, hi: 1, shade: [], prob: NaN, mean: NaN, variance: NaN, xLabel: '', bLabel: '', formula: '' };
    }
  }, [dist, mu, sigma, xBound, n, p, kBound, lambda, eBound]);

  const sx = (x: number) => PAD.l + ((x - model.lo) / Math.max(1e-9, model.hi - model.lo)) * PW;
  const sy = (y: number) => PAD.t + PH - (y / Math.max(1e-9, model.ymax)) * PH;

  const pathFrom = (pts: [number, number][]) => pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${sx(x).toFixed(2)},${sy(y).toFixed(2)}`).join(' ');

  return (
    <WidgetFrame kicker="Interactive lab · probability" title={title} subtitle={subtitle ?? 'Change the parameters and boundary. The shaded region is probability — an area for continuous variables, a sum of bar heights for discrete ones.'} onReset={reset}>
      <div className="dist-wrap">
        <div className="seg-row" style={{ marginBottom: 12 }}>
          <Segmented
            ariaLabel="Distribution"
            value={dist}
            onChange={(v) => { setDist(v); setSeed((s) => !s); }}
            options={[
              { value: 'normal', label: 'Normal' },
              { value: 'binomial', label: 'Binomial' },
              { value: 'poisson', label: 'Poisson' },
              { value: 'exponential', label: 'Exponential' },
            ]}
          />
          <span className="note-line">{model.error ?? model.bLabel}</span>
        </div>
        <div className="widget-grid">
          <div className="controls">
            {dist === 'normal' ? (
              <>
                <Slider label="Mean μ" value={mu} min={-4} max={4} step={0.1} onChange={setMu} />
                <Slider label="Standard deviation σ" value={sigma} min={0.2} max={2.5} step={0.05} onChange={setSigma} />
                <Slider label="Boundary x" value={Math.max(model.lo, Math.min(model.hi, xBound))} min={model.lo} max={model.hi} step={0.05} format={(v) => v.toFixed(2)} onChange={setXBound} accent="red" />
              </>
            ) : null}
            {dist === 'binomial' ? (
              <>
                <Slider label="Trials n" value={n} min={1} max={50} step={1} format={(v) => String(Math.round(v))} onChange={(v) => { setN(v); setKBound((k) => Math.min(k, Math.round(v))); }} />
                <Slider label="Success probability p" value={p} min={0.01} max={0.99} step={0.01} format={(v) => v.toFixed(2)} onChange={setP} />
                <Slider label="Boundary k" value={Math.max(0, Math.min(Math.round(n), Math.round(kBound)))} min={0} max={Math.round(n)} step={1} format={(v) => String(Math.round(v))} onChange={setKBound} accent="red" />
              </>
            ) : null}
            {dist === 'poisson' ? (
              <>
                <Slider label="Rate λ" value={lambda} min={0.2} max={20} step={0.1} format={(v) => v.toFixed(1)} onChange={setLambda} />
                <Slider label="Boundary k" value={model.kb} min={0} max={model.hi} step={1} format={(v) => String(Math.round(v))} onChange={setKBound} accent="red" />
              </>
            ) : null}
            {dist === 'exponential' ? (
              <>
                <Slider label="Rate λ" value={lambda} min={0.2} max={4} step={0.05} format={(v) => v.toFixed(2)} onChange={setLambda} />
                <Slider label="Boundary x" value={Math.max(0, Math.min(model.hi, eBound))} min={0} max={model.hi} step={0.05} format={(v) => v.toFixed(2)} onChange={setEBound} accent="red" />
              </>
            ) : null}
            <div className="formula-line">
              {model.error ? <div className="error-line">{model.error}</div> : <Tex display>{model.formula}</Tex>}
            </div>
            <div className="stat-grid">
              <Stat label="Mean E[X]" value={model.error ? '—' : model.mean.toFixed(3)} />
              <Stat label="Variance" value={model.error ? '—' : model.variance.toFixed(3)} />
              <Stat label="Standard deviation" value={model.error ? '—' : Math.sqrt(model.variance).toFixed(3)} />
              <Stat label={model.continuous ? 'Cumulative probability' : 'Cumulative probability'} value={model.error ? '—' : `${(model.prob * 100).toFixed(2)}%`} tone="accent" />
            </div>
          </div>
          <div>
            <div className="viz-frame">
              {model.error ? (
                <div className="error-line" style={{ margin: 14 }}>{model.error}</div>
              ) : (
                <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${dist} distribution with shaded cumulative region`}>
                  <rect width={W} height={H} fill="var(--viz-surface)" />
                  {/* horizontal grid */}
                  {[0, 0.25, 0.5, 0.75, 1].map((f) => (
                    <g key={f}>
                      <line x1={PAD.l} y1={PAD.t + PH - f * PH} x2={W - PAD.r} y2={PAD.t + PH - f * PH} stroke="var(--viz-grid)" />
                      <text x={PAD.l - 7} y={PAD.t + PH - f * PH + 3} textAnchor="end" fontSize={9} fontFamily="var(--font-mono)" fill="var(--viz-muted)">{(model.ymax * f).toFixed(2)}</text>
                    </g>
                  ))}
                  <line x1={PAD.l} y1={PAD.t + PH} x2={W - PAD.r} y2={PAD.t + PH} stroke="var(--viz-axis)" />
                  <line x1={PAD.l} y1={PAD.t} x2={PAD.l} y2={PAD.t + PH} stroke="var(--viz-axis)" />
                  {model.continuous ? (
                    <>
                      {model.shade.length > 1 ? (
                        <path d={`${pathFrom(model.shade)} L${sx(model.shade[model.shade.length - 1][0]).toFixed(2)},${sy(0).toFixed(2)} L${sx(model.shade[0][0]).toFixed(2)},${sy(0).toFixed(2)} Z`} fill="var(--viz-red)" opacity={0.24} />
                      ) : null}
                      <path d={pathFrom(model.xs.map((x, i) => [x, model.ys[i]]))} fill="none" stroke="var(--viz-blue)" strokeWidth={2.2} />
                      <line x1={sx(model.xb)} y1={PAD.t} x2={sx(model.xb)} y2={PAD.t + PH} stroke="var(--viz-red)" strokeWidth={1.3} strokeDasharray="4 4" />
                      <text x={sx(model.xb) + 5} y={PAD.t + 11} fontSize={10} fontFamily="var(--font-mono)" fill="var(--viz-red)">{model.xLabel} = {model.xb.toFixed(2)}</text>
                    </>
                  ) : (
                    <>
                      {model.pmf.map((v, k) => {
                        const bw = PW / (model.pmf.length);
                        const x = PAD.l + k * bw;
                        const h = (v / Math.max(1e-9, model.ymax)) * PH;
                        return <rect key={k} x={x + Math.max(1, bw * 0.12)} y={PAD.t + PH - h} width={Math.max(2, bw * 0.76)} height={h} fill={k <= model.kb ? 'var(--viz-red)' : 'var(--viz-blue)'} opacity={k <= model.kb ? 0.72 : 0.55} />;
                      })}
                      <line x1={sx(model.kb + 0.5)} y1={PAD.t} x2={sx(model.kb + 0.5)} y2={PAD.t + PH} stroke="var(--viz-red)" strokeDasharray="4 4" />
                    </>
                  )}
                  {/* x ticks */}
                  {[0, 0.25, 0.5, 0.75, 1].map((f) => {
                    const xv = model.lo + f * (model.hi - model.lo);
                    return (
                      <g key={f}>
                        <line x1={PAD.l + f * PW} y1={PAD.t + PH} x2={PAD.l + f * PW} y2={PAD.t + PH + 4} stroke="var(--viz-axis)" />
                        <text x={PAD.l + f * PW} y={PAD.t + PH + 17} textAnchor="middle" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">{model.continuous ? xv.toFixed(1) : Math.round(xv)}</text>
                      </g>
                    );
                  })}
                  <text x={PAD.l + PW / 2} y={H - 4} textAnchor="middle" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">{model.xLabel}</text>
                  <text x={12} y={PAD.t + PH / 2} transform={`rotate(-90 12 ${PAD.t + PH / 2})`} textAnchor="middle" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">{model.continuous ? 'density f(x)' : 'probability mass'}</text>
                </svg>
              )}
              <div className="viz-caption"><span>Shaded {model.continuous ? 'area' : 'bars'} = {model.bLabel || '—'}</span><span>{dist}</span></div>
            </div>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}
