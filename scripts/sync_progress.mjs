#!/usr/bin/env node
/**
 * Synchronise curriculum manifests, implemented chapter metadata, narration
 * scripts and generated audio into the data the app consumes:
 *   - updates src/content/books/<book>/manifest.json (coverage + module links)
 *   - writes src/content/generated/library.json
 *   - writes src/content/generated/search-index.json
 *   - writes CONTENT_PROGRESS.json
 *
 * Run automatically before every production build (`npm run build`).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BOOKS_DIR = path.join(ROOT, 'src/content/books');
const GENERATED_DIR = path.join(ROOT, 'src/content/generated');
const PUBLIC_AUDIO = path.join(ROOT, 'public/audio');

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const exists = (p) => fs.existsSync(p);
const writeJson = (p, data) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(data, null, 2) + '\n');
};

export function estimateSpeakingMinutes(words, wpm = 148) {
  return Math.max(1, Math.round(words / wpm));
}

function walkNodes(nodes, fn, parentChapter = null) {
  for (const node of nodes) {
    fn(node, parentChapter);
    const chapter = node.depth === 1 ? node : parentChapter;
    if (node.children?.length) walkNodes(node.children, fn, chapter);
  }
}

function stripMdx(source) {
  return source
    .replace(/^import\s.+$/gm, '')
    .replace(/^export\s.+$/gm, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\{[^}]*\}/g, ' ')
    .replace(/\\\[[\s\S]*?\\\]/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$[^$\n]+\$/g, ' ')
    .replace(/[#>*_`|~\-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildSearchIndex(books, modules) {
  const entries = [];
  const bookById = new Map(books.map((b) => [b.id, b]));

  // 1. Full curriculum TOC: makes every chapter discoverable, with status.
  for (const book of books) {
    walkNodes(book.toc, (node) => {
      entries.push({
        id: `toc:${book.id}:${node.id}`,
        kind: 'toc',
        bookId: book.id,
        title: node.title,
        bookTitle: book.shortTitle || book.title,
        heading: node.number ? `${node.number} · ${book.category}` : book.category,
        text: `${node.title}. ${book.author}. ${book.category}. ${book.description}`,
        path: node.moduleId ? `/read/${book.id}/${node.moduleId}` : `/book/${book.id}?entry=${encodeURIComponent(node.id)}`,
        status: node.moduleId ? 'available' : 'catalogued',
      });
    });
  }

  // 2. Implemented chapter prose, split by heading.
  for (const mod of modules) {
    const mdxPath = path.join(BOOKS_DIR, mod.bookId, 'chapters', `${mod.id}.mdx`);
    if (!exists(mdxPath)) continue;
    const raw = fs.readFileSync(mdxPath, 'utf8');
    const book = bookById.get(mod.bookId);
    const lines = raw.split('\n');
    const stacks = [{ heading: mod.title, text: [] }];
    let inCode = false;
    for (const line of lines) {
      if (line.trim().startsWith('```')) { inCode = !inCode; continue; }
      if (inCode) continue;
      const m = /^(#{2,3})\s+(.+)$/.exec(line.trim());
      if (m) {
        stacks.push({ heading: m[2].replace(/[*_`]/g, ''), text: [] });
      } else {
        stacks[stacks.length - 1].text.push(line);
      }
    }
    stacks.forEach((stack, i) => {
      const text = stripMdx(stack.text.join('\n'));
      if (text.length < 20) return;
      // chunk long sections into ~900-char windows on sentence boundaries
      const chunks = [];
      let rest = text;
      while (rest.length > 900) {
        let cut = rest.lastIndexOf('. ', 900);
        if (cut < 300) cut = 900;
        chunks.push(rest.slice(0, cut + 1));
        rest = rest.slice(cut + 1).trim();
      }
      if (rest) chunks.push(rest);
      chunks.forEach((chunk, ci) => {
        entries.push({
          id: `content:${mod.bookId}:${mod.id}:${i}:${ci}`,
          kind: 'content',
          bookId: mod.bookId,
          chapterId: mod.id,
          title: mod.title,
          bookTitle: book?.shortTitle || mod.bookId,
          heading: stack.heading,
          text: chunk.slice(0, 1200),
          path: `/read/${mod.bookId}/${mod.id}`,
          status: mod.status,
        });
      });
    });
  }
  return entries;
}

export function sync() {
  const now = new Date().toISOString();
  const bookDirs = fs.readdirSync(BOOKS_DIR).filter((d) => exists(path.join(BOOKS_DIR, d, 'manifest.json')));
  const books = bookDirs.map((d) => readJson(path.join(BOOKS_DIR, d, 'manifest.json')));

  // Load modules
  const modules = [];
  for (const book of books) {
    const chaptersDir = path.join(BOOKS_DIR, book.id, 'chapters');
    if (!exists(chaptersDir)) continue;
    const metas = fs.readdirSync(chaptersDir).filter((f) => f.endsWith('.meta.json'));
    for (const f of metas) {
      const meta = readJson(path.join(chaptersDir, f));
      const mod = { ...meta, bookId: book.id, coveredNodeIds: [] };
      modules.push(mod);
    }
  }

  // Reset module links on all TOC nodes.
  walkNodes(books.flatMap((b) => b.toc), (node) => { delete node.moduleId; });
  for (const book of books) {
    book.implementedModules = [];
    book.coverageStats = { coveredNodes: 0, coveredTopLevel: 0 };
  }

  // Match coverage and narration.
  for (const mod of modules) {
    const book = books.find((b) => b.id === mod.bookId);
    if (!book) continue;
    const cov = mod.coverage || { chapters: mod.coverageRefs || [], sections: [] };
    const chapterKeys = new Set(cov.chapters.map(String));
    const sectionKeys = new Set((cov.sections || []).map(String));
    const matchesNode = (node, keys) => (node.number != null && keys.has(String(node.number))) || keys.has(node.title);
    const covered = new Set();
    // Chapters may live at depth 1 (most books) or depth 2 under a Part (Nielsen & Chuang, Hamill).
    // They are matched by TOC number, or by exact title for works whose chapters are unnumbered.
    const topChapters = [];
    walkNodes(book.toc, (node) => {
      if (matchesNode(node, chapterKeys) && (node.children?.length > 0 || node.depth === 1)) {
        topChapters.push(node);
      }
    });
    for (const ch of topChapters) {
      covered.add(ch.id);
      ch.moduleId = mod.id;
      walkNodes(ch.children || [], (node) => {
        if (sectionKeys.size === 0 || matchesNode(node, sectionKeys)) {
          covered.add(node.id);
          node.moduleId = mod.id;
        }
      });
    }
    mod.coveredNodeIds = [...covered];
    if (!book.implementedModules.includes(mod.id)) book.implementedModules.push(mod.id);
    book.coverageStats.coveredNodes += covered.size;
    book.coverageStats.coveredTopLevel += book.toc.filter((n) => n.moduleId === mod.id).length;

    // Narration summary
    const narrationPath = path.join(BOOKS_DIR, book.id, 'narration', `${mod.narrationId || mod.id}.json`);
    let narration = null;
    if (exists(narrationPath)) {
      const n = readJson(narrationPath);
      const words = n.segments.reduce((s, seg) => s + String(seg.text || '').split(/\s+/).filter(Boolean).length, 0);
      narration = {
        lectureId: n.lectureId,
        segments: n.segments.length,
        words,
        estimatedMinutes: estimateSpeakingMinutes(words),
        tracks: [...new Set(n.segments.map((s) => s.track))],
        hasScript: true,
      };
    }
    mod.narration = narration || undefined;

    // Audio availability
    const lectureId = mod.narrationId || mod.id;
    const mp3 = path.join(PUBLIC_AUDIO, book.id, `${lectureId}.mp3`);
    const stamps = path.join(PUBLIC_AUDIO, book.id, `${lectureId}.json`);
    if (exists(mp3) && exists(stamps)) {
      const ts = readJson(stamps);
      mod.audio = {
        available: true,
        provider: ts.provider || 'piper',
        duration: ts.duration,
        timestamps: ts,
        mp3Url: `/audio/${book.id}/${lectureId}.mp3`,
      };
    } else {
      mod.audio = { available: false };
    }
  }

  // Book status
  for (const book of books) {
    const mods = modules.filter((m) => m.bookId === book.id);
    const totalCovered = book.coverageStats?.coveredNodes || 0;
    const totalNodes = book.stats.totalNodes;
    if (mods.length === 0) book.status = 'not-started';
    else if (totalCovered >= totalNodes && mods.every((m) => m.status === 'complete')) book.status = 'complete';
    else book.status = 'in-progress';
    writeJson(path.join(BOOKS_DIR, book.id, 'manifest.json'), book);
  }

  const library = { generatedAt: now, books, modules };
  writeJson(path.join(GENERATED_DIR, 'library.json'), library);
  writeJson(path.join(GENERATED_DIR, 'search-index.json'), buildSearchIndex(books, modules));

  // Content progress report
  const stages = ['not-started', 'drafted', 'implemented', 'mathematically-reviewed', 'browser-tested', 'complete'];
  const progress = {
    schemaVersion: 1,
    generatedAt: now,
    note: 'Generated by scripts/sync_progress.mjs. Status is advanced only on evidence: reviewed maths, executed browser tests, and (for audiobook completion) generated audio.',
    stageDefinitions: {
      'not-started': 'Catalogued from the source table of contents only; no explanation written.',
      drafted: 'A full explanation draft exists; widgets and tests may still be missing.',
      implemented: 'Explanation, interactive widgets, exercises and narration script are present and build.',
      'mathematically-reviewed': 'Every formula and numerical claim reviewed; relevant engine tests pass.',
      'browser-tested': 'Rendered and exercised in a real browser with no console or widget errors.',
      complete: 'All previous stages plus generated lecture audio and final coverage verification.',
    },
    totals: {
      books: books.length,
      booksWithContent: books.filter((b) => b.implementedModules.length > 0).length,
      tocNodes: books.reduce((s, b) => s + b.stats.totalNodes, 0),
      coveredTocNodes: books.reduce((s, b) => s + (b.coverageStats?.coveredNodes || 0), 0),
      modules: modules.length,
      narrationLectures: modules.filter((m) => m.narration?.hasScript).length,
      audioLecturesGenerated: modules.filter((m) => m.audio?.available).length,
      totalNarrationWords: modules.reduce((s, m) => s + (m.narration?.words || 0), 0),
      totalAudioMinutes: Math.round(modules.reduce((s, m) => s + (m.audio?.duration || 0), 0) / 6) / 10,
    },
    books: books.map((b) => ({
      id: b.id,
      code: b.code,
      title: b.title,
      author: b.author,
      group: b.group,
      status: b.status,
      pages: b.stats.pages,
      tocNodes: b.stats.totalNodes,
      coveredTocNodes: b.coverageStats?.coveredNodes || 0,
      modules: modules.filter((m) => m.bookId === b.id).map((m) => ({
        id: m.id,
        title: m.title,
        status: m.status,
        coverage: m.coverage,
        coveredTocNodes: m.coveredNodeIds.length,
        widgets: m.widgets,
        narration: m.narration || null,
        audio: m.audio?.available ? { available: true, duration: m.audio.duration, provider: m.audio.provider } : { available: false },
      })),
    })),
    statusCounts: Object.fromEntries(stages.map((s) => [s, modules.filter((m) => m.status === s).length])),
  };
  writeJson(path.join(ROOT, 'CONTENT_PROGRESS.json'), progress);

  const total = progress.totals;
  console.log(`[sync] ${total.books} books, ${total.modules} implemented modules, ${total.coveredTocNodes}/${total.tocNodes} TOC nodes covered`);
  console.log(`[sync] narration: ${total.narrationLectures} scripts (~${total.totalNarrationWords} words); audio: ${total.audioLecturesGenerated} lectures (${total.totalAudioMinutes} min)`);
  return { library, progress };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  sync();
}
