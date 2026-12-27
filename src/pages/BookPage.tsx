import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight, Clock, ExternalLink, Headphones, Info, Play, X } from 'lucide-react';
import { findTocNode, getBook, getModulesForBook, tocPath } from '../engine/content/library';
import type { BookManifest, ModuleRecord, TocNode } from '../engine/content/types';
import { chapterProgressKey, useLibraryStore } from '../stores/useLibraryStore';
import { formatDurationWords } from '../engine/audio/modes';

export function BookPage() {
  const { bookId } = useParams();
  const book = getBook(bookId);
  const [params, setParams] = useSearchParams();
  const entryId = params.get('entry');
  const progress = useLibraryStore((s) => s.progress);

  const mods = useMemo(() => getModulesForBook(book?.id), [book?.id]);
  const selectedInfo = useMemo(() => (book && entryId ? tocPath(book, entryId) : null), [book, entryId]);
  const [open, setOpen] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!book) return;
    const initial: Record<string, boolean> = {};
    for (const ch of book.toc) {
      if (ch.moduleId || ch.children?.some((c) => c.moduleId || c.children?.some((g) => g.moduleId))) initial[ch.id] = true;
    }
    if (selectedInfo?.trail[0]) initial[selectedInfo.trail[0].id] = true;
    setOpen(initial);
  }, [book, selectedInfo]);

  useEffect(() => {
    const node = selectedInfo?.node;
    if (!node) return;
    const t = window.setTimeout(() => {
      document.getElementById(`toc-${node.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
    return () => window.clearTimeout(t);
  }, [selectedInfo]);

  if (!book) {
    return (
      <div className="page narrow">
        <div className="empty-state">
          <p>That textbook is not in the library.</p>
          <Link to="/" className="btn primary" style={{ marginTop: 14 }}>Back to the library</Link>
        </div>
      </div>
    );
  }

  const coveredNodes = book.coverageStats?.coveredNodes ?? 0;
  const singleModule = mods.length === 1 ? mods[0] : undefined;
  const available = mods.length > 0;

  return (
    <div className="page">
      <header className="book-hero">
        <div>
          <div className="page-kicker">
            <span className="chip">{book.code}</span>
            <span className="eyebrow">{book.group} / {book.category}</span>
            {available ? <span className="chip green"><span className="dot green" /> Reference chapters available</span> : <span className="chip"><span className="dot" /> Catalogued · not yet written</span>}
          </div>
          <h1>{book.title}</h1>
          <div className="author">{book.author}</div>
          <p className="desc">{book.description}</p>
          <div className="hero-actions">
            {singleModule ? (
              <Link to={`/read/${book.id}/${singleModule.id}`} className="btn primary"><Play size={14} /> Start reading</Link>
            ) : mods.length > 1 ? (
              <a href="#interactive-chapters" className="btn primary" onClick={(e) => { e.preventDefault(); document.getElementById('interactive-chapters')?.scrollIntoView({ behavior: 'smooth' }); }}><BookOpen size={14} /> Choose a chapter</a>
            ) : null}
            {mods.some((m) => m.narration) ? (
              <Link to={`/lecture/${book.id}/${mods.find((m) => m.narration)!.id}`} className="btn"><Headphones size={14} /> Open lecture</Link>
            ) : null}
            <button type="button" className="btn ghost" onClick={() => document.getElementById('full-contents')?.scrollIntoView({ behavior: 'smooth' })}>Full table of contents</button>
          </div>
        </div>
        <aside className="book-meta-card" aria-label="Book metadata">
          <div className="meta-kv"><div className="k">Edition</div><div className="v">{book.edition} · {book.year}</div></div>
          <div className="meta-kv"><div className="k">Source</div><div className="v mono" style={{ fontSize: 11, wordBreak: 'break-word' }}>{book.source.file}<br />{book.stats.pages} pages · PDF {book.source.url ? 'public mirror' : 'local copy'}</div></div>
          <div className="meta-kv"><div className="k">Curriculum map</div><div className="v">{book.stats.topLevelUnits} top-level units · {book.stats.totalNodes} nodes · {book.stats.sectionNodes} sections</div></div>
          <div className="meta-kv"><div className="k">Coverage</div><div className="v">{coveredNodes} / {book.stats.totalNodes} nodes linked to interactive chapters</div></div>
          {book.source.url ? (
            <a href={String(book.source.url)} target="_blank" rel="noreferrer" className="btn sm" style={{ alignSelf: 'flex-start' }}>Source repository <ExternalLink size={12} /></a>
          ) : null}
        </aside>
      </header>

      {selectedInfo?.node ? (
        <SelectedEntryPanel book={book} node={selectedInfo.node} trail={selectedInfo.trail} onClose={() => { const next = new URLSearchParams(params); next.delete('entry'); setParams(next, { replace: true }); }} />
      ) : null}

      {available ? (
        <>
          <div className="section-heading" id="interactive-chapters">
            <div>
              <div className="eyebrow">Interactive chapters</div>
              <h2>Written &amp; verified modules</h2>
            </div>
            <span className="link-quiet">{mods.length} of {book.stats.topLevelUnits} units</span>
          </div>
          <div className="book-modules">
            {mods.map((m) => <ModuleCard key={m.id} mod={m} book={book} progress={progress[chapterProgressKey(m.bookId, m.id)]} />)}
          </div>
        </>
      ) : (
        <div className="status-card" style={{ marginLeft: 0 }}>
          <div className="eyebrow">Curriculum status</div>
          <h1>This work is catalogued, not yet written.</h1>
          <p>
            The complete table of contents has been extracted from <span className="mono">{book.source.file}</span> and recorded in the curriculum manifest, but no chapter explanation has been implemented yet. The platform never substitutes a summary for a real chapter.
          </p>
          <p>
            Want to read interactive chapters now? Start with one of the implemented works, or use the concept graph to see which ideas this book connects to.
          </p>
          <div className="status-actions">
            <Link to="/" className="btn primary">Browse implemented chapters</Link>
            <Link to="/graph" className="btn">Open concept graph</Link>
          </div>
        </div>
      )}

      <div className="section-heading" id="full-contents">
        <div>
          <div className="eyebrow">Source structure</div>
          <h2>Complete table of contents</h2>
        </div>
        <span className="link-quiet">{book.stats.totalNodes} entries · {book.stats.sectionNodes} sections</span>
      </div>
      <p className="note-line" style={{ marginBottom: 12 }}>
        Extracted from the PDF outline and printed contents. <span className="dot green" style={{ display: 'inline-block', margin: '0 4px 0 0' }} /> marks sections linked to an interactive chapter; grey entries are catalogued and not yet written.
      </p>
      <div className="toc-full">
        {book.toc.map((ch) => (
          <TocFullChapter key={ch.id} book={book} chapter={ch} open={Boolean(open[ch.id])} onToggle={() => setOpen((s) => ({ ...s, [ch.id]: !s[ch.id] }))} selectedId={entryId} />
        ))}
      </div>

      <div className="footer-note">
        <span>Source structure extracted from the supplied edition. Explanations on Theoria are original; no textbook prose is reproduced.</span>
        <span className="mono">{book.author} · {book.edition}</span>
      </div>
    </div>
  );
}

function ModuleCard({ mod, book, progress }: { mod: ModuleRecord; book: BookManifest; progress?: { scroll: number; completed: boolean } }) {
  return (
    <Link to={`/read/${book.id}/${mod.id}`} className="module-card">
      <div className="label">
        <span className="eyebrow">{mod.chapterLabel}</span>
        {mod.coverage?.sections?.length ? <span className="chip">{mod.coverage.sections.length} sections</span> : null}
      </div>
      <h3>{mod.title}</h3>
      <p className="sub">{mod.subtitle}</p>
      <div className="foot">
        <span style={{ display: 'inline-flex', gap: 10, flexWrap: 'wrap' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Clock size={11} /> {mod.estimatedMinutes} min</span>
          <span>{mod.pageRefs}</span>
          {progress?.completed ? <span style={{ color: 'var(--green)' }}>Completed</span> : progress ? <span>{Math.round(progress.scroll * 100)}% read</span> : null}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--ink)' }}>Read <ArrowRight size={12} /></span>
      </div>
      <div className="meta-row" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
        {mod.narration ? <span className="chip"><Headphones size={10} /> {mod.audio?.available ? formatDurationWords(mod.audio.duration ?? 0) : `${mod.narration.estimatedMinutes} min lecture`}</span> : null}
        {mod.concepts.slice(0, 3).map((c) => <span key={c.id} className="chip">{c.label}</span>)}
      </div>
    </Link>
  );
}

function SelectedEntryPanel({ book, node, trail, onClose }: { book: BookManifest; node: TocNode; trail: TocNode[]; onClose: () => void }) {
  const mods = getModulesForBook(book.id);
  const bookTitle = book.shortTitle || book.title;
  const chapter = trail[0];
  return (
    <div className="status-card" style={{ maxWidth: 'none', margin: '20px 0 0', padding: '18px 20px', display: 'flex', gap: 16, justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <div className="eyebrow">Catalogued section · not yet written</div>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 600, margin: '6px 0 4px', lineHeight: 1.2 }}>
          {node.number ? `${node.number} · ` : ''}{node.title}
        </div>
        <div className="note-line">
          {trail.map((t) => t.title).join(' → ')}
          {node.page ? ` · source page ${node.page}` : ''} · {bookTitle}
        </div>
        <p className="note-line" style={{ marginTop: 8, maxWidth: 720 }}>
          This entry exists in the source table of contents and in the curriculum manifest, but its explanation, interactive widgets and lecture have not been written yet. It is kept visible so coverage is never overstated.
        </p>
        <div className="status-actions" style={{ marginTop: 12 }}>
          {mods.length > 0 ? <Link to={`/read/${book.id}/${mods[0].id}`} className="btn primary sm">Read an implemented chapter from this book</Link> : null}
          <Link to="/graph" className="btn sm">Find this concept on the graph</Link>
        </div>
      </div>
      <button type="button" className="btn ghost icon sm" onClick={onClose} aria-label="Close section details"><X size={15} /></button>
    </div>
  );
}

function TocFullChapter({ book, chapter, open, onToggle, selectedId }: { book: BookManifest; chapter: TocNode; open: boolean; onToggle: () => void; selectedId: string | null }) {
  const hasChildren = chapter.children?.length > 0;
  const covered = chapter.moduleId || chapter.children?.some((c) => c.moduleId || c.children?.some((g) => g.moduleId));
  return (
    <div className={`toc-full-chapter${open ? ' open' : ''}`}>
      <button type="button" className="toc-full-head" onClick={hasChildren ? onToggle : undefined} aria-expanded={hasChildren ? open : undefined}>
        <span className="num">{chapter.number ?? '·'}</span>
        <span className="name">{chapter.title}{chapter.page ? <span style={{ marginLeft: 8, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--faint)', fontWeight: 400 }}>p. {chapter.page}</span> : null}</span>
        {covered ? <span className="dot green" title="Has interactive material" /> : null}
        {chapter.moduleId ? <span className="chip accent" style={{ height: 20 }}>Read</span> : null}
        {hasChildren ? <ChevronRight size={14} style={{ transform: open ? 'rotate(90deg)' : 'none', transition: 'transform 140ms ease', color: 'var(--faint)' }} /> : null}
      </button>
      {open ? (
        <div className="toc-full-list">
          {chapter.moduleId ? (
            <Link to={`/read/${book.id}/${chapter.moduleId}`} className="toc-full-row covered"><Play size={11} /><span>Open the interactive chapter reader</span></Link>
          ) : null}
          {chapter.children?.map((child) => <TocFullNode key={child.id} book={book} node={child} selectedId={selectedId} />)}
          {!chapter.children?.length && !chapter.moduleId ? (
            <div className="toc-note">No subsections listed in the source contents.</div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function TocFullNode({ book, node, selectedId }: { book: BookManifest; node: TocNode; selectedId: string | null }) {
  const to = node.moduleId ? `/read/${book.id}/${node.moduleId}` : `/book/${book.id}?entry=${encodeURIComponent(node.id)}`;
  return (
    <>
      <Link to={to} id={`toc-${node.id}`} className={`toc-full-row${node.moduleId ? ' covered' : ''}${node.depth >= 3 ? ' depth-3' : ''}`} style={selectedId === node.id ? { background: 'var(--accent-soft)', color: 'var(--ink)' } : undefined}>
        <span className="n">{node.number ?? ''}</span>
        <span style={{ flex: 1 }}>{node.title}</span>
        {node.moduleId ? <span className="chip green" style={{ height: 19 }}>Available</span> : <Info size={11} style={{ color: 'var(--faint)' }} />}
        {node.page ? <span className="pg">p. {node.page}</span> : null}
      </Link>
      {node.children?.map((child) => <TocFullNode key={child.id} book={book} node={child} selectedId={selectedId} />)}
    </>
  );
}
