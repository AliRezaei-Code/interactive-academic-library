import { useMemo, useRef, useState } from 'react';
import { Slider, Stat, WidgetFrame } from '../ui/Controls';
import { Tex } from '../mathematics/Tex';

interface FieldDef {
  label: string;
  tex: string;
  F: (x: number, y: number) => [number, number];
  div: (x: number, y: number) => number;
  curl: (x: number, y: number) => number;
  divTex: string;
  curlTex: string;
  note: string;
}

const FIELDS: Record<string, FieldDef> = {
  vortex: {
    label: 'Rotation (vortex)',
    tex: '\\mathbf F(x,y)=(-y,\\;x)',
    F: (x, y) => [-y, x],
    div: () => 0,
    curl: () => 2,
    divTex: '0',
    curlTex: '2',
    note: 'Pure circulation: fluid goes around every point without piling up anywhere. Divergence is zero; curl is 2 everywhere.',
  },
  radial: {
    label: 'Source (radial)',
    tex: '\\mathbf F(x,y)=(x,\\;y)',
    F: (x, y) => [x, y],
    div: () => 2,
    curl: () => 0,
    divTex: '2',
    curlTex: '0',
    note: 'Uniform outflow: flux density 2 at every point, no local rotation. Divergence is 2; curl is 0.',
  },
  shear: {
    label: 'Shear flow',
    tex: '\\mathbf F(x,y)=(y,\\;0)',
    F: (_x, y) => [y, 0],
    div: () => 0,
    curl: () => -1,
    divTex: '0',
    curlTex: '-1',
    note: 'Horizontal layers slide past each other. No net outflow (div = 0), but a paddle wheel would spin clockwise: curl = −1.',
  },
  saddle: {
    label: 'Saddle (in/out)',
    tex: '\\mathbf F(x,y)=(x,\\;-y)',
    F: (x, y) => [x, -y],
    div: () => 0,
    curl: () => 0,
    divTex: '0',
    curlTex: '0',
    note: 'Inward along y, outward along x: zero divergence and zero curl, yet the field stretches and compresses directions differently.',
  },
  dipole: {
    label: 'Curved shear',
    tex: '\\mathbf F(x,y)=(y^2,\\;x)',
    F: (x, y) => [y * y, x],
    div: () => 0,
    curl: (x, y) => 1 - 2 * y,
    divTex: '0',
    curlTex: '1 - 2y',
    note: 'Divergence vanishes everywhere, while curl varies with y: rotation can change from point to point.',
  },
};

const W = 460;
const H = 430;
const SCALE = 62;
const CX = W / 2;
const CY = H / 2;
const toPx = (x: number, y: number): [number, number] => [CX + x * SCALE, CY - y * SCALE];
const fromPx = (px: number, py: number): [number, number] => [(px - CX) / SCALE, (CY - py) / SCALE];
const clampP = (v: number) => Math.max(-3, Math.min(3, v));

