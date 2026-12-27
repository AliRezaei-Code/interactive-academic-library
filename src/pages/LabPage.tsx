import { Link, useSearchParams } from 'react-router-dom';
import { FlaskConical } from 'lucide-react';
import { VectorExplorer } from '../components/visualizations/VectorExplorer';
import { MatrixTransformer } from '../components/visualizations/MatrixTransformer';
import { CalculatorWorkbench } from '../components/visualizations/CalculatorWorkbench';
import { DistributionExplorer } from '../components/visualizations/DistributionExplorer';
import { BayesExplorer } from '../components/visualizations/BayesExplorer';
import { GradientDescentLab } from '../components/visualizations/GradientDescentLab';

const LABS = [
  { id: 'vector', label: 'Linear combinations', title: 'Vectors, span & linear dependence', component: VectorExplorer, used: [], blurb: 'Drag the basis vectors and change the coefficients. Rank, determinant and span update live.' },
  { id: 'matrix', label: 'Matrix transformer', title: 'What a matrix does to space', component: MatrixTransformer, used: [], blurb: 'Edit any 2×2 matrix and see the grid transform, area scale, eigenvalues and rank collapse in real time.' },
  { id: 'calculator', label: 'Workbench', title: 'Linear algebra workbench', component: CalculatorWorkbench, used: [{ bookId: 'griffiths-electrodynamics', chapterId: 'vector-analysis', label: 'Vector Analysis · Griffiths' }], blurb: 'Dot products, matrix products, determinants, RREF, rank, null space, eigenvalues and singular values — with the calculation steps displayed.' },
  { id: 'distribution', label: 'Distributions', title: 'Probability distributions', component: DistributionExplorer, used: [], blurb: 'Normal, binomial, Poisson and exponential distributions with live parameters, shaded cumulative probability and exact moments.' },
  { id: 'bayes', label: 'Bayes', title: "Bayes' theorem and base rates", component: BayesExplorer, used: [], blurb: 'A 99%-accurate test on a rare condition can still be wrong most of the time. Watch the posterior and the icon array change.' },
  { id: 'gradient', label: 'Optimization', title: 'Gradient descent on real landscapes', component: GradientDescentLab, used: [], blurb: 'Choose a bowl, saddle, Rosenbrock valley or rippled landscape; click to set the start and watch real gradient steps.' },
] as const;

type LabId = (typeof LABS)[number]['id'];

export function LabPage() {
  const [params, setParams] = useSearchParams();
  const requested = params.get('w') as LabId | null;
  const lab = LABS.find((l) => l.id === requested) ?? LABS[0];
  const Component = lab.component as React.ComponentType<Record<string, unknown>>;

  return (
    <div className="page" style={{ maxWidth: 1120 }}>
      <div className="page-kicker">
        <span className="chip accent"><FlaskConical size={11} /> Reusable widget registry</span>
        <span className="eyebrow">Every control is wired to a tested computation</span>
      </div>
      <h1 className="page-title">Widget lab</h1>
      <p className="page-sub">
        These are the reusable interactive families that power the chapters. Every slider, matrix input and distribution parameter calls the same numerical engine that is unit-tested in <span className="mono">tests/engine/</span>. Invalid inputs produce explanations, never silent nonsense.
      </p>
      <div className="lab-nav" role="tablist" aria-label="Widget lab">
        {LABS.map((l) => (
          <button key={l.id} type="button" role="tab" aria-selected={lab.id === l.id} className={`shelf-tab${lab.id === l.id ? ' active' : ''}`} onClick={() => setParams({ w: l.id })}>
            {l.label}
          </button>
        ))}
      </div>
      <div style={{ marginBottom: 14 }}>
        <div className="eyebrow" style={{ marginBottom: 4 }}>{lab.title}</div>
        <p className="note-line" style={{ maxWidth: 760 }}>{lab.blurb}</p>
        {lab.used.length > 0 ? (
          <div className="seg-row" style={{ marginTop: 8 }}>
            <span className="eyebrow">Used in</span>
            {lab.used.map((u) => (
              <Link key={u.chapterId} to={`/read/${u.bookId}/${u.chapterId}`} className="chip accent">{u.label}</Link>
            ))}
          </div>
        ) : null}
      </div>
      <div className="widget-embed" data-widget={lab.id}>
        <Component />
      </div>
      <div className="section-heading">
        <div><div className="eyebrow">Also in the registry</div><h2>Domain-specific simulations embedded in chapters</h2></div>
      </div>
      <div className="feature-row">
        <div className="feature"><div className="idx">MECHANICS</div><h3>ActionExplorer · VariationalExplorer</h3><p>Least-action path deformations and the brachistochrone, integrated numerically. Embedded in Landau Mechanics and Hamill.</p></div>
        <div className="feature"><div className="idx">RELATIVITY</div><h3>LorentzExplorer · EquivalencePrincipleLab</h3><p>Minkowski diagrams with boosted grids, invariant intervals, and gravitational redshift in an accelerating room.</p></div>
        <div className="feature"><div className="idx">FIELDS &amp; QUANTA</div><h3>VectorFieldExplorer · DoubleSlitExplorer · WavefunctionExplorer</h3><p>Flux/circulation probes, which-path interference, and Gaussian/well wave functions with uncertainty readouts.</p></div>
        <div className="feature"><div className="idx">COMPUTATION</div><h3>LandauerExplorer · ReversibleGateLab · BlochSphere3D · QuantumCircuitLab</h3><p>Landauer erasure, reversible truth tables, a Three.js Bloch sphere, and an exact statevector circuit composer.</p></div>
        <div className="feature"><div className="idx">PHILOSOPHY</div><h3>CorrespondenceExplorer</h3><p>One-to-one pairings between a collection and its proper part, making Avicenna's Mapping Argument concrete.</p></div>
        <div className="feature"><div className="idx">ENERGY</div><h3>EnergyLab</h3><p>An RK4 pendulum whose kinetic, potential, total and dissipated energy are tracked live.</p></div>
      </div>
      <div className="footer-note">
        <span>Widgets are plain React + SVG/Canvas/Three.js; no charting or paid API is required. Unit tests: <span className="mono">npm test</span>.</span>
        <span className="mono">{LABS.length} core labs · 20+ embedded simulations</span>
      </div>
    </div>
  );
}
