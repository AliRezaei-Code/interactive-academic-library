import { Children, isValidElement, useState, type ReactNode } from 'react';
import {
  AlertTriangle, ArrowLeft, ArrowRight, BookMarked, Check, ChevronDown, ChevronUp, CircleHelp, FlaskConical, Lightbulb,
  Telescope as ResearchIcon, RotateCcw, ShieldQuestion, Sigma, X, Sparkles,
} from 'lucide-react';
import { Tex } from '../mathematics/Tex';
import { RichText } from '../mathematics/RichText';

/* ----------------------------- Definition / Theorem ----------------------------- */
export function Definition({ term, symbol, label = 'Definition', children, id }: { term: string; symbol?: string; label?: string; children: ReactNode; id?: string }) {
  return (
    <div className="definition-block" id={id}>
      <div className="def-label">{label}</div>
      <div className="def-head">
        <span className="def-term">{term}</span>
        {symbol ? <span className="def-sym"><Tex>{symbol}</Tex></span> : null}
      </div>
      <div className="callout-body">{children}</div>
    </div>
  );
}

export function Theorem({ name, label = 'Theorem', children }: { name?: string; label?: string; children: ReactNode }) {
  return (
    <div className="theorem-block">
      <div className="thm-head">
        <span className="eyebrow">{label}</span>
        {name ? <span className="thm-name">{name}</span> : null}
      </div>
      <div className="callout-body">{children}</div>
    </div>
  );
}

export function Proof({ children, title = 'Show proof' }: { children: ReactNode; title?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="proof-block">
      <button type="button" className="proof-toggle" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        {open ? <ChevronUp size={13} /> : <ChevronDown size={13} />} {open ? 'Hide proof' : title}
      </button>
      {open ? (
        <div className="proof-body">
          {children}
          <span className="qed" aria-label="end of proof">□</span>
        </div>
      ) : null}
    </div>
  );
}

/* ---------------------------------- Why? ---------------------------------- */
export function WhyLevel({ children, title, depth }: { children: ReactNode; title?: string; depth?: number }) {
  // Rendered directly only when used outside <Why>.
  return (
    <div>
      {title ? <div className="eyebrow" style={{ marginBottom: 6 }}>Depth {depth ?? ''} · {title}</div> : null}
      {children}
    </div>
  );
}

interface WhyLevelElement {
  title?: string;
  depth?: number;
  children: ReactNode;
}

const DEFAULT_WHY_LEVELS = ['Intuition', 'Mathematical reasoning', 'Formal derivation', 'Research connections'];

export function Why({ question, children }: { question: string; children: ReactNode }) {
  const elements = Children.toArray(children).filter(isValidElement) as React.ReactElement<WhyLevelElement>[];
  const levels: WhyLevelElement[] = elements
    .filter((el) => (el.type as { displayName?: string; name?: string })?.displayName === 'WhyLevel' || (el.props && 'title' in el.props))
    .map((el) => el.props);
  const fallback = elements.length === 0 ? [{ title: 'Explanation', children }] : [];
  const items = levels.length > 0 ? levels : fallback.length > 0 ? fallback : elements.map((el) => ({ title: undefined, children: el }));
  const [active, setActive] = useState(0);
  const current = items[Math.min(active, items.length - 1)];
  return (
    <div className="why-block">
      <div className="why-head">
        <span className="why-badge" aria-hidden="true">?</span>
        <div className="why-question">{question}</div>
      </div>
      {items.length > 1 ? (
        <div className="why-tabs" role="tablist" aria-label="Depth of explanation">
          {items.map((lvl, i) => (
            <button key={i} type="button" role="tab" aria-selected={active === i} className={`why-tab${active === i ? ' active' : ''}`} onClick={() => setActive(i)}>
              {i + 1} · {lvl.title ?? DEFAULT_WHY_LEVELS[i] ?? `Level ${i + 1}`}
            </button>
          ))}
        </div>
      ) : null}
      <div className="why-body" role="tabpanel">
        {current?.children ?? null}
      </div>
      <div className="why-depth">
        Depth {active + 1} of {items.length} · {active === 0 ? 'intuition' : active === 1 ? 'mathematical reasoning' : active === 2 ? 'formal derivation' : 'advanced connections'}
      </div>
    </div>
  );
}

/* ------------------------------- Derivation ------------------------------- */
export interface DerivationStep {
  op: string;
  from: string;
  to: string;
  why: string;
  identity?: string;
  geometry?: string;
}

