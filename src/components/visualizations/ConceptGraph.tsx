import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { forceCenter, forceCollide, forceLink, forceManyBody, forceSimulation, type Simulation, type SimulationLinkDatum, type SimulationNodeDatum } from 'd3-force';
import conceptsData from '../../content/concepts.json';
import type { ConceptNode } from '../../engine/content/types';

interface Concept extends ConceptNode {
  link?: string | null;
  linkLabel?: string;
}

interface GNode extends SimulationNodeDatum {
  id: string;
  label: string;
  domain: ConceptNode['domain'];
  description: string;
  prerequisites: string[];
  link?: string | null;
  linkLabel?: string;
  degree: number;
}

interface GLink extends SimulationLinkDatum<GNode> {
  source: string | GNode;
  target: string | GNode;
}

const CONCEPTS = conceptsData as unknown as Concept[];
const W = 1000;
const H = 640;
const MIN_ZOOM = 0.7;
const MAX_ZOOM = 4;
const ZOOM_STEP = 1.25;

interface GraphView {
  zoom: number;
  x: number;
  y: number;
}

function clampView(next: GraphView): GraphView {
  const zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, next.zoom));
  const width = W / zoom;
  const height = H / zoom;
  if (zoom <= 1) return { zoom, x: (W - width) / 2, y: (H - height) / 2 };
  return {
    zoom,
    x: Math.max(0, Math.min(W - width, next.x)),
    y: Math.max(0, Math.min(H - height, next.y)),
  };
}

export const DOMAIN_COLORS: Record<string, string> = {
  mathematics: 'var(--viz-blue)',
  physics: 'var(--viz-red)',
  computation: 'var(--viz-green)',
  philosophy: 'var(--viz-purple)',
};
const DOMAIN_LABELS: Record<string, string> = {
  mathematics: 'Mathematics',
  physics: 'Physics',
  computation: 'Computation',
  philosophy: 'Philosophy',
};

