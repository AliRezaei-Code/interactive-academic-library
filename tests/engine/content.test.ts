import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const readJson = (p: string) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const library = readJson('src/content/generated/library.json');
const curriculum = readJson('CURRICULUM_MANIFEST.json');
const concepts: { id: string; label: string; prerequisites: string[]; link?: string | null }[] = readJson('src/content/concepts.json');

const REQUIRED_TAGS = ['Definition', 'Why', 'Derivation', 'WorkedExample', 'Counterexample', 'Misconception', 'Synthesis', 'Intuition', 'Rigor', 'Research', 'Exercise', 'PrereqNote'];
const TRACKS = new Set(['opening', 'intuition', 'rigor', 'example', 'misconception', 'research', 'recall', 'synthesis', 'revision']);

describe('curriculum manifests', () => {
  it('catalogues all 75 works with non-empty TOCs', () => {
    expect(curriculum.bookCount).toBe(75);
    expect(library.books).toHaveLength(75);
    for (const book of library.books) {
      expect(book.toc.length).toBeGreaterThan(0);
      expect(book.stats.totalNodes).toBeGreaterThan(0);
      expect(book.stats.totalNodes).toBe(book.toc.reduce((s: number, n: { children?: unknown[] }) => s + 1, 0) + countDescendants(book.toc));
      const dir = path.join(ROOT, 'src/content/books', book.id, 'manifest.json');
      expect(fs.existsSync(dir)).toBe(true);
    }
    expect(curriculum.totals.nodes).toBe(7342);
    expect(curriculum.totals.pages).toBe(41928);
  });

  it('has 120 implemented modules mapped to real TOC nodes', () => {
    expect(library.modules).toHaveLength(120);
    const implementedBooks = new Set(library.modules.map((m: { bookId: string }) => m.bookId));
    expect(implementedBooks.size).toBe(75);
    for (const mod of library.modules) {
      expect(mod.coveredNodeIds.length).toBeGreaterThan(0);
      const book = library.books.find((b: { id: string }) => b.id === mod.bookId);
      expect(book).toBeTruthy();
      expect(book.implementedModules).toContain(mod.id);
      // A book is complete only when every TOC node is covered and every module is complete.
      const bookModules = library.modules.filter((m: { bookId: string }) => m.bookId === book.id);
      const allBookModulesComplete = bookModules.every((m: { status: string }) => m.status === 'complete');
      if (book.coverageStats.coveredNodes >= book.stats.totalNodes && allBookModulesComplete) expect(book.status).toBe('complete');
      else expect(book.status).toBe('in-progress');
    }
    // Honesty: no partially covered book may be marked complete.
    for (const b of library.books) {
      if (b.status === 'complete') expect(b.coverageStats.coveredNodes).toBeGreaterThanOrEqual(b.stats.totalNodes);
    }
    expect(library.books.filter((b: { status: string }) => b.status === 'complete').map((b: { id: string }) => b.id)).toEqual(['avicenna-infinity', 'calkin-solutions', 'griffiths-qm-solutions']);
  });
});

function countDescendants(nodes: { children?: unknown[] }[]): number {
  let total = 0;
  for (const n of nodes) {
    const children = (n.children ?? []) as { children?: unknown[] }[];
    total += children.length + countDescendants(children);
  }
  return total;
}

