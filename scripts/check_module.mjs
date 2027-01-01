#!/usr/bin/env node
/**
 * Static integrity checker for one chapter module.
 *
 * Usage: node scripts/check_module.mjs <bookId> <moduleId> [--json]
 *
 * Checks the same metadata, MDX, widget and narration invariants as
 * tests/engine/content.test.ts plus the reading E2E structural requirements,
 * and verifies that the module's coverage maps to at least one real TOC node.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const [, , bookId, moduleId] = process.argv;
if (!bookId || !moduleId) {
  console.error('Usage: node scripts/check_module.mjs <bookId> <moduleId>');
  process.exit(2);
}
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const bookDir = path.join(ROOT, 'src/content/books', bookId);
const metaPath = path.join(bookDir, 'chapters', `${moduleId}.meta.json`);
const mdxPath = path.join(bookDir, 'chapters', `${moduleId}.mdx`);
const narrationPath = path.join(bookDir, 'narration', `${moduleId}.json`);
const errors = [];
const err = (m) => errors.push(m);
const warn = (m) => errors.push(`WARN: ${m}`);

if (!fs.existsSync(metaPath)) err(`missing meta ${metaPath}`);
if (!fs.existsSync(mdxPath)) err(`missing mdx ${mdxPath}`);
if (!fs.existsSync(narrationPath)) err(`missing narration ${narrationPath}`);

let meta = null;
let mdx = '';
let narration = null;
if (fs.existsSync(metaPath)) {
  try { meta = readJson(metaPath); } catch (e) { err(`meta is not valid JSON: ${e.message}`); }
}
if (fs.existsSync(mdxPath)) mdx = fs.readFileSync(mdxPath, 'utf8');
if (fs.existsSync(narrationPath)) {
  try { narration = readJson(narrationPath); } catch (e) { err(`narration is not valid JSON: ${e.message}`); }
}

if (meta) {
  for (const k of ['id', 'bookId', 'title', 'subtitle', 'chapterLabel', 'pageRefs', 'estimatedMinutes', 'difficulty', 'coverage', 'prerequisites', 'concepts', 'objectives', 'definitions', 'keyEquations', 'researchConnections', 'widgets', 'narrationId', 'status']) {
    if (meta[k] === undefined || meta[k] === null || meta[k] === '') err(`meta.${k} missing`);
  }
  if (meta.id !== moduleId) err(`meta.id (${meta.id}) must equal ${moduleId}`);
  if (meta.bookId !== bookId) err(`meta.bookId (${meta.bookId}) must equal ${bookId}`);
  if ((meta.title ?? '').length <= 5) err('meta.title too short');
  if ((meta.subtitle ?? '').length <= 10) err('meta.subtitle too short');
  if ((meta.pageRefs ?? '').length <= 3) err('meta.pageRefs too short');
  if (!(meta.estimatedMinutes >= 20)) err('meta.estimatedMinutes must be >= 20');
  if (!Array.isArray(meta.prerequisites) || meta.prerequisites.length < 2) err('meta.prerequisites must have >= 2 entries');
  if (!Array.isArray(meta.concepts) || meta.concepts.length < 4) err('meta.concepts must have >= 4 entries');
  if (!Array.isArray(meta.objectives) || meta.objectives.length < 4) err('meta.objectives must have >= 4 entries');
  if (!Array.isArray(meta.definitions) || meta.definitions.length < 4) err('meta.definitions must have >= 4 entries');
  if (!Array.isArray(meta.keyEquations) || meta.keyEquations.length < 4) err('meta.keyEquations must have >= 4 entries');
  if (!Array.isArray(meta.researchConnections) || meta.researchConnections.length < 1) err('meta.researchConnections must have >= 1 entry');
  if (!Array.isArray(meta.widgets) || meta.widgets.length < 2) err('meta.widgets must have >= 2 entries');
  if (!['implemented', 'mathematically-reviewed', 'browser-tested', 'complete'].includes(meta.status)) err(`meta.status invalid: ${meta.status}`);
  for (const c of meta.concepts ?? []) {
    if (!c.id || !c.label || !c.description) err('each meta.concepts entry needs id, label, description');
  }
  for (const d of meta.definitions ?? []) {
    if (!d.term || !d.meaning) err('each meta.definitions entry needs term and meaning');
  }
  for (const q of meta.keyEquations ?? []) {
    if (!q.label || !q.latex) err('each meta.keyEquations entry needs label and latex');
  }

  // coverage simulation (mirrors scripts/sync_progress.mjs)
  const manifestPath = path.join(bookDir, 'manifest.json');
  if (fs.existsSync(manifestPath)) {
    const manifest = readJson(manifestPath);
    const cov = meta.coverage ?? { chapters: [], sections: [] };
    const chapterKeys = new Set((cov.chapters ?? []).map(String));
    const sectionKeys = new Set((cov.sections ?? []).map(String));
    const matches = (node, keys) => (node.number != null && keys.has(String(node.number))) || keys.has(node.title);
    const walk = (nodes, fn) => { for (const n of nodes ?? []) { fn(n); walk(n.children, fn); } };
    const topChapters = [];
    walk(manifest.toc, (node) => {
      if (matches(node, chapterKeys) && ((node.children?.length ?? 0) > 0 || node.depth === 1)) topChapters.push(node);
    });
    let covered = 0;
    const coveredIds = [];
    for (const ch of topChapters) {
      covered += 1;
      coveredIds.push(ch.id);
      walk(ch.children, (node) => {
        if (sectionKeys.size === 0 || matches(node, sectionKeys)) { covered += 1; coveredIds.push(node.id); }
      });
    }
    if (topChapters.length === 0) err(`coverage does not match any chapter node: ${JSON.stringify(cov)}`);
    else if (covered === 0) err('coverage matched no nodes');
    if (process.argv.includes('--json')) console.log(JSON.stringify({ bookId, moduleId, coverage: cov, matchedTop: topChapters.map((n) => ({ id: n.id, number: n.number, title: n.title })), covered, coveredIds }));
  }
}

if (mdx) {
  const required = ['Definition', 'Why', 'Derivation', 'WorkedExample', 'Counterexample', 'Misconception', 'Synthesis', 'Intuition', 'Rigor', 'Research', 'Exercise', 'PrereqNote'];
  for (const tag of required) {
    if (!new RegExp(`<${tag}\\b`).test(mdx)) err(`MDX missing <${tag}>`);
  }
  if (!/^export const /m.test(mdx)) err('MDX needs an `export const` steps array');
  if (!/steps=\{\w+\}/.test(mdx)) err('MDX needs steps={...} on <Derivation>');
  if (/lorem ipsum|TODO|TBD|placeholder chapter|coming soon/i.test(mdx)) err('MDX contains banned placeholder text');
  if (/trivial to show|clearly,|obviously,/i.test(mdx)) err('MDX contains banned filler phrase');
  if (meta) {
    for (const w of meta.widgets ?? []) {
      if (!mdx.includes(w)) err(`meta widget ${w} not used in MDX`);
    }
  }
  const builtInWidgets = ['ActionExplorer', 'VariationalExplorer', 'MultivariableExplorer', 'AerodynamicsExplorer', 'NormalShockLab', 'LorentzExplorer', 'EnergyLab', 'VectorFieldExplorer', 'DoubleSlitExplorer', 'LandauerExplorer', 'ReversibleGateLab', 'EquivalencePrincipleLab', 'WavefunctionExplorer', 'BlochSphere3D', 'QuantumCircuitLab', 'CorrespondenceExplorer', 'VectorExplorer', 'MatrixTransformer', 'CalculatorWorkbench', 'DistributionExplorer', 'BayesExplorer', 'GradientDescentLab'];
  const names = builtInWidgets.concat(meta?.widgets ?? []);
  if (names.filter((w) => new RegExp(`<${w}\\b`).test(mdx)).length < 1) err('MDX uses no interactive widget from built-ins or meta.widgets');
  const exercises = [...mdx.matchAll(/<Exercise\b[\s\S]*?>/g)];
  if (exercises.length < 3) err(`MDX needs >= 3 <Exercise> blocks (found ${exercises.length})`);
  const ids = [...mdx.matchAll(/<Exercise\b[\s\S]*?\bid="([^"]+)"/g)].map((m) => m[1]);
  if (new Set(ids).size !== ids.length) err('duplicate exercise ids in MDX');
  if (ids.length < 3) err('each Exercise needs an id');
  if ((mdx.match(/hints=\{\[/g) ?? []).length < 3) err('at least 3 exercises need hints={[...]}');
  if ((mdx.match(/solution=\{/g) ?? []).length < 3) err('at least 3 exercises need solution={...}');
  if ((mdx.match(/difficulty=\{?[123]\}?/g) ?? []).length < 3) err('at least 3 exercises need difficulty');
  if ((mdx.match(/<WhyLevel\b/g) ?? []).length < 4) err('needs >= 4 <WhyLevel>');
  if ((mdx.match(/^##\s+/gm) ?? []).length < 4) err('needs >= 4 level-2 (##) headings');
  const h2 = (mdx.match(/^##\s+/gm) ?? []).length;
  if (h2 < 4) err(`reading E2E needs >= 4 <h2> sections (found ${h2})`);
  if ((mdx.match(/<WorkedExample\b/g) ?? []).length < 1) err('needs a <WorkedExample>');
  if (!/<Step\b/.test(mdx)) err('WorkedExample should use at least one <Step>');
  const ieqCount = (mdx.match(/<InteractiveEquation\b/g) ?? []).length;
  const widgetsCount = builtInWidgets.filter((w) => new RegExp(`<${w}\\b`).test(mdx)).length;
  if (ieqCount + widgetsCount < 2) err('aim for two live computed widgets (InteractiveEquation and/or a built-in explorer)');
  const whyCount = (mdx.match(/<Why\b/g) ?? []).length;
  if (ieqCount + widgetsCount + whyCount + (mdx.match(/<Derivation\b/g) ?? []).length < 4) err('needs >= 4 interactive blocks for the reading E2E');
  if (/<a\s+href=/.test(mdx)) warn('use <Link> instead of raw <a href> in MDX');
  if (/\$\$[^\n]*\$\$/.test(mdx)) warn('single-line $$...$$ inside JSX can break MDX; prefer multi-line display math or inline $...$');
}

if (narration) {
  for (const k of ['lectureId', 'bookId', 'chapterId', 'title', 'segments', 'voice', 'voiceSettings']) {
    if (!narration[k]) err(`narration missing ${k}`);
  }
  if (narration.lectureId !== moduleId) err(`narration.lectureId should equal ${moduleId}`);
  if (narration.bookId !== bookId) err(`narration.bookId should equal ${bookId}`);
  if (narration.chapterId !== moduleId) err(`narration.chapterId should equal ${moduleId}`);
  const segs = narration.segments ?? [];
  if (segs.length < 8) err(`narration needs >= 8 segments (found ${segs.length})`);
  const allowed = new Set(['opening', 'intuition', 'rigor', 'example', 'misconception', 'research', 'recall', 'synthesis', 'revision']);
  const ids = new Set();
  const tracks = new Set();
  let words = 0, recallQ = 0, controls = 0, equations = 0, widgetSegs = 0;
  for (const s of segs) {
    if (!s.id || !s.title || !s.track || !s.text) err('each narration segment needs id, title, track, text');
    if (ids.has(s.id)) err(`duplicate narration segment id ${s.id}`);
    ids.add(s.id);
    if (!allowed.has(s.track)) err(`invalid narration track ${s.track}`);
    tracks.add(s.track);
    if (!(s.title.length > 4)) err(`segment ${s.id} title too short`);
    const minLen = s.track === 'recall' && s.recall ? 40 : 80;
    if ((s.text ?? '').length <= minLen) err(`segment ${s.id} text too short (min ${minLen})`);
    words += String(s.text ?? '').trim().split(/\s+/).filter(Boolean).length;
    if (/\$|\\[a-zA-Z]{2,}|\^\{|_\{/.test(s.text ?? '')) err(`segment ${s.id} spoken text contains raw LaTeX`);
    if (s.track === 'recall' && s.recall) {
      recallQ += 1;
      if (!(s.recall.question?.length > 20)) err(`segment ${s.id} recall.question too short`);
      if (!(s.recall.answer?.length > 40)) err(`segment ${s.id} recall.answer too short`);
    }
    if (s.controls) controls += 1;
    if (s.equation) equations += 1;
    if (s.widget) widgetSegs += 1;
  }
  if (words < 1000) err(`narration needs >= 1000 words (found ${words})`);
  for (const tr of ['opening', 'intuition', 'rigor', 'example', 'research', 'recall', 'synthesis']) {
    if (!tracks.has(tr)) err(`narration missing track ${tr}`);
  }
  if (recallQ < 2) err(`narration needs >= 2 recall Q/A segments (found ${recallQ})`);
  if (controls < 3) err(`narration needs >= 3 segments with controls (found ${controls})`);
  if (equations < 3) err(`narration needs >= 3 segments with equation (found ${equations})`);
  if (widgetSegs < 1) err(`narration needs >= 1 segment with widget (found ${widgetSegs})`);
}

if (errors.length) {
  console.error(`FAIL ${bookId}/${moduleId}:`);
  for (const e of errors) console.error(' - ' + e);
  process.exit(1);
}
console.log(`OK ${bookId}/${moduleId}`);