export function ConceptGraph({ initialSelected }: { initialSelected?: string }) {
  const [selectedId, setSelectedId] = useState<string | null>(initialSelected ?? null);
  const [activeDomains, setActiveDomains] = useState<Set<string>>(new Set(Object.keys(DOMAIN_LABELS)));
  const [, setTick] = useState(0);
  const svgRef = useRef<SVGSVGElement>(null);
  const simRef = useRef<Simulation<GNode, GLink> | null>(null);
  const nodesRef = useRef<GNode[]>([]);
  const linksRef = useRef<GLink[]>([]);
  const dragRef = useRef<string | null>(null);
  const panRef = useRef<{ pointerId: number; startX: number; startY: number; viewX: number; viewY: number; moved: boolean } | null>(null);
  const [panning, setPanning] = useState(false);
  const [view, setView] = useState<GraphView>({ zoom: 1, x: 0, y: 0 });
  const viewRef = useRef(view);
  viewRef.current = view;
  const [layoutSeed, setLayoutSeed] = useState(0);

  const byId = useMemo(() => new Map(CONCEPTS.map((c) => [c.id, c])), []);
  const dependents = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const c of CONCEPTS) {
      for (const p of c.prerequisites) {
        if (!map.has(p)) map.set(p, []);
        map.get(p)!.push(c.id);
      }
    }
    return map;
  }, []);

  const visible = useMemo(() => CONCEPTS.filter((c) => activeDomains.has(c.domain)), [activeDomains]);
  const visibleIds = useMemo(() => new Set(visible.map((c) => c.id)), [visible]);

  useEffect(() => {
    const links: GLink[] = [];
    for (const c of visible) {
      for (const p of c.prerequisites) {
        if (visibleIds.has(p)) links.push({ source: p, target: c.id });
      }
    }
    const deg = new Map<string, number>();
    for (const l of links) {
      deg.set(String(l.source), (deg.get(String(l.source)) ?? 0) + 1);
      deg.set(String(l.target), (deg.get(String(l.target)) ?? 0) + 1);
    }
    const domainIndex: Record<string, number> = {};
    const nodes: GNode[] = visible.map((c, i) => {
      const dIdx = domainIndex[c.domain] ?? 0;
      domainIndex[c.domain] = dIdx + 1;
      const angle = (i / Math.max(1, visible.length)) * Math.PI * 2 + layoutSeed * 0.07;
      const radius = 150 + (i % 5) * 38;
      return {
        id: c.id, label: c.label, domain: c.domain, description: c.description,
        prerequisites: c.prerequisites, link: c.link, linkLabel: c.linkLabel,
        degree: deg.get(c.id) ?? 0,
        x: W / 2 + Math.cos(angle) * radius + (Math.random() - 0.5) * 12,
        y: H / 2 + Math.sin(angle) * radius * 0.62 + (Math.random() - 0.5) * 12,
      };
    });
    nodesRef.current = nodes;
    linksRef.current = links;
    simRef.current?.stop();
    const sim = forceSimulation<GNode>(nodes)
      .force('link', forceLink<GNode, GLink>(links).id((d) => d.id).distance((l) => 58 + Math.min(60, 8 * (1 + (Math.abs(Number(String(l.source).length) - String(l.target).length) % 3)))).strength(0.35))
      .force('charge', forceManyBody<GNode>().strength(-230).distanceMax(420))
      .force('center', forceCenter(W / 2, H / 2))
      .force('collide', forceCollide<GNode>().radius(22).strength(0.9))
      .alphaDecay(0.028)
      .on('tick', () => setTick((t) => (t + 1) % 100000));
    simRef.current = sim;
    return () => { sim.stop(); simRef.current = null; };
  }, [visible, visibleIds, layoutSeed]);

  const selected = selectedId ? byId.get(selectedId) : undefined;
  const neighbors = useMemo(() => {
    if (!selected) return new Set<string>();
    const s = new Set<string>([selected.id, ...selected.prerequisites, ...(dependents.get(selected.id) ?? [])]);
    return s;
  }, [selected, dependents]);

  const toggleDomain = (domain: string) => {
    setActiveDomains((prev) => {
      const next = new Set(prev);
      if (next.has(domain)) { if (next.size > 1) next.delete(domain); } else next.add(domain);
      return next;
    });
  };

  const pointerToSvg = (e: React.PointerEvent): [number, number] => {
    const svg = svgRef.current!;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return [0, 0];
    const p = pt.matrixTransform(ctm.inverse());
    return [p.x, p.y];
  };

  const applyZoom = (targetZoom: number, anchor?: [number, number]) => {
    setView((prev) => {
      const zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, targetZoom));
      if (Math.abs(zoom - prev.zoom) < 1e-5) return prev;
      const oldW = W / prev.zoom;
      const oldH = H / prev.zoom;
      const newW = W / zoom;
      const newH = H / zoom;
      const ax = anchor ? anchor[0] : prev.x + oldW / 2;
      const ay = anchor ? anchor[1] : prev.y + oldH / 2;
      const fx = (ax - prev.x) / oldW;
      const fy = (ay - prev.y) / oldH;
      return clampView({ zoom, x: ax - fx * newW, y: ay - fy * newH });
    });
  };

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = svg.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const prev = viewRef.current;
      const oldW = W / prev.zoom;
      const oldH = H / prev.zoom;
      const fx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const fy = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      const anchorX = prev.x + fx * oldW;
      const anchorY = prev.y + fy * oldH;
      const zoomTarget = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, prev.zoom * (e.deltaY < 0 ? 1.12 : 1 / 1.12)));
      if (Math.abs(zoomTarget - prev.zoom) < 1e-5) return;
      const newW = W / zoomTarget;
      const newH = H / zoomTarget;
      setView(clampView({
        zoom: zoomTarget,
        x: anchorX - fx * newW,
        y: anchorY - fy * newH,
      }));
    };
    svg.addEventListener('wheel', onWheel, { passive: false });
    return () => svg.removeEventListener('wheel', onWheel);
  }, []);

  const onNodeDown = (node: GNode) => (e: React.PointerEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setSelectedId(node.id);
    dragRef.current = node.id;
    const [x, y] = pointerToSvg(e);
    node.fx = x; node.fy = y;
    simRef.current?.alphaTarget(0.25).restart();
    svgRef.current?.setPointerCapture(e.pointerId);
  };
  const onBackgroundDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragRef.current) return;
    panRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      viewX: viewRef.current.x,
      viewY: viewRef.current.y,
      moved: false,
    };
    setPanning(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const pan = panRef.current;
    if (pan && pan.pointerId === e.pointerId) {
      const dxPx = e.clientX - pan.startX;
      const dyPx = e.clientY - pan.startY;
      if (Math.hypot(dxPx, dyPx) > 3) pan.moved = true;
      if (!pan.moved) return;
      const svg = svgRef.current;
      const curView = viewRef.current;
      if (!svg || curView.zoom <= 1) return;
      const rect = svg.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dxWorld = dxPx * (W / curView.zoom) / rect.width;
      const dyWorld = dyPx * (H / curView.zoom) / rect.height;
      setView(clampView({ zoom: curView.zoom, x: pan.viewX - dxWorld, y: pan.viewY - dyWorld }));
      return;
    }
    const id = dragRef.current;
    if (!id) return;
    const node = nodesRef.current.find((n) => n.id === id);
    if (!node) return;
    const [x, y] = pointerToSvg(e);
    node.fx = Math.max(20, Math.min(W - 20, x));
    node.fy = Math.max(20, Math.min(H - 20, y));
  };
  const onUp = (e?: React.PointerEvent) => {
    const pan = panRef.current;
    if (pan) {
      if (!pan.moved) setSelectedId(null);
      panRef.current = null;
      setPanning(false);
    }
    const id = dragRef.current;
    if (id) {
      const node = nodesRef.current.find((n) => n.id === id);
      if (node) { node.fx = null; node.fy = null; }
    }
    dragRef.current = null;
    simRef.current?.alphaTarget(0);
    if (e && e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      try { e.currentTarget.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
    }
  };

  const nodes = nodesRef.current;
  const links = linksRef.current;
  const linkEnds = (l: GLink): [GNode, GNode] | null => {
    const s = typeof l.source === 'object' ? l.source : nodes.find((n) => n.id === l.source);
    const t = typeof l.target === 'object' ? l.target : nodes.find((n) => n.id === l.target);
    return s && t ? [s, t] : null;
  };

  return (
    <div className="graph-layout">
      <div>
        <div className="seg-row" style={{ marginBottom: 10, justifyContent: 'space-between' }}>
          <div className="seg-row">
            {Object.keys(DOMAIN_LABELS).map((d) => (
              <button key={d} type="button" className={`preset-btn${activeDomains.has(d) ? ' active' : ''}`} onClick={() => toggleDomain(d)} style={{ height: 28, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <i style={{ width: 7, height: 7, borderRadius: '50%', background: DOMAIN_COLORS[d], display: 'inline-block' }} />
                {DOMAIN_LABELS[d]} <span style={{ color: 'var(--faint)' }}>{CONCEPTS.filter((c) => c.domain === d).length}</span>
              </button>
            ))}
          </div>
          <button type="button" className="preset-btn" onClick={() => { setSelectedId(null); setLayoutSeed((s) => s + 1); }} style={{ height: 28 }}><RotateCcw size={11} style={{ display: 'inline', verticalAlign: -1, marginRight: 4 }} />Re-layout</button>
        </div>
        <div className={`graph-canvas${panning ? ' panning' : ''}`}>
          <svg
            ref={svgRef}
            viewBox={`${view.x} ${view.y} ${W / view.zoom} ${H / view.zoom}`}
            role="img"
            aria-label="Interactive concept dependency graph"
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onPointerDown={onBackgroundDown}
          >
            {links.map((l, i) => {
              const ends = linkEnds(l);
              if (!ends) return null;
              const [s, t] = ends;
              const active = selected ? (selected.id === s.id || selected.id === t.id) && (neighbors.has(s.id) && neighbors.has(t.id)) : false;
              const dim = selected ? !active : false;
              return (
                <line
                  key={i}
                  className={`graph-edge${active ? ' highlight' : ''}`}
                  x1={s.x} y1={s.y} x2={t.x} y2={t.y}
                  opacity={dim ? 0.22 : undefined}
                  style={{ pointerEvents: 'none' }}
                />
              );
            })}
            {nodes.map((n) => {
              const isSelected = selectedId === n.id;
              const isNeighbor = neighbors.has(n.id);
              const dim = selected ? !isNeighbor : false;
              const r = 5 + Math.min(5, n.degree * 0.8) + (isSelected ? 4 : 0);
              const showLabel = !selected || isNeighbor || n.degree >= 4;
              return (
                <g
                  key={n.id}
                  className={`graph-node${dim ? ' dim' : ''}`}
                  transform={`translate(${n.x ?? 0},${n.y ?? 0})`}
                  onPointerDown={onNodeDown(n)}
                  style={{ cursor: 'pointer' }}
                >
                  {isSelected ? <circle r={r + 6} fill="none" stroke={DOMAIN_COLORS[n.domain]} strokeWidth={1.2} opacity={0.5} /> : null}
                  <circle r={r} fill={DOMAIN_COLORS[n.domain]} stroke="var(--viz-surface)" strokeWidth={1.8} opacity={dim ? 0.45 : 0.95} />
                  {showLabel ? <text x={r + 4} y={3.5}>{n.label}</text> : null}
                </g>
              );
            })}
          </svg>
          <div className="graph-zoom" role="group" aria-label="Graph zoom controls">
            <button type="button" onClick={() => applyZoom(view.zoom / ZOOM_STEP)} disabled={view.zoom <= MIN_ZOOM + 1e-5} aria-label="Zoom out" title="Zoom out"><ZoomOut size={14} /></button>
            <span className="graph-zoom-level" aria-live="polite">{Math.round(view.zoom * 100)}%</span>
            <button type="button" onClick={() => applyZoom(view.zoom * ZOOM_STEP)} disabled={view.zoom >= MAX_ZOOM - 1e-5} aria-label="Zoom in" title="Zoom in"><ZoomIn size={14} /></button>
            <button type="button" onClick={() => setView({ zoom: 1, x: 0, y: 0 })} disabled={view.zoom === 1 && view.x === 0 && view.y === 0} aria-label="Reset zoom" title="Reset zoom"><RotateCcw size={13} /></button>
          </div>
          <div className="graph-legend">
            {Object.keys(DOMAIN_LABELS).map((d) => <span key={d}><i style={{ background: DOMAIN_COLORS[d] }} /> {DOMAIN_LABELS[d]}</span>)}
            <span style={{ marginLeft: 4 }}>drag nodes · scroll or use +/− to zoom · drag background to pan</span>
          </div>
        </div>
        <div className="note-line" style={{ marginTop: 8 }}>
          Edges point from prerequisite to dependent concept. Node size grows with the number of direct dependencies; click a node to trace its prerequisites and what depends on it. Zoom in to separate crowded labels, then drag the background to move around.
        </div>
      </div>

      <aside className="graph-panel" aria-live="polite">
        {selected ? (
          <>
            <div className="eyebrow" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <i style={{ width: 8, height: 8, borderRadius: '50%', background: DOMAIN_COLORS[selected.domain], display: 'inline-block' }} />
              {DOMAIN_LABELS[selected.domain]}
            </div>
            <h2>{selected.label}</h2>
            <p>{selected.description}</p>
            <div className="list">
              <div className="eyebrow">Prerequisites</div>
              {selected.prerequisites.length === 0 ? <p style={{ fontSize: 12 }}>None in this graph — a starting concept.</p> : selected.prerequisites.map((p) => (
                <button key={p} type="button" onClick={() => setSelectedId(p)}><ZoomIn size={12} /> {byId.get(p)?.label ?? p}</button>
              ))}
            </div>
            <div className="list">
              <div className="eyebrow">Leads to</div>
              {(dependents.get(selected.id) ?? []).length === 0 ? <p style={{ fontSize: 12 }}>No dependent concepts in the current graph.</p> : (dependents.get(selected.id) ?? []).map((p) => (
                <button key={p} type="button" onClick={() => setSelectedId(p)}><ZoomIn size={12} /> {byId.get(p)?.label ?? p}</button>
              ))}
            </div>
            <div style={{ marginTop: 16 }}>
              {selected.link ? (
                <Link to={selected.link} className="btn primary sm" style={{ width: '100%' }}>Open explanation <ArrowUpRight size={13} /></Link>
              ) : (
                <div className="note-line" style={{ padding: 10, border: '1px dashed var(--line-strong)', borderRadius: 3 }}>This concept is catalogued but its explanation is not written yet. It is included so you can see where it sits in the curriculum.</div>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="eyebrow">Concept dependency graph</div>
            <h2>{CONCEPTS.length} ideas, one connected curriculum</h2>
            <p>
              Select any concept to see what it depends on and which later ideas rely on it. The graph spans the implemented chapters and the wider catalogue, so you can see both what is ready to read and where it leads.
            </p>
            <div className="list">
              <div className="eyebrow">Jump to a starting point</div>
              {['vector-space', 'euler-lagrange', 'least-action', 'spacetime-interval', 'wavefunction', 'qubit', 'bijection'].map((id) => (
                <button key={id} type="button" onClick={() => setSelectedId(id)}><ZoomIn size={12} /> {byId.get(id)?.label}</button>
              ))}
            </div>
            <p style={{ marginTop: 12, fontFamily: 'var(--font-mono)', fontSize: 10 }}>
              {(dependents.get('__none__') ?? []).length === 0 ? `${links.length} dependency edges shown · ${nodes.length} nodes` : ''}
            </p>
          </>
        )}
      </aside>
    </div>
  );
}
