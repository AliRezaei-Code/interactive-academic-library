import { useId, type ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';

interface SliderProps {
  label: ReactNode;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  format?: (v: number) => string;
  onChange: (v: number) => void;
  hint?: string;
  accent?: 'red' | 'blue';
}

export function Slider({ label, value, min, max, step = 0.01, unit = '', format, onChange, hint, accent }: SliderProps) {
  const id = useId();
  const pct = max === min ? 0 : ((value - min) / (max - min)) * 100;
  const display = format ? format(value) : `${Number.isInteger(step) ? value.toFixed(0) : value.toFixed(Math.min(3, Math.max(1, String(step).split('.')[1]?.length ?? 2)))}${unit ? ` ${unit}` : ''}`;
  return (
    <div className="slider-field">
      <label className="control-label" htmlFor={id}>
        <span className="k">{label}</span>
        <span className="v">{display}</span>
      </label>
      <input
        id={id}
        className={`range${accent ? ` accent-${accent}` : ''}`}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ ['--pct' as string]: `${pct}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      {hint ? <div className="control-hint">{hint}</div> : null}
    </div>
  );
}

interface SegmentedProps<T extends string> {
  options: { value: T; label: string; title?: string }[];
  value: T;
  onChange: (v: T) => void;
  ariaLabel?: string;
  accent?: boolean;
}

export function Segmented<T extends string>({ options, value, onChange, ariaLabel, accent }: SegmentedProps<T>) {
  return (
    <div className="seg-control" role="group" aria-label={ariaLabel}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          className={`seg-btn${accent ? ' accent' : ''}${value === o.value ? ' active' : ''}`}
          aria-pressed={value === o.value}
          title={o.title}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

interface WidgetFrameProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  onReset?: () => void;
  actions?: ReactNode;
  className?: string;
  id?: string;
}

export function WidgetFrame({ kicker = 'Interactive lab', title, subtitle, children, onReset, actions, className, id }: WidgetFrameProps) {
  return (
    <section className={`widget${className ? ` ${className}` : ''}`} id={id} aria-label={title}>
      <header className="widget-head">
        <div>
          <div className="kicker">{kicker}</div>
          <h3>{title}</h3>
          {subtitle ? <p className="sub">{subtitle}</p> : null}
        </div>
        <div className="actions">
          {actions}
          {onReset ? (
            <button type="button" className="btn icon sm ghost" onClick={onReset} title="Reset parameters" aria-label="Reset parameters">
              <RotateCcw size={14} />
            </button>
          ) : null}
        </div>
      </header>
      <div className="widget-body">{children}</div>
    </section>
  );
}

export function Stat({ label, value, tone, small, wide }: { label: string; value: ReactNode; tone?: 'accent' | 'green' | 'red'; small?: boolean; wide?: boolean }) {
  return (
    <div className={`stat${wide ? ' wide' : ''}`}>
      <div className="k">{label}</div>
      <div className={`v${tone ? ` ${tone}` : ''}${small ? ' small' : ''}`}>{value}</div>
    </div>
  );
}

export function PresetButtons<T extends string>({ options, value, onChange }: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="preset-row">
      {options.map((o) => (
        <button key={o.value} type="button" className={`preset-btn${value === o.value ? ' active' : ''}`} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Legend({ items }: { items: { color: string; label: string; kind?: 'dot' | 'line' | 'dash' }[] }) {
  return (
    <div className="viz-legend">
      {items.map((it) => (
        <span key={it.label}>
          <i className={it.kind === 'line' ? 'line' : it.kind === 'dash' ? 'dash' : ''} style={it.kind === 'dash' ? { color: it.color } : { background: it.color }} />
          {it.label}
        </span>
      ))}
    </div>
  );
}