export function Derivation({ title, intro, steps }: { title: string; intro?: string; steps: DerivationStep[] }) {
  const [idx, setIdx] = useState(0);
  const step = steps[idx];
  const last = idx === steps.length - 1;
  if (!step) return null;
  return (
    <div className="derivation-block">
      <div className="derivation-head">
        <div>
          <div className="eyebrow">Progressive derivation</div>
          <div className="title">{title}</div>
        </div>
        <span className="chip">Step {idx + 1} / {steps.length}</span>
      </div>
      {intro ? <div className="derivation-note" style={{ margin: '12px 18px 0' }}>{intro}</div> : null}
      <div className="derivation-stage">
        <div className="derivation-eq labeled">
          <span className="eq-label">Before</span>
          <Tex display>{step.from}</Tex>
        </div>
        <div className="derivation-op">
          <span>{step.op}</span>
          <span className="arrow"><ArrowRight size={16} /></span>
        </div>
        <div className={`derivation-eq labeled${last ? ' result' : ''}`}>
          <span className="eq-label">{last ? 'Result' : 'After'}</span>
          <Tex display>{step.to}</Tex>
        </div>
      </div>
      <div className="derivation-notes">
        <div className="derivation-note">
          <span className="n-label">Why this is valid</span>
          <RichText text={step.why} />
        </div>
        {step.identity ? (
          <div className="derivation-note id">
            <span className="n-label">Identity used</span>
            <Tex>{step.identity}</Tex>
          </div>
        ) : null}
        {step.geometry ? (
          <div className="derivation-note geo">
            <span className="n-label">Geometric reading</span>
            <RichText text={step.geometry} />
          </div>
        ) : null}
      </div>
      <div className="derivation-foot">
        <button type="button" className="btn sm" disabled={idx === 0} onClick={() => setIdx((i) => Math.max(0, i - 1))}><ArrowLeft size={13} /> Previous</button>
        <div className="mid">
          <div className="derivation-dots" aria-hidden="true">
            {steps.map((_, i) => (
              <button key={i} type="button" tabIndex={-1} className={i === idx ? 'active' : i < idx ? 'done' : ''} onClick={() => setIdx(i)} aria-label={`Go to step ${i + 1}`} />
            ))}
          </div>
          <span>{idx + 1} of {steps.length}</span>
        </div>
        {last ? (
          <button type="button" className="btn sm ghost" onClick={() => setIdx(0)}><RotateCcw size={13} /> Replay</button>
        ) : (
          <button type="button" className="btn sm primary" onClick={() => setIdx((i) => Math.min(steps.length - 1, i + 1))}>Next step <ArrowRight size={13} /></button>
        )}
      </div>
    </div>
  );
}

/* ---------------------------- Worked examples ---------------------------- */
export function WorkedExample({ title, difficulty, children }: { title: string; difficulty?: string; children: ReactNode }) {
  return (
    <div className="worked-example">
      <div className="worked-head">
        <div className="worked-label">
          <span className="eyebrow">Worked example</span>
          {difficulty ? <span className="chip">{difficulty}</span> : null}
        </div>
      </div>
      <div className="worked-title">{title}</div>
      <div className="worked-problem">{children}</div>
    </div>
  );
}

export function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`step-disclosure${open ? ' open' : ''}`}>
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <span className="step-num">STEP {String(n).padStart(2, '0')}</span>
        <span className="step-title">{title}</span>
        <span className="step-reveal">{open ? 'Hide' : 'Reveal'}</span>
        {open ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
      </button>
      {open ? <div className="step-body">{children}</div> : null}
    </div>
  );
}

/* ------------------------- Callout-style components ------------------------- */
export function Counterexample({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="counterexample-block">
      <div className="ce-label"><AlertTriangle size={12} /><span className="eyebrow" style={{ color: 'inherit' }}>Counterexample</span></div>
      <div className="ce-title">{title}</div>
      <div className="callout-body">{children}</div>
    </div>
  );
}

export function Misconception({ belief, children }: { belief: string; children: ReactNode }) {
  return (
    <div className="misconception-block">
      <div className="mc-label"><ShieldQuestion size={12} /><span className="eyebrow" style={{ color: 'inherit' }}>Common misconception</span></div>
      <div className="mc-belief"><span className="mark">✕</span><span>{belief}</span></div>
      <div className="mc-correction"><span className="mark">✓</span><div>{children}</div></div>
    </div>
  );
}

export function ResearchConnection({ title = 'Research connection', children }: { title?: string; children: ReactNode }) {
  return (
    <div className="research-block">
      <div className="rc-label"><ResearchIcon size={12} /><span className="eyebrow" style={{ color: 'inherit' }}>Research connection</span></div>
      <div className="rc-title">{title}</div>
      <div className="callout-body">{children}</div>
    </div>
  );
}

export function Synthesis({ title = 'Chapter synthesis', children }: { title?: string; children: ReactNode }) {
  return (
    <div className="synthesis-block">
      <div className="syn-label"><BookMarked size={13} /><span className="eyebrow">Synthesis</span></div>
      <div className="syn-title">{title}</div>
      <div className="callout-body">{children}</div>
    </div>
  );
}

export function SourceRef({ children }: { children: ReactNode }) {
  return <span className="source-ref"><BookMarked size={10} /> {children}</span>;
}

export function PrereqNote({ children }: { children: ReactNode }) {
  return <div className="prereq-note"><Sigma size={12} /><span className="eyebrow" style={{ color: 'inherit' }}>Prerequisite refresher</span><span>{children}</span></div>;
}

export function KeyEquation({ label, latex, note }: { label: string; latex: string; note?: string }) {
  return (
    <div className="formula-line" style={{ margin: '1.4em 0' }}>
      <div className="eyebrow" style={{ marginBottom: 4 }}>{label}</div>
      <Tex display>{latex}</Tex>
      {note ? <div className="note-line" style={{ marginTop: 4 }}><RichText text={note} /></div> : null}
    </div>
  );
}

// Display names help <Why> identify direct children after MDX compilation.
WhyLevel.displayName = 'WhyLevel';
