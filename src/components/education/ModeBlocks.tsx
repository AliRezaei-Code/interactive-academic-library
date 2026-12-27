import type { ReactNode } from 'react';
import { Lightbulb, Scale, Telescope } from 'lucide-react';
import { useLibraryStore } from '../../stores/useLibraryStore';
import type { ReadingMode } from '../../engine/content/types';

function ModeBlock({ only, kind, label, children }: { only: ReadingMode; kind: 'intuition' | 'rigor' | 'research'; label: string; children: ReactNode }) {
  const mode = useLibraryStore((s) => s.readingMode);
  if (mode !== 'complete' && mode !== only) return null;
  const Icon = kind === 'intuition' ? Lightbulb : kind === 'rigor' ? Scale : Telescope;
  return (
    <div className={`mode-block ${kind}`} data-mode={kind}>
      <div className="mode-tag"><Icon size={11} /> {label}</div>
      {children}
    </div>
  );
}

export function Intuition({ children }: { children: ReactNode }) {
  return <ModeBlock only="intuition" kind="intuition" label="Intuition">{children}</ModeBlock>;
}

export function Rigor({ children }: { children: ReactNode }) {
  return <ModeBlock only="rigor" kind="rigor" label="Mathematical rigour">{children}</ModeBlock>;
}

export function Research({ children }: { children: ReactNode }) {
  return <ModeBlock only="research" kind="research" label="Research & applications">{children}</ModeBlock>;
}

/** Shown only in complete mode (rarely needed; useful for cross-mode notes). */
export function CompleteOnly({ children }: { children: ReactNode }) {
  const mode = useLibraryStore((s) => s.readingMode);
  if (mode !== 'complete') return null;
  return <>{children}</>;
}
