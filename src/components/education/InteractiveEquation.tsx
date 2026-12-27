import { useId, useMemo, useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import { Tex } from '../mathematics/Tex';
import { Slider, Stat } from '../ui/Controls';

export interface IEqControl {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  unit?: string;
  format?: (v: number) => string;
  hint?: string;
}

export interface IEqSymbol {
  symbol: string;
  label?: string;
  meaning: string;
}

export type IEqReadout = (values: Record<string, number>) => (string | { label: string; value: string; hint?: string; tone?: 'accent' | 'green' | 'red' })[];

interface Props {
  title?: string;
  formula: string;
  display?: boolean;
  symbols?: IEqSymbol[] | Record<string, IEqSymbol>;
  controls?: IEqControl[];
  readout: IEqReadout;
  note?: string;
  /** Optional second equation or explanation shown after symbol definitions. */
  context?: string;
}

function normalizeSymbols(symbols: Props['symbols']): IEqSymbol[] {
  if (!symbols) return [];
  if (Array.isArray(symbols)) return symbols;
  return Object.entries(symbols).map(([key, val]) => ({
    symbol: val.symbol ?? key,
    label: val.label ?? key,
    meaning: val.meaning,
  }));
}

export function InteractiveEquation({ title = 'Interactive equation', formula, display = true, symbols, controls = [], readout, note, context }: Props) {
  const initial = useMemo(() => Object.fromEntries(controls.map((c) => [c.key, c.defaultValue])), [controls]);
  const [values, setValues] = useState<Record<string, number>>(initial);
  const [openSymbol, setOpenSymbol] = useState<string | null>(null);
  const symList = normalizeSymbols(symbols);
  const id = useId();

  const results = useMemo(() => {
    try {
      return { items: readout(values), error: null as string | null };
    } catch (e) {
      return { items: [], error: e instanceof Error ? e.message : 'Could not compute this expression for the current values.' };
    }
  }, [readout, values]);

  return (
    <section className="ieq" aria-label={title}>
      <div className="ieq-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Calculator size={13} style={{ color: 'var(--accent)' }} />
          <span className="eyebrow" style={{ color: 'var(--ink-2)' }}>{title}</span>
        </div>
        {controls.length > 0 ? (
          <button type="button" className="btn ghost icon sm" onClick={() => setValues(initial)} title="Reset parameters" aria-label="Reset parameters">
            <RotateCcw size={13} />
          </button>
        ) : null}
      </div>
      <div className="ieq-formula">
        <Tex display={display}>{formula}</Tex>
        {context ? <div className="note-line" style={{ marginTop: 6, textAlign: 'center' }}>{context}</div> : null}
      </div>
      {symList.length > 0 ? (
        <>
          <div className="ieq-symbols" aria-label="Symbols in this equation">
            {symList.map((s) => {
              const key = s.label ?? s.symbol;
              return (
                <button key={key} type="button" className={`ieq-sym${openSymbol === key ? ' open' : ''}`} aria-expanded={openSymbol === key} onClick={() => setOpenSymbol(openSymbol === key ? null : key)}>
                  <span className="s"><Tex>{s.symbol}</Tex></span>
                  <span className="t">{s.label}</span>
                </button>
              );
            })}
          </div>
          {openSymbol ? (() => {
            const s = symList.find((x) => (x.label ?? x.symbol) === openSymbol);
            return s ? (
              <div className="ieq-defs" role="region" aria-label={`Definition of ${openSymbol}`}>
                <span className="term"><Tex>{s.symbol}</Tex></span>{s.meaning}
              </div>
            ) : null;
          })() : (
            <div className="ieq-defs" style={{ borderLeftColor: 'var(--line-strong)', background: 'transparent', color: 'var(--muted)', fontSize: 11.5 }}>
              Click any symbol to see what it denotes. Move the sliders to recompute live.
            </div>
          )}
        </>
      ) : null}
      {controls.length > 0 ? (
        <div className="ieq-grid">
          <div className="controls">
            {controls.map((c) => (
              <Slider
                key={c.key}
                label={c.label}
                value={values[c.key]}
                min={c.min}
                max={c.max}
                step={c.step}
                unit={c.unit}
                format={c.format}
                hint={c.hint}
                onChange={(v) => setValues((prev) => ({ ...prev, [c.key]: v }))}
              />
            ))}
          </div>
          <div className="controls" aria-live="polite" id={`${id}-out`}>
            {results.error ? (
              <div className="error-line">{results.error}</div>
            ) : (
              <div className={`stat-grid${results.items.length === 1 ? ' cols-1' : results.items.length % 3 === 0 && results.items.length > 4 ? ' cols-3' : ''}`}>
                {results.items.map((item, i) => typeof item === 'string' ? (
                  <div className="stat wide" key={i}><div className="v small">{item}</div></div>
                ) : (
                  <Stat key={i} label={item.label} value={item.value} tone={item.tone} />
                ))}
              </div>
            )}
            {note ? <div className="note-line">{note}</div> : null}
          </div>
        </div>
      ) : (
        <div style={{ padding: '0 16px 14px' }}>
          {results.error ? <div className="error-line">{results.error}</div> : (
            <div className="stat-grid">
              {results.items.map((item, i) => typeof item === 'string' ? (
                <div className="stat wide" key={i}><div className="v small">{item}</div></div>
              ) : (
                <Stat key={i} label={item.label} value={item.value} tone={item.tone} />
              ))}
            </div>
          )}
          {note ? <div className="note-line" style={{ marginTop: 8 }}>{note}</div> : null}
        </div>
      )}
    </section>
  );
}
