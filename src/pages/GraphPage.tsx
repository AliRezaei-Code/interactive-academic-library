import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ConceptGraph } from '../components/visualizations/ConceptGraph';

export function GraphPage() {
  const [params] = useSearchParams();
  const concept = params.get('concept') ?? undefined;
  return (
    <div className="page" style={{ maxWidth: 1480 }}>
      <div className="page-kicker">
        <span className="chip accent">Curriculum map</span>
        <span className="eyebrow">Prerequisites · connections · what depends on what</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <h1 className="page-title">Concept dependency graph</h1>
          <p className="page-sub">Trace how an idea is built from its prerequisites, and where it is used later. Green links open written chapters; hollow catalogue items show the path ahead.</p>
        </div>
        <Link to="/" className="btn ghost"><ArrowLeft size={14} /> Library</Link>
      </div>
      <ConceptGraph key={concept ?? 'all'} initialSelected={concept} />
      <div className="footer-note">
        <span>57 concepts across mathematics, physics, computation and philosophy of mathematics. Edges encode prerequisite → dependent relations.</span>
        <span className="mono">Drag nodes · scroll or +/− to zoom · drag background to pan · click to inspect</span>
      </div>
    </div>
  );
}
