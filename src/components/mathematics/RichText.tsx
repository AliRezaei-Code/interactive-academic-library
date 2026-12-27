import { Fragment, type ReactNode } from 'react';
import { Tex } from './Tex';

/**
 * Render a small subset of rich text used by data props (hints, solutions,
 * explanations): paragraphs separated by blank lines, inline `$...$` and
 * display `$$...$$` math, **bold**, *italic*, and `code`.
 */
export function RichText({ text, className }: { text: string; className?: string }) {
  const blocks = text.split(/\n{2,}/);
  return (
    <div className={className ? `rich ${className}` : 'rich'}>
      {blocks.map((block, bi) => (
        <p key={bi}>{renderInline(block)}</p>
      ))}
    </div>
  );
}

function renderInline(text: string): ReactNode[] {
  const tokens: ReactNode[] = [];
  const pattern = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = pattern.exec(text)) !== null) {
    if (m.index > last) tokens.push(<Fragment key={key++}>{text.slice(last, m.index)}</Fragment>);
    const tok = m[0];
    if (tok.startsWith('$$')) tokens.push(<Tex key={key++} display>{tok.slice(2, -2)}</Tex>);
    else if (tok.startsWith('$')) tokens.push(<Tex key={key++}>{tok.slice(1, -1)}</Tex>);
    else if (tok.startsWith('**')) tokens.push(<strong key={key++}>{tok.slice(2, -2)}</strong>);
    else if (tok.startsWith('`')) tokens.push(<code key={key++}>{tok.slice(1, -1)}</code>);
    else tokens.push(<em key={key++}>{tok.slice(1, -1)}</em>);
    last = m.index + tok.length;
  }
  if (last < text.length) tokens.push(<Fragment key={key++}>{text.slice(last)}</Fragment>);
  return tokens;
}
