import { useState } from 'react';
import { Segmented, Slider, Stat, WidgetFrame } from '../ui/Controls';
import { Tex } from '../mathematics/Tex';

const C = 299792458;
const C2 = C * C;

function sci(x: number, digits = 3): string {
  if (x === 0) return '0';
  if (Math.abs(x) >= 1e-3 && Math.abs(x) < 1e5) return Number(x.toPrecision(digits)).toString();
  const e = Math.floor(Math.log10(Math.abs(x)));
  const m = x / 10 ** e;
  return `${m.toFixed(digits - 1)}×10^${e}`;
}

export function EquivalencePrincipleLab({ title = "The equivalence principle: gravity, acceleration, and redshift", subtitle }: { title?: string; subtitle?: string }) {
  const [scene, setScene] = useState<'rocket' | 'planet'>('rocket');
  const [h, setH] = useState(22.5);
  const [g, setG] = useState(9.81);

  const reset = () => { setScene('rocket'); setH(22.5); setG(9.81); };

  const z = (g * h) / C2; // fractional redshift (weak field)
  const shiftGHz = z * 1e9; // Hz per 1 GHz
  const driftPerDayNs = z * 86400 * 1e9; // ns per day
  const weakValid = z < 1e-4;

  return (
    <WidgetFrame kicker="Interactive lab · gravitation" title={title} subtitle={subtitle ?? 'An upward-accelerating room and a room resting on a planet produce the same local redshift. Adjust the height and field strength to see the size of the effect.'} onReset={reset}>
      <div className="widget-grid wide-controls">
        <div className="controls">
          <Segmented
            ariaLabel="Thought experiment"
            value={scene}
            onChange={setScene}
            options={[
              { value: 'rocket', label: 'Rocket · a = g' },
              { value: 'planet', label: 'Planet · gravity g' },
            ]}
          />
          <Slider label="Height between clocks h" value={h} min={1} max={1000} step={0.5} unit="m" format={(v) => `${v.toFixed(1)} m`} onChange={setH} />
          <div className="preset-row">
            <button type="button" className="preset-btn" onClick={() => { setH(22.5); setG(9.81); }}>Pound–Rebka 22.5 m</button>
            <button type="button" className="preset-btn" onClick={() => { setH(828); setG(9.81); }}>Burj Khalifa</button>
            <button type="button" className="preset-btn" onClick={() => { setH(1000); setG(9.81); }}>1 km tower</button>
            <button type="button" className="preset-btn" onClick={() => { setH(1); setG(1.62); }}>Moon 1 m</button>
            <button type="button" className="preset-btn" onClick={() => { setH(1); setG(24.79); }}>Jupiter 1 m</button>
          </div>
          <Slider label="Surface gravity g (or acceleration a)" value={g} min={1.5} max={30} step={0.01} unit="m/s²" format={(v) => `${v.toFixed(2)} m/s²`} onChange={setG} />
          <div className="formula-line">
            <Tex display>{'\\frac{\\Delta f}{f} \\approx \\frac{g h}{c^2} = \\frac{\\Delta \\Phi}{c^2}'}</Tex>
          </div>
          <div className="stat-grid">
            <Stat label="Fractional redshift Δf/f" value={sci(z, 4)} tone="accent" />
            <Stat label="Shift per 1 GHz" value={`${sci(shiftGHz, 3)} Hz`} />
            <Stat label="Clock drift per day" value={`${sci(driftPerDayNs, 3)} ns`} />
            <Stat label="g·h / c²" value={sci(z, 4)} small />
            <Stat label="Higher clock runs" value="faster relative to lower clock" small wide />
          </div>
          {weakValid ? (
            <div className="note-line">
              Because the lower clock sits deeper in the potential, it runs slower. At h = 22.5 m on Earth the shift is about 2.45 × 10⁻¹⁵ — tiny, but the Pound–Rebka experiment measured it in 1960 using the Mössbauer effect.
            </div>
          ) : (
            <div className="warn-line">Here g·h/c² = {sci(z)} is no longer tiny; the first-order weak-field formula is only a rough estimate. A full relativistic treatment needs the Schwarzschild metric.</div>
          )}
          <div className="note-line">
            {scene === 'rocket'
              ? 'In the accelerating rocket, light emitted at the floor is Doppler-redshifted when it reaches the ceiling because the ceiling accelerates away while the light is in flight. By the equivalence principle, the same shift must occur in a gravitational field.'
              : 'In the planet scene, no observer can tell locally whether the room is at rest in gravity or accelerating in deep space. The redshift is the same to first order; the global tidal field is what distinguishes the two.'}
          </div>
        </div>
        <div>
          <div className="viz-frame">
            <svg viewBox="0 0 560 340" role="img" aria-label={scene === 'rocket' ? 'Accelerating rocket thought experiment' : 'Gravitational redshift between two clocks at different heights'}>
              <rect width={560} height={340} fill="var(--viz-surface)" />
              {scene === 'rocket' ? (
                <>
                  {/* stars */}
                  {[[40, 40], [500, 60], [80, 260], [520, 280], [470, 30], [30, 140]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.4} fill="var(--viz-muted)" opacity={0.6} />)}
                  {/* rocket box */}
                  <rect x={170} y={60} width={220} height={230} fill="none" stroke="var(--viz-ink)" strokeWidth={2} />
                  <line x1={170} y1={290} x2={390} y2={290} stroke="var(--viz-ink)" strokeWidth={3} />
                  <line x1={170} y1={60} x2={390} y2={60} stroke="var(--viz-ink)" strokeWidth={3} />
                  {/* upward acceleration arrow */}
                  <line x1={445} y1={220} x2={445} y2={100} stroke="var(--viz-blue)" strokeWidth={2.4} />
                  <polygon points="445,92 438,108 452,108" fill="var(--viz-blue)" />
                  <text x={455} y={160} fontSize={11} fontFamily="var(--font-mono)" fill="var(--viz-blue)">a = g</text>
                  {/* emitter & receiver */}
                  <circle cx={215} cy={272} r={8} fill="var(--viz-red)" />
                  <circle cx={215} cy={78} r={8} fill="var(--viz-green)" />
                  <text x={228} y={277} fontSize={10.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">emitter f</text>
                  <text x={228} y={82} fontSize={10.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">receiver f′ &lt; f</text>
                  {/* bent light path */}
                  <path d="M 215 264 C 215 190, 265 140, 310 86" fill="none" stroke="var(--viz-amber)" strokeWidth={2} strokeDasharray="5 4" />
                  <polygon points="312,83 303,88 311,94" fill="var(--viz-amber)" />
                  <text x={258} y={170} fontSize={10.5} fontFamily="var(--font-mono)" fill="var(--viz-amber)">light path bends down</text>
                  {/* height */}
                  <line x1={300} y1={78} x2={300} y2={272} stroke="var(--viz-axis)" strokeDasharray="3 4" />
                  <text x={307} y={180} fontSize={10.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">h = {h} m</text>
                  <text x={280} y={326} textAnchor="middle" fontSize={10} fontFamily="var(--font-mono)" fill="var(--viz-muted)">deep space · room accelerating upward</text>
                </>
              ) : (
                <>
                  {/* planet arc */}
                  <path d="M 50 340 A 260 260 0 0 1 510 340" fill="var(--viz-green)" opacity={0.12} />
                  <path d="M 50 340 A 260 260 0 0 1 510 340" fill="none" stroke="var(--viz-green)" strokeWidth={1.8} />
                  <text x={280} y={326} textAnchor="middle" fontSize={10} fontFamily="var(--font-mono)" fill="var(--viz-muted)">planet surface · g = {g.toFixed(2)} m/s²</text>
                  {/* tower */}
                  <rect x={262} y={90} width={36} height={210} fill="none" stroke="var(--viz-ink)" strokeWidth={2} />
                  {/* clocks */}
                  <circle cx={280} cy={278} r={12} fill="var(--viz-red)" />
                  <circle cx={280} cy={98} r={12} fill="var(--viz-green)" />
                  <line x1={280} y1={98} x2={280} y2={104} stroke="#fff" strokeWidth={2} />
                  <line x1={280} y1={278} x2={283} y2={284} stroke="#fff" strokeWidth={2} />
                  <text x={300} y={102} fontSize={10.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">upper clock f′ (faster)</text>
                  <text x={300} y={282} fontSize={10.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">lower clock f (slower)</text>
                  <line x1={230} y1={98} x2={230} y2={278} stroke="var(--viz-axis)" strokeDasharray="3 4" />
                  <text x={150} y={190} fontSize={10.5} fontFamily="var(--font-mono)" fill="var(--viz-muted)">h = {h} m</text>
                  {/* outgoing photon wavy line */}
                  <path d="M 280 264 C 300 230, 256 200, 280 168 S 300 122, 280 112" fill="none" stroke="var(--viz-amber)" strokeWidth={2} />
                  <polygon points="280,108 274,119 286,119" fill="var(--viz-amber)" />
                  <text x={322} y={200} fontSize={10.5} fontFamily="var(--font-mono)" fill="var(--viz-amber)">photon climbs, loses energy</text>
                </>
              )}
            </svg>
            <div className="viz-caption"><span>× frequency shift exaggerated in the drawing</span><span>Δf/f = {sci(z, 3)}</span></div>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}