export function VectorFieldExplorer({ initialField = 'vortex', title = 'Divergence, curl, and the geometry of a vector field', subtitle }: { initialField?: string; title?: string; subtitle?: string }) {
  const [fieldKey, setFieldKey] = useState<string>(FIELDS[initialField] ? initialField : 'vortex');
  const [px, setPx] = useState(1.1);
  const [py, setPy] = useState(0.7);
  const [boxR, setBoxR] = useState(0.45);
  const [dragging, setDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const field = FIELDS[fieldKey];
  const reset = () => { setFieldKey(initialField in FIELDS ? initialField : 'vortex'); setPx(1.1); setPy(0.7); setBoxR(0.45); };

  const analysis = useMemo(() => {
    const h = 1e-5;
    const fp = field.F(px, py);
    const fx = (x: number, y: number) => field.F(x, y)[0];
    const fy = (x: number, y: number) => field.F(x, y)[1];
    const divNum = (fx(px + h, py) - fx(px - h, py)) / (2 * h) + (fy(px, py + h) - fy(px, py - h)) / (2 * h);
    const curlNum = (fy(px + h, py) - fy(px - h, py)) / (2 * h) - (fx(px, py + h) - fx(px, py - h)) / (2 * h);

    // Flux and circulation around the small square boundary, midpoint rule.
    const N = 60;
    let flux = 0; let circ = 0;
    const r = boxR;
    for (let i = 0; i < N; i += 1) {
      const s = -r + ((i + 0.5) / N) * 2 * r;
      const ds = (2 * r) / N;
      // right side: normal +x, tangent +y
      let [u, v] = field.F(px + r, py + s); flux += u * ds; circ += v * ds;
      // top side: normal +y, tangent -x
      [u, v] = field.F(px + s, py + r); flux += v * ds; circ += -u * ds;
      // left side: normal -x, tangent -y
      [u, v] = field.F(px - r, py + s); flux += -u * ds; circ += -v * ds;
      // bottom side: normal -y, tangent +x
      [u, v] = field.F(px + s, py - r); flux += -v * ds; circ += u * ds;
    }
    const area = 4 * r * r;
    return {
      fp, divNum, curlNum, fluxDensity: flux / area, circDensity: circ / area,
      divExact: field.div(px, py), curlExact: field.curl(px, py), area,
    };
  }, [field, px, py, boxR]);

  const pointerPos = (e: React.PointerEvent): [number, number] => {
    const rect = svgRef.current!.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * W;
    const sy = ((e.clientY - rect.top) / rect.height) * H;
    const [x, y] = fromPx(sx, sy);
    return [Math.round(clampP(x) * 20) / 20, Math.round(clampP(y) * 20) / 20];
  };
  const onPointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    setDragging(true);
    svgRef.current?.setPointerCapture(e.pointerId);
    const [x, y] = pointerPos(e); setPx(x); setPy(y);
  };
  const onPointerMove = (e: React.PointerEvent) => { if (dragging) { const [x, y] = pointerPos(e); setPx(x); setPy(y); } };
  const onPointerUp = () => setDragging(false);

  const arrows = useMemo(() => {
    const out: { x: number; y: number; dx: number; dy: number; mag: number; col: string }[] = [];
    const step = 0.55;
    for (let gx = -2.75; gx <= 2.76; gx += step) {
      for (let gy = -2.75; gy <= 2.76; gy += step) {
        const [fx, fy] = field.F(gx, gy);
        const mag = Math.hypot(fx, fy);
        if (mag < 1e-6) continue;
        const maxLen = 0.27;
        const len = Math.min(maxLen, 0.15 + 0.06 * Math.log1p(mag));
        const ux = (fx / mag) * len; const uy = (fy / mag) * len;
        // arrow from (gx - ux/2, gy - uy/2) to (gx + ux/2, gy + uy/2)
        const t = Math.min(1, mag / 4);
        const col = t > 0.65 ? 'var(--viz-red)' : t > 0.3 ? 'var(--viz-blue)' : 'var(--viz-cyan)';
        out.push({ x: gx, y: gy, dx: ux, dy: uy, mag, col });
      }
    }
    return out;
  }, [field]);

  const [fpx, fpy] = toPx(px, py);
  const [fEndX, fEndY] = (() => {
    const [fx, fy] = analysis.fp;
    const mag = Math.hypot(fx, fy);
    if (mag < 1e-9) return [fpx, fpy];
    const len = Math.min(1.05, 0.3 + 0.5 * Math.log1p(mag));
    return toPx(px + (fx / mag) * len, py + (fy / mag) * len);
  })();
  const boxPx = boxR * SCALE;

  return (
    <WidgetFrame kicker="Interactive lab · vector calculus" title={title} subtitle={subtitle ?? 'Click or drag anywhere in the field to move the probe. The readouts compute divergence and curl both analytically and numerically from a small loop around the probe.'} onReset={reset}>
      <div className="widget-grid wide-controls">
        <div className="controls">
          <div className="controls-section">
            <div className="eyebrow">Vector field</div>
            <div className="preset-row">
              {Object.entries(FIELDS).map(([k, f]) => (
                <button key={k} type="button" className={`preset-btn${fieldKey === k ? ' active' : ''}`} onClick={() => setFieldKey(k)}>{f.label}</button>
              ))}
            </div>
            <div className="formula-line"><Tex display>{field.tex}</Tex></div>
          </div>
          <div className="controls-section">
            <Slider label="Probe x" value={px} min={-3} max={3} step={0.05} format={(v) => v.toFixed(2)} onChange={setPx} accent="red" />
            <Slider label="Probe y" value={py} min={-3} max={3} step={0.05} format={(v) => v.toFixed(2)} onChange={setPy} accent="red" />
            <Slider label="Test-box half-width r" value={boxR} min={0.15} max={0.9} step={0.05} format={(v) => v.toFixed(2)} onChange={setBoxR} />
          </div>
          <div className="stat-grid">
            <Stat label="F at probe" value={`(${analysis.fp[0].toFixed(2)}, ${analysis.fp[1].toFixed(2)})`} small />
            <Stat label={`div F exact / numerical`} value={`${analysis.divExact.toFixed(2)} / ${analysis.divNum.toFixed(3)}`} small tone={Math.abs(analysis.divExact) < 1e-9 ? undefined : 'accent'} />
            <Stat label={`curl F exact / numerical`} value={`${analysis.curlExact.toFixed(2)} / ${analysis.curlNum.toFixed(3)}`} small tone={Math.abs(analysis.curlExact) < 1e-9 ? undefined : 'accent'} />
            <Stat label="Flux ÷ area of test box" value={analysis.fluxDensity.toFixed(3)} small />
            <Stat label="Circulation ÷ area" value={analysis.circDensity.toFixed(3)} small />
            <Stat label="Exact div / curl formulas" value={<span>div = <Tex>{field.divTex}</Tex> · curl = <Tex>{field.curlTex}</Tex></span>} small wide />
          </div>
          <div className="note-line">{field.note}</div>
          <div className="note-line">Shrinking the test box makes flux/area approach <Tex>{'\\nabla\\cdot\\mathbf F'}</Tex> and circulation/area approach the z-component of <Tex>{'\\nabla\\times\\mathbf F'}</Tex>. That is the coordinate-free definition of divergence and curl.</div>
        </div>
        <div>
          <div className="viz-frame">
            <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Interactive vector field with probe and test box" style={{ cursor: dragging ? 'grabbing' : 'crosshair', touchAction: 'none' }} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
              <rect width={W} height={H} fill="var(--viz-surface)" />
              {[-3, -2, -1, 1, 2, 3].map((g) => (
                <g key={g}>
                  <line x1={CX + g * SCALE} y1={0} x2={CX + g * SCALE} y2={H} stroke="var(--viz-grid)" />
                  <line x1={0} y1={CY - g * SCALE} x2={W} y2={CY - g * SCALE} stroke="var(--viz-grid)" />
                  <text x={CX + g * SCALE - 4} y={CY + 13} fontSize={9} fontFamily="var(--font-mono)" fill="var(--viz-muted)">{g}</text>
                  <text x={CX - 14} y={CY - g * SCALE + 3} fontSize={9} fontFamily="var(--font-mono)" fill="var(--viz-muted)">{g}</text>
                </g>
              ))}
              <line x1={0} y1={CY} x2={W} y2={CY} stroke="var(--viz-axis)" />
              <line x1={CX} y1={0} x2={CX} y2={H} stroke="var(--viz-axis)" />
              {arrows.map((a, i) => {
                const [x1, y1] = toPx(a.x - a.dx / 2, a.y - a.dy / 2);
                const [x2, y2] = toPx(a.x + a.dx / 2, a.y + a.dy / 2);
                const ang = Math.atan2(y2 - y1, x2 - x1);
                const hs = 5.2;
                const hx1 = x2 - hs * Math.cos(ang - 0.42); const hy1 = y2 - hs * Math.sin(ang - 0.42);
                const hx2 = x2 - hs * Math.cos(ang + 0.42); const hy2 = y2 - hs * Math.sin(ang + 0.42);
                return (
                  <g key={i} opacity={0.88}>
                    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={a.col} strokeWidth={1.4} />
                    <polygon points={`${x2},${y2} ${hx1},${hy1} ${hx2},${hy2}`} fill={a.col} />
                  </g>
                );
              })}
              {/* Test box */}
              <rect x={fpx - boxPx} y={fpy - boxPx} width={2 * boxPx} height={2 * boxPx} fill="var(--viz-red)" fillOpacity={0.06} stroke="var(--viz-red)" strokeWidth={1.2} strokeDasharray="4 3" />
              {/* Probe vector */}
              <line x1={fpx} y1={fpy} x2={fEndX} y2={fEndY} stroke="var(--viz-red)" strokeWidth={2.6} />
              <circle cx={fpx} cy={fpy} r={5.5} fill="var(--viz-red)" stroke="var(--viz-surface)" strokeWidth={1.5} />
              <text x={fpx + 9} y={fpy - 9} fontSize={11} fontFamily="var(--font-mono)" fontWeight={600} fill="var(--viz-red)">P</text>
              <text x={W - 14} y={22} textAnchor="end" fontSize={10} fontFamily="var(--font-mono)" fill="var(--viz-muted)">drag to move probe</text>
            </svg>
            <div className="viz-caption"><span>arrows: direction of F · colour: relative magnitude</span><span>red box: flux/circulation test loop · radius r = {boxR.toFixed(2)}</span></div>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}
