import { useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface TexProps {
  children: string;
  display?: boolean;
  className?: string;
}

/** Render a LaTeX string with KaTeX (no trust, no throwOnError). */
export function Tex({ children, display = false, className }: TexProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(children, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        output: 'htmlAndMathml',
        macros: {
          '\\R': '\\mathbb{R}',
          '\\N': '\\mathbb{N}',
          '\\C': '\\mathbb{C}',
          '\\Z': '\\mathbb{Z}',
          '\\Q': '\\mathbb{Q}',
          '\\ket': '\\left|#1\\right\\rangle',
          '\\bra': '\\left\\langle#1\\right|',
          '\\braket': '\\left\\langle#1\\middle|#2\\right\\rangle',
          '\\Tr': '\\operatorname{Tr}',
          '\\dd': '\\mathrm{d}',
        },
      });
    } catch {
      return children;
    }
  }, [children, display]);
  const Tag = display ? 'div' : 'span';
  return <Tag className={className ? `tex ${className}` : 'tex'} dangerouslySetInnerHTML={{ __html: html }} />;
}
