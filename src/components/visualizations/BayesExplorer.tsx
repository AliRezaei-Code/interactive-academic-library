import { useMemo, useState } from 'react';
import { Slider, Stat, WidgetFrame } from '../ui/Controls';
import { Tex } from '../mathematics/Tex';
import { bayes } from '../../engine/mathematics/probability';

export function BayesExplorer({ title = "Bayes' theorem: why a 99% accurate test can be wrong", subtitle }: { title?: string; subtitle?: string }) {
  const [prior, setPrior] = useState(0.01);
  const [sensitivity, setSensitivity] = useState(0.95);
  const [falsePositive, setFalsePositive] = useState(0.05);

  const reset = () => { setPrior(0.01); setSensitivity(0.95); setFalsePositive(0.05); };

  let result: ReturnType<typeof bayes> | null = null;
  let error: string | null = null;
  try {
    result = bayes(prior, sensitivity, falsePositive);
  } catch (e) {
    error = e instanceof Error ? e.message : 'Invalid probabilities';
  }

  const cells = useMemo(() => {
    if (!result) return [] as string[];
    const total = 500; // each dot = 2 people out of 1,000
    const tp = Math.round(result.posterior * result.pEvidence * total);
    const fp = Math.round((1 - result.posterior) * result.pEvidence * total);
    const fn = Math.round((1 - sensitivity) * prior * total);
    const tn = Math.max(0, total - tp - fp - fn);
    return [...Array(tp).fill('tp'), ...Array(fp).fill('fp'), ...Array(fn).fill('fn'), ...Array(tn).fill('tn')];
  }, [result, prior, sensitivity, falsePositive]);

  const perThousand = result ? {
    tp: Math.round(result.posterior * result.pEvidence * 1000),
    fp: Math.round((1 - result.posterior) * result.pEvidence * 1000),
    fn: Math.round((1 - sensitivity) * prior * 1000),
    tn: Math.round((1 - falsePositive) * (1 - prior) * 1000),
  } : null;

  return (
    <WidgetFrame kicker="Interactive lab · Bayesian reasoning" title={title} subtitle={subtitle ?? 'Each square below is 2 people out of 1,000. Adjust prevalence and test accuracy to see the posterior.'} onReset={reset}>
      <div className="widget-grid">
        <div className="controls">
          <div className="eyebrow">Assumptions</div>
          <Slider label="Prevalence P(A)" value={prior} min={0.001} max={0.5} step={0.001} format={(v) => `${(v * 100).toFixed(1)}%`} onChange={setPrior} />
          <Slider label="Sensitivity P(B|A)" value={sensitivity} min={0.5} max={1} step={0.005} format={(v) => `${(v * 100).toFixed(1)}%`} onChange={setSensitivity} accent="blue" />
          <Slider label="False positive P(B|¬A)" value={falsePositive} min={0} max={0.25} step={0.002} format={(v) => `${(v * 100).toFixed(1)}%`} onChange={setFalsePositive} accent="red" />
          <div className="formula-line">
            <Tex display>{'P(A\\mid B) = \\frac{P(B\\mid A)\\,P(A)}{P(B\\mid A)\\,P(A) + P(B\\mid \\neg A)\\,P(\\neg A)}'}</Tex>
          </div>
          {error ? <div className="error-line">{error}</div> : null}
          {result ? (
            <div className="stat-grid">
              <Stat label="Posterior P(A|B)" value={`${(result.posterior * 100).toFixed(1)}%`} tone="accent" />
              <Stat label="Evidence P(B)" value={`${(result.pEvidence * 100).toFixed(2)}%`} />
              <Stat label="True positives / 1,000" value={String(perThousand?.tp)} tone="green" />
              <Stat label="False positives / 1,000" value={String(perThousand?.fp)} tone="red" />
            </div>
          ) : null}
          <div className="note-line">
            When prevalence is low, even a highly sensitive test produces many false positives. The posterior is not the sensitivity: it asks “given a positive result, what is the chance of the condition?”
          </div>
        </div>
        <div>
          <div className="viz-frame" style={{ padding: 12 }}>
            <div className="bayes-icon-grid" role="img" aria-label="Icon array of 500 squares showing true positives, false positives, false negatives and true negatives">
              {cells.map((c, i) => <i key={i} className={c} />)}
            </div>
            <div className="viz-legend" style={{ paddingTop: 10 }}>
              <span><i style={{ background: 'var(--viz-red)' }} /> True positive {perThousand?.tp}</span>
              <span><i style={{ background: 'var(--viz-amber)', opacity: 0.65 }} /> False positive {perThousand?.fp}</span>
              <span><i style={{ background: 'var(--viz-blue)', opacity: 0.45 }} /> False negative {perThousand?.fn}</span>
              <span><i style={{ background: 'var(--surface-2)', border: '1px solid var(--line)' }} /> True negative {perThousand?.tn}</span>
            </div>
            <div className="viz-caption"><span>Counts per 1,000 people (each square ≈ 2 people)</span><span>P(A|B) = {result ? `${(result.posterior * 100).toFixed(1)}%` : '—'}</span></div>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}