describe('chapter metadata and MDX', () => {
  it('every module has the required metadata, narration and deep chapter sections', () => {
    const exerciseIds = new Set<string>();
    const builtInWidgets = ['ActionExplorer', 'VariationalExplorer', 'MultivariableExplorer', 'AerodynamicsExplorer', 'NormalShockLab', 'LorentzExplorer', 'EnergyLab', 'VectorFieldExplorer', 'DoubleSlitExplorer', 'LandauerExplorer', 'ReversibleGateLab', 'EquivalencePrincipleLab', 'WavefunctionExplorer', 'BlochSphere3D', 'QuantumCircuitLab', 'CorrespondenceExplorer', 'VectorExplorer', 'MatrixTransformer', 'CalculatorWorkbench', 'DistributionExplorer', 'BayesExplorer', 'GradientDescentLab'];
    for (const mod of library.modules) {
      // meta completeness
      expect(mod.title.length).toBeGreaterThan(5);
      expect(mod.subtitle.length).toBeGreaterThan(10);
      expect(mod.pageRefs.length).toBeGreaterThan(3);
      expect(mod.estimatedMinutes).toBeGreaterThanOrEqual(20);
      expect(mod.prerequisites.length).toBeGreaterThanOrEqual(2);
      expect(mod.concepts.length).toBeGreaterThanOrEqual(4);
      expect(mod.objectives.length).toBeGreaterThanOrEqual(4);
      expect(mod.definitions.length).toBeGreaterThanOrEqual(4);
      expect(mod.keyEquations.length).toBeGreaterThanOrEqual(4);
      expect(mod.researchConnections.length).toBeGreaterThanOrEqual(1);
      expect(mod.widgets.length).toBeGreaterThanOrEqual(2);
      expect(mod.narration).toBeTruthy();
      expect(['implemented', 'mathematically-reviewed', 'browser-tested', 'complete']).toContain(mod.status);

      const mdxPath = path.join(ROOT, 'src/content/books', mod.bookId, 'chapters', `${mod.id}.mdx`);
      expect(fs.existsSync(mdxPath)).toBe(true);
      const mdx = fs.readFileSync(mdxPath, 'utf8');
      // structure
      for (const tag of REQUIRED_TAGS) {
        expect(new RegExp(`<${tag}\\b`).test(mdx), `${mod.id} missing <${tag}>`).toBe(true);
      }
      expect(mdx).toMatch(/^export const /m);
      expect(mdx).toMatch(/steps=\{\w+\}/);
      // no placeholders / banned filler
      expect(mdx).not.toMatch(/lorem ipsum|TODO|TBD|placeholder chapter|coming soon/i);
      expect(mdx).not.toMatch(/trivial to show|clearly,|obviously,/i);
      // widget names mentioned in meta appear in the MDX
      for (const w of mod.widgets) {
        expect(mdx.includes(w), `${mod.id} meta widget ${w} not used in MDX`).toBe(true);
      }
      // at least one concrete chart/explorer widget and 3 exercises
      const explorerNames = builtInWidgets.concat(mod.widgets);
      const used = explorerNames.filter((w) => new RegExp(`<${w}\\b`).test(mdx));
      expect(used.length, `${mod.id} has no built-in interactive widget`).toBeGreaterThanOrEqual(1);
      const exercises = [...mdx.matchAll(/<Exercise\b[\s\S]*?>/g)];
      expect(exercises.length, `${mod.id} should have at least 3 exercises`).toBeGreaterThanOrEqual(3);
      const ids = [...mdx.matchAll(/<Exercise\b[\s\S]*?\bid="([^"]+)"/g)].map((m) => m[1]);
      expect(new Set(ids).size).toBe(ids.length);
      for (const id of ids) {
        expect(exerciseIds.has(id), `duplicate exercise id ${id}`).toBe(false);
        exerciseIds.add(id);
      }
      // Every exercise has hints, solution and difficulty
      const hintCount = (mdx.match(/hints=\{\[/g) ?? []).length;
      const solutionCount = (mdx.match(/solution=\{/g) ?? []).length;
      expect(hintCount).toBeGreaterThanOrEqual(3);
      expect(solutionCount).toBeGreaterThanOrEqual(3);
      // Why levels: 4 depth levels
      expect((mdx.match(/<WhyLevel\b/g) ?? []).length).toBeGreaterThanOrEqual(4);
    }
    expect(exerciseIds.size).toBe(466);
  });

  it('every narration script is complete, spoken-language, and has active recall + controls', () => {
    for (const mod of library.modules) {
      const p = path.join(ROOT, 'src/content/books', mod.bookId, 'narration', `${mod.narrationId ?? mod.id}.json`);
      expect(fs.existsSync(p)).toBe(true);
      const n = readJson(path.relative(ROOT, p));
      expect(n.segments.length).toBeGreaterThanOrEqual(8);
      const ids = new Set<string>();
      const tracks = new Set<string>();
      let recallQuestions = 0;
      let controls = 0;
      let equationSegments = 0;
      let widgetSegments = 0;
      let words = 0;
      for (const s of n.segments) {
        expect(ids.has(s.id)).toBe(false);
        ids.add(s.id);
        expect(TRACKS.has(s.track)).toBe(true);
        tracks.add(s.track);
        expect(s.title.length).toBeGreaterThan(4);
        // Recall question prompts may be concise; explanatory segments must be substantial.
        expect(s.text.length).toBeGreaterThan(s.track === 'recall' && s.recall ? 40 : 80);
        words += s.text.trim().split(/\s+/).length;
        expect(s.text).not.toMatch(/\$|\\[a-zA-Z]{2,}|\^\{|_\{/);
        if (s.track === 'recall' && s.recall) {
          recallQuestions += 1;
          expect(s.recall.question.length).toBeGreaterThan(20);
          expect(s.recall.answer.length).toBeGreaterThan(40);
        }
        if (s.controls) controls += 1;
        if (s.equation) equationSegments += 1;
        if (s.widget) widgetSegments += 1;
      }
      expect(words).toBeGreaterThanOrEqual(1000);
      expect(recallQuestions).toBeGreaterThanOrEqual(2);
      expect(controls).toBeGreaterThanOrEqual(3);
      expect(equationSegments).toBeGreaterThanOrEqual(3);
      expect(widgetSegments).toBeGreaterThanOrEqual(1);
      for (const requiredTrack of ['opening', 'intuition', 'rigor', 'example', 'research', 'recall', 'synthesis']) {
        expect(tracks.has(requiredTrack), `${mod.id} narration missing track ${requiredTrack}`).toBe(true);
      }
      expect(mod.narration.words).toBe(words);
    }
  });
});

describe('concept graph', () => {
  it('has a connected prerequisite graph with valid links', () => {
    expect(concepts.length).toBeGreaterThanOrEqual(50);
    const ids = new Set(concepts.map((c) => c.id));
    expect(ids.size).toBe(concepts.length);
    for (const c of concepts) {
      for (const p of c.prerequisites) expect(ids.has(p), `${c.id} has unknown prerequisite ${p}`).toBe(true);
      if (c.link) expect(c.link.startsWith('/')).toBe(true);
      expect(c.label.length).toBeGreaterThan(2);
    }
    const implemented = concepts.filter((c) => c.link && (c.link.startsWith('/read/') || c.link.startsWith('/lab')));
    expect(implemented.length).toBeGreaterThanOrEqual(40);
  });
});
