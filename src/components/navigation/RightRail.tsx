import { Link } from 'react-router-dom';
import { ArrowUpRight, BookmarkPlus, Check, ExternalLink, StickyNote, X } from 'lucide-react';
import type { ModuleRecord } from '../../engine/content/types';
import { Tex } from '../mathematics/Tex';
import { RichText } from '../mathematics/RichText';
import { useLibraryStore } from '../../stores/useLibraryStore';
import { getModule } from '../../engine/content/library';

export interface OutlineItem {
  id: string;
  text: string;
  level: number;
}

interface Props {
  module: ModuleRecord;
  outline: OutlineItem[];
  activeHeading: string | null;
  onHeadingClick: (id: string) => void;
  noteKey: string;
  onCloseMobile: () => void;
}

export function RightRail({ module, outline, activeHeading, onHeadingClick, noteKey, onCloseMobile }: Props) {
  const sidebarRightOpen = useLibraryStore((s) => s.sidebarRightOpen);
  const mobileRailOpen = useLibraryStore((s) => s.mobileRailOpen);
  const note = useLibraryStore((s) => s.notes[noteKey] ?? '');
  const setNote = useLibraryStore((s) => s.setNote);
  const addBookmark = useLibraryStore((s) => s.addBookmark);
  const bookmarks = useLibraryStore((s) => s.bookmarks);

  const cls = `right-rail${sidebarRightOpen ? '' : ' collapsed'}${mobileRailOpen ? ' mobile-open' : ''}`;
  const savedHere = bookmarks.filter((b) => b.kind === 'chapter' && b.bookId === module.bookId && b.chapterId === module.id);

  return (
    <aside className={cls} aria-label="Section reference">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <span className="eyebrow">On this page</span>
        <button type="button" className="btn ghost icon sm rail-mobile-bar" onClick={onCloseMobile} aria-label="Close reference panel"><X size={14} /></button>
      </div>
      {outline.length > 0 ? (
        <div className="rail-block">
          <nav className="rail-outline" aria-label="Section outline">
            {outline.map((h) => (
              <button key={h.id} type="button" className={`${h.level >= 3 ? 'lvl3 ' : ''}${activeHeading === h.id ? 'active' : ''}`} onClick={() => onHeadingClick(h.id)}>
                {h.text}
              </button>
            ))}
          </nav>
        </div>
      ) : (
        <div className="rail-block note-line">Headings will appear here once the chapter loads.</div>
      )}

      <div className="rail-block">
        <h3 className="eyebrow">Definitions</h3>
        {module.definitions.map((d) => (
          <div className="rail-def" key={d.term}>
            <div className="term">
              <span className="term-name">{d.term}</span>
              {d.symbol ? <span className="sym"><Tex>{d.symbol}</Tex></span> : null}
            </div>
            <div className="meaning"><RichText text={d.meaning} /></div>
          </div>
        ))}
      </div>

      <div className="rail-block">
        <h3 className="eyebrow">Key equations</h3>
        {module.keyEquations.map((eq) => (
          <div className="rail-eq" key={eq.label}>
            <div className="label">{eq.label}</div>
            <div className="math"><Tex>{eq.latex}</Tex></div>
            {eq.note ? <div className="note"><RichText text={eq.note} /></div> : null}
          </div>
        ))}
      </div>

      <div className="rail-block">
        <h3 className="eyebrow">Prerequisites</h3>
        <div className="rail-prereq">
          {module.prerequisites.map((p) => {
            const target = p.bookId && p.chapterId ? getModule(p.bookId, p.chapterId) : undefined;
            if (target) {
              return (
                <Link key={p.label} to={`/read/${target.bookId}/${target.id}`}>
                  <ArrowUpRight size={12} /><span>{p.label}</span>
                </Link>
              );
            }
            return (
              <span key={p.label}><span className="dot" style={{ marginTop: 6 }} /><span>{p.label}</span></span>
            );
          })}
        </div>
      </div>

      <div className="rail-block">
        <h3 className="eyebrow">Related concepts</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
          {module.concepts.map((c) => (
            <Link key={c.id} to={`/graph?concept=${encodeURIComponent(c.id)}`} className="chip" title={c.description}>{c.label}</Link>
          ))}
        </div>
      </div>

      <div className="rail-block rail-notes">
        <h3 className="eyebrow"><span><StickyNote size={11} style={{ display: 'inline', verticalAlign: -1, marginRight: 5 }} />Personal notes</span><span style={{ fontSize: 8.5, color: 'var(--faint)' }}>saved locally</span></h3>
        <textarea
          value={note}
          onChange={(e) => setNote(noteKey, e.target.value)}
          placeholder="Questions to resolve, derivations to redo, connections to explore…"
          aria-label="Personal notes for this chapter"
        />
        <div className="saved">{note ? `${note.trim().split(/\s+/).filter(Boolean).length} words · saved` : 'Private to this browser'}</div>
      </div>

      <div className="rail-block">
        <h3 className="eyebrow">Bookmarks here</h3>
        <button
          type="button"
          className="btn sm"
          style={{ width: '100%' }}
          onClick={() => addBookmark({ kind: 'chapter', bookId: module.bookId, chapterId: module.id, title: module.title, bookTitle: module.bookId, anchor: activeHeading ?? undefined })}
        >
          <BookmarkPlus size={13} /> Bookmark this chapter
        </button>
        {savedHere.length > 0 ? (
          <div className="note-line" style={{ marginTop: 8 }}>
            {savedHere.length} bookmark{savedHere.length === 1 ? '' : 's'} saved. <Link to="/bookmarks" style={{ textDecoration: 'underline' }}>Manage <ExternalLink size={10} style={{ display: 'inline' }} /></Link>
          </div>
        ) : null}
      </div>

      <div className="rail-block">
        <div className="note-line" style={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
          <Check size={12} style={{ color: 'var(--green)', flex: 'none', marginTop: 2 }} />
          <span>Original explanation verified against the source structure ({module.pageRefs}). No textbook prose is reproduced.</span>
        </div>
      </div>
    </aside>
  );
}
