import { useState, type ComponentType, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy } from 'lucide-react';
import { Tex } from '../mathematics/Tex';
import {
  Counterexample, Definition, Derivation, KeyEquation, Misconception, PrereqNote, Proof, ResearchConnection, SourceRef, Step,
  Synthesis, Theorem, Why, WhyLevel, WorkedExample,
} from './Blocks';
import { CompleteOnly, Intuition, Rigor, Research } from './ModeBlocks';
import { InteractiveEquation } from './InteractiveEquation';
import { Exercise } from '../exercises/Exercise';
import { CodePlayground } from '../content/CodePlayground';
import { VectorExplorer } from '../visualizations/VectorExplorer';
import { MatrixTransformer } from '../visualizations/MatrixTransformer';
import { CalculatorWorkbench } from '../visualizations/CalculatorWorkbench';
import { DistributionExplorer } from '../visualizations/DistributionExplorer';
import { BayesExplorer } from '../visualizations/BayesExplorer';
import { GradientDescentLab } from '../visualizations/GradientDescentLab';
import { ActionExplorer } from '../visualizations/ActionExplorer';
import { VariationalExplorer } from '../visualizations/VariationalExplorer';
import { MultivariableExplorer } from '../visualizations/MultivariableExplorer';
import { AerodynamicsExplorer } from '../visualizations/AerodynamicsExplorer';
import { NormalShockLab } from '../visualizations/NormalShockLab';
import { LorentzExplorer } from '../visualizations/LorentzExplorer';
import { EnergyLab } from '../visualizations/EnergyLab';
import { VectorFieldExplorer } from '../visualizations/VectorFieldExplorer';
import { DoubleSlitExplorer } from '../visualizations/DoubleSlitExplorer';
import { LandauerExplorer, ReversibleGateLab } from '../visualizations/LandauerExplorer';
import { EquivalencePrincipleLab } from '../visualizations/EquivalencePrincipleLab';
import { WavefunctionExplorer } from '../visualizations/WavefunctionExplorer';
import { BlochSphere3D } from '../visualizations/BlochSphere3D';
import { QuantumCircuitLab } from '../visualizations/QuantumCircuitLab';
import { CorrespondenceExplorer } from '../visualizations/CorrespondenceExplorer';
import { ConceptGraph } from '../visualizations/ConceptGraph';

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function MdxAnchor({ href, children, ...rest }: { href?: string; children?: ReactNode } & Record<string, unknown>) {
  if (href && /^https?:\/\//.test(href)) {
    return <a href={href} target="_blank" rel="noreferrer" {...rest}>{children}</a>;
  }
  if (href && href.startsWith('/')) {
    return <Link to={href} {...(rest as object)}>{children}</Link>;
  }
  if (href && href.startsWith('#')) {
    const id = href.slice(1);
    return (
      <a href={href} onClick={(e) => { e.preventDefault(); scrollToId(id); }} {...rest}>
        {children}
      </a>
    );
  }
  return <a href={href} {...rest}>{children}</a>;
}

function MdxHeading({ level, id, children }: { level: 2 | 3; id?: string; children?: ReactNode }) {
  const Tag = level === 2 ? 'h2' : 'h3';
  return (
    <Tag id={id}>
      {id ? (
        <button
          type="button"
          className="heading-anchor"
          aria-label="Link to this section"
          title="Scroll to this section"
          onClick={() => scrollToId(id)}
          style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer' }}
        >
          #
        </button>
      ) : null}
      {children}
    </Tag>
  );
}

function MdxPre({ children }: { children?: ReactNode }) {
  const [copied, setCopied] = useState(false);
  const text = extractText(children);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setCopied(true); window.setTimeout(() => setCopied(false), 1200); } catch { /* ignore */ }
  };
  return (
    <div style={{ position: 'relative' }}>
      <button type="button" className="btn ghost icon sm" onClick={copy} aria-label="Copy code" title="Copy code" style={{ position: 'absolute', top: 6, right: 6, zIndex: 1 }}>
        {copied ? <Check size={13} /> : <Copy size={13} />}
      </button>
      <pre>{children}</pre>
    </div>
  );
}

function extractText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractText).join('');
  if (node && typeof node === 'object' && 'props' in node) {
    return extractText((node as { props?: { children?: ReactNode } }).props?.children);
  }
  return '';
}

function embed<P extends object>(Component: ComponentType<P>, name: string) {
  const Wrapped = (props: P) => (
    <div className="widget-embed" data-widget={name}>
      <Component {...props} />
    </div>
  );
  Wrapped.displayName = name;
  return Wrapped;
}

export const mdxComponents: Record<string, unknown> = {
  // HTML overrides
  a: MdxAnchor,
  h2: (props: { id?: string; children?: ReactNode }) => <MdxHeading level={2} {...props} />,
  h3: (props: { id?: string; children?: ReactNode }) => <MdxHeading level={3} {...props} />,
  pre: MdxPre,
  // Router & math
  Link,
  Tex,
  // Mode wrappers
  Intuition, Rigor, Research, CompleteOnly,
  // Educational blocks
  Definition, Theorem, Proof, Why, WhyLevel, Derivation, WorkedExample, Step, Counterexample, Misconception,
  ResearchConnection, Synthesis, SourceRef, PrereqNote, KeyEquation, InteractiveEquation, Exercise, CodePlayground,
  // Reusable labs
  VectorExplorer: embed(VectorExplorer, 'VectorExplorer'),
  MatrixTransformer: embed(MatrixTransformer, 'MatrixTransformer'),
  CalculatorWorkbench: embed(CalculatorWorkbench, 'CalculatorWorkbench'),
  LinearAlgebraCalculator: embed(CalculatorWorkbench, 'CalculatorWorkbench'),
  DistributionExplorer: embed(DistributionExplorer, 'DistributionExplorer'),
  BayesExplorer: embed(BayesExplorer, 'BayesExplorer'),
  GradientDescentLab: embed(GradientDescentLab, 'GradientDescentLab'),
  // Domain labs
  ActionExplorer: embed(ActionExplorer, 'ActionExplorer'),
  VariationalExplorer: embed(VariationalExplorer, 'VariationalExplorer'),
  MultivariableExplorer: embed(MultivariableExplorer, 'MultivariableExplorer'),
  AerodynamicsExplorer: embed(AerodynamicsExplorer, 'AerodynamicsExplorer'),
  NormalShockLab: embed(NormalShockLab, 'NormalShockLab'),
  LorentzExplorer: embed(LorentzExplorer, 'LorentzExplorer'),
  EnergyLab: embed(EnergyLab, 'EnergyLab'),
  VectorFieldExplorer: embed(VectorFieldExplorer, 'VectorFieldExplorer'),
  DoubleSlitExplorer: embed(DoubleSlitExplorer, 'DoubleSlitExplorer'),
  LandauerExplorer: embed(LandauerExplorer, 'LandauerExplorer'),
  ReversibleGateLab: embed(ReversibleGateLab, 'ReversibleGateLab'),
  EquivalencePrincipleLab: embed(EquivalencePrincipleLab, 'EquivalencePrincipleLab'),
  WavefunctionExplorer: embed(WavefunctionExplorer, 'WavefunctionExplorer'),
  BlochSphere3D: embed(BlochSphere3D, 'BlochSphere3D'),
  QuantumCircuitLab: embed(QuantumCircuitLab, 'QuantumCircuitLab'),
  CorrespondenceExplorer: embed(CorrespondenceExplorer, 'CorrespondenceExplorer'),
  ConceptGraph: embed(ConceptGraph, 'ConceptGraph'),
};
