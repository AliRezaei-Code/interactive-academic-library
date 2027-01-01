# Theoria — Interactive Academic Library

**A reusable, offline-first platform for reading, manipulating and listening to university-level mathematics and physics.**

🔗 **Live site:** <https://alirezaei-code.github.io/interactive-academic-library/> · **Repository:** <https://github.com/AliRezaei-Code/interactive-academic-library>

Theoria turns a curated shelf of 75 classic and applied works into one research environment: original interactive chapters mapped to real tables of contents, live mathematical widgets that compute every number they show, three reading modes, a concept graph, graded exercises, and a full audiobook studio with synchronized transcripts and visuals.

> **Honest scope:** the engine, interactive learning UI and **120 implemented modules across all 75 catalogued works** build and pass the test suite. All of **Stewart Calculus** (18 TOC units / 179 nodes) and **Anderson's Fundamentals of Aerodynamics** (20 chapters + Appendices A–E, 25 modules) are fully linked to interactive chapters, with smart labs for multivariable calculus (`MultivariableExplorer`), aerodynamics (`AerodynamicsExplorer`: isentropic flow, normal shock, thin airfoil, boundary layer, standard atmosphere), a dedicated normal-shock lab (`NormalShockLab`: shock jump, moving shock tube, pitot probe and entropy admissibility), and the fully translated English **FPV Drone Tactics Handbook** (5 modules, 24/24 nodes). 14 modules are `complete`; the other 106 are `implemented` with original chapters, live computed widgets and exercises. **913 of 7,342 catalogued TOC sections (12.4%)** are mapped to chapters; 6,429 nodes — including 4,920 in Computation/Math/Physics — still show "catalogued, not yet written" and are being written in batches. See [`IMPLEMENTATION_STATUS.md`](IMPLEMENTATION_STATUS.md).

![Theoria home](docs/screenshots/01-home.png)

## Highlights

- **Read three ways** — *Complete* for the full treatment, *Intuition first* for physical pictures and analogies, *Rigor first* for definitions, derivations and proofs. Layer blocks (`Intuition`, `Rigor`, `Research`) collapse or expand without losing your scroll position.
- **High-contrast light and dark themes** — every text and visualization colour token clears WCAG AA contrast (4.5:1) in both themes, with stronger borders, larger body and widget type, clearer muted labels, and a dedicated contrast test in the test suite.
- **Manipulate real mathematics** — dedicated interactive visualizations built on a pure TypeScript math engine: least-action path deformer, Lorentz boost explorer, vector-field divergence/curl quadrature, double-slit electron detector, Landauer erasure cost + reversible gate lab, wave-function and uncertainty explorer, Three.js Bloch sphere, quantum circuit simulator (Bell/GHZ), Avicennan correspondence explorer, brachistochrone variational lab, the **`MultivariableExplorer` smart lab** (3-D vectors/cross product, space-curve curvature and torsion, gradient/directional-derivative heat map, double-integral Riemann partitions), the **`AerodynamicsExplorer` smart lab** (isentropic flow, normal-shock jumps, thin-airfoil lift, laminar/turbulent boundary layers, standard atmosphere), and the **`NormalShockLab` smart lab** (stationary shock cross-section and property bars, moving shock tube, supersonic pitot probe comparison, entropy-admissibility plot), plus interactive equation sliders with live readouts on every chapter.
- **Dismiss the player and zoom the graph** — the persistent audiobook bar now has a close button that stops playback, saves the current position, and can be reopened from any lecture or audiobook card; the concept graph has +/−/reset zoom controls, wheel zoom, and drag-to-pan.
- **Learn actively** — 466 exercises with hints, worked solutions, wrong-answer diagnostics and local mastery tracking; interactive equations with symbol glossaries; derivation players with revealed steps; "why" ladders; misconception/counterexample boxes; a JavaScript notebook (and optional lazy Python/Pyodide lab).
- **Listen like a course** — 120 dedicated lecture scripts (not text read aloud; 289,451 words), 14 generated MP3 lectures (3 h 5 min) plus 106 browser-voice lectures, a persistent global player, six listening modes, active-recall pauses, synchronized transcript-to-visual pinning, sleep timer, queue, bookmarks and Media Session support.
- **Works offline, no keys** — static HashRouter build, no backend required. An optional server-side AI tutor proxy supports DeepSeek or any OpenAI-compatible API without ever exposing keys to the browser.
- **Honest progress** — generated coverage manifests, evidence-gated module statuses, 45 unit/content tests and 33 real-browser integration tests.

| Reader with live widget | Lecture page with player + synchronized visual |
|---|---|
| ![Reader](docs/screenshots/04-reader-widget.png) | ![Lecture](docs/screenshots/09-lecture-page.png) |
| **Dark theme & quantum circuit lab** | **Concept graph** |
| ![Dark](docs/screenshots/07-reader-dark-quantum-lab.png) | ![Graph](docs/screenshots/10-concept-graph.png) |

More real captures (13 in total) are in [`docs/screenshots/`](docs/screenshots/).

## Quick start

Requirements: Node.js 20+ (22 recommended) and npm. Python 3.9+ is needed only for narration validation / audio generation.

```bash
npm install
npm run dev            # http://127.0.0.1:5173
```

Production build and local preview:

```bash
npm run build          # sync progress + TypeScript check + Vite build -> dist/
npm run preview        # http://127.0.0.1:4173
```

Everything except the optional AI tutor runs locally with no environment variables. Copy `.env.example` to `.env` only if you want the tutor or alternative TTS providers.

## What is inside

| Route | Purpose |
|---|---|
| `/#/` | Library home: featured reference chapters, shelves for all 75 works, progress and stats |
| `/#/book/:bookId` | Book overview: coverage, implemented modules, searchable full TOC with honest status per entry |
| `/#/read/:bookId/:chapterId` | MDX chapter reader with modes, objectives, outline, definitions, notes, bookmarks, exercises |
| `/#/audiobook` | Lecture library with filters, queueing, download and per-lecture listening modes |
| `/#/lecture/:bookId/:lectureId` | Dedicated lecture room: player, transcript, contextual controls, synchronized visual, audio-only view |
| `/#/graph` | Interactive prerequisite graph of 57 concepts with domain filters and chapter links |
| `/#/lab` | Six general labs: Vector explorer, Matrix transformer, Calculator workbench, Distributions, Bayes, Gradient descent |
| `/#/bookmarks` | Saved timestamps, chapter bookmarks, notes and reading progress |

Global shortcuts: `⌘/Ctrl+K` opens the search palette (`Esc` closes overlays); once a lecture is loaded, `Space` toggles play/pause (skipping an active recall pause) and `←`/`→` seek back/forward 15 s, except while typing in an input.

## The shelf and coverage

75 catalogued works across eight shelves:

- **Physics** — Feynman *Lectures on Physics* Vols I–III, *Lectures on Gravitation*; Griffiths *Introduction to Electrodynamics* 4e; Griffiths & Schroeter *Introduction to Quantum Mechanics* and the solutions manual; Landau & Lifshitz *Course of Theoretical Physics* Vols 1–10.
- **Computation** — Feynman *Lectures on Computation*; Nielsen & Chuang *Quantum Computation and Quantum Information*; Hennessy & Patterson *Computer Architecture* (5th ed.); Stokes *Inside the Machine*; Cormen et al. *Introduction to Algorithms* (4th ed.); Edmonds *How to Think about Algorithms*; Stevens *TCP/IP Illustrated, Vol. 1*; Bishop *Pattern Recognition and Machine Learning*; Shalev-Shwartz & Ben-David *Understanding Machine Learning*; Rasmussen & Williams *Gaussian Processes for Machine Learning*; Skansi *Introduction to Deep Learning*; Zai & Brown *Deep Reinforcement Learning in Action*; Ligh et al. *The Art of Memory Forensics*; Hadnagy *Social Engineering*; Seacord *Secure Coding in C and C++* (Chapter 2 excerpt).
- **Mathematics & Philosophy** — Stewart, Clegg & Watson *Calculus: Early Transcendentals* (**all 18 TOC units implemented**: Preview, Chapters 1–16 including Vectors, Vector Functions, Partial Derivatives, Multiple Integrals and Vector Calculus, and Appendixes — with `MultivariableExplorer`, `GradientDescentLab`, `VectorFieldExplorer` and `CalculatorWorkbench` smart labs); Tourlakis *Mathematical Logic*; Jackson *Social and Economic Networks*; Avicenna *On Mathematical Infinity* (Zarepour translation).
- **Philosophy** — Hegel's *Collected Works*; Heidegger's *Nietzsche I & II*, *What Is Called Thinking?*, *The Question Concerning Technology*, and the Loyola Heidegger Collection finding aid; Deleuze & Guattari *A Thousand Plateaus*; CCRU *Writings 1997–2003*; Lévi *Transcendental Magic*; Girard *Evolution and Conversion*; Jeffrey's review essay on Girard; Avicenna *On Theology* (Arberry); Afnan *Avicenna: His Life and Works*; Caminada's thesis on Avicenna's *Categories*; Avicenna *The Physics of the Healing*; Gruner's translation of the *Canon of Medicine*; *Introduction to Memeticism*.
- **Engineering** — Anderson *Fundamentals of Aerodynamics* (5th ed.; **all 20 chapters and Appendices A–E implemented**, 25 modules, 326/330 nodes linked — the four remaining nodes are non-linkable Part headings); Lynch *An Introduction to RF Stealth*; Salih (ed.) *Fourier Transform: Signal Processing and Physical Sciences*; Unpingco *Python for Signal Processing*; the Series I milling machines service manual (M-450); AFRL's *Generic Hypersonic Vehicles for Conceptual Design Analyses*.
- **History** — *The Cambridge History of Iran*, Volumes 1, 2, 3(1), 4, 6 and 7 (Volume 5 was not supplied).
- **Life Sciences** — Vernadsky *The Biosphere* and *The Biosphere and the Noösphere*.
- **Professional Reading** — Canadian Army *Counter-Insurgency Operations* and *Land Operations*; *Canadian Armed Forces Arctic Operations, 1941–2015*; MCWP 3-40.5 and FM 3-36 *Electronic Warfare*; the Russian FPV drone tactics handbook; *How to Succeed in MrBeast Production*.

The 14 original reference modules — each with a generated MP3 lecture — are:

| Work | Module written | TOC nodes covered | Featured widget(s) | Lecture |
|---|---|---:|---|---|
| Landau & Lifshitz, *Mechanics* | The Principle of Least Action | 6 | ActionExplorer | 16.8 min |
| Landau & Lifshitz, *Classical Theory of Fields* | Spacetime Interval | 5 | LorentzExplorer | 12.2 min |
| Feynman Lectures Vol. I | Conservation of Energy | 5 | EnergyLab | 8.5 min |
| Feynman Lectures Vol. II | Differential Calculus of Vector Fields | 9 | VectorFieldExplorer, CodePlayground | 11.0 min |
| Feynman Lectures Vol. III | Quantum Behavior | 9 | DoubleSlitExplorer | 11.2 min |
| Feynman Lectures on Computation | Reversible Computation | 6 | LandauerExplorer, ReversibleGateLab | 10.9 min |
| Feynman Lectures on Gravitation | The Principle of Equivalence | 8 | EquivalencePrincipleLab | 10.3 min |
| Griffiths, *Electrodynamics* | Vector Analysis | 4 | VectorFieldExplorer, CalculatorWorkbench | 10.5 min |
| Griffiths, *Quantum Mechanics* | The Wave Function | 7 | WavefunctionExplorer | 11.8 min |
| Nielsen & Chuang | Quantum Circuits | 6 | BlochSphere3D, QuantumCircuitLab | 14.3 min |
| Avicenna, *On Mathematical Infinity* | The Mapping Argument | 10 | CorrespondenceExplorer | 12.4 min |
| Hamill, *Lagrangians and Hamiltonians* | The Calculus of Variations | 10 | VariationalExplorer | 11.3 min |
| Calkin, *Lagrangian and Hamiltonian Mechanics* solutions | Lagrangian and Hamiltonian Mechanics: A Solutions Companion | 20 | ActionExplorer, InteractiveEquation | 20.1 min |
| Griffiths, *Quantum Mechanics* solutions manual | Introduction to Quantum Mechanics: A Solutions Companion | 12 | WavefunctionExplorer, InteractiveEquation | 23.9 min |

Every catalogued work now has at least one implemented chapter. The 14 works listed above are `complete` (with generated MP3 audio); **106 further modules** are `implemented`: 60 covering one chapter each for the remaining 25 earlier works (eight Landau volumes, CanadaCOIN, LandOps and the fifteen philosophy/Avicenna works), 35 works added to Computation, Mathematics, Philosophy, Engineering, History, Life Sciences and Professional Reading, **17 new calculus chapters** making Stewart Calculus fully interactive (all 18 top-level units and 179 nodes linked), **25 aerodynamics chapters/appendices** making Anderson's *Fundamentals of Aerodynamics* fully interactive (20 chapters + Appendices A–E), and **4 new FPV handbook modules** completing the English translation of all 5 top-level units and all 24 TOC nodes (the existing tactics module now covers all 19 patterns). Each newer module has an original MDX chapter with derivations, worked examples, counterexamples, misconceptions, a four-level "why" ladder, live computed `InteractiveEquation` widgets, at least three exercises, and domain smart labs where they fit. Their audio is browser-voice only; no MP3 has been generated, so they are not marked complete. Three works are fully covered and complete (Avicenna's short article, Calkin's exercise manual, Griffiths' quantum mechanics solutions manual); Jeffrey's four-page review essay, Vernadsky's 1945 essay, Stewart Calculus, Anderson's Aerodynamics (the four Part headings are grouping rows) and the English FPV handbook are fully covered in chapters, but remain `in-progress` because their modules are `implemented` rather than `complete`. Across the whole shelf, 913 of 7,342 catalogued TOC nodes (12.4%) are mapped to chapters; all other entries remain navigable and show their honest "catalogued, not yet written" status.

Chapter content is **100% original** — explanations, examples, exercises and narration scripts were written for Theoria and aligned to each book's structure and page numbers. No copyrighted textbook prose is reproduced.

## The audiobook system

- **Dedicated listening scripts** in `src/content/books/<book>/narration/<lecture>.json`: 120 lectures, 1,765 segments, 289,451 words, structured as opening → intuition → rigor → worked example → misconception → research → active recall (question, pause, answer) → revision → synthesis. Spoken math uses words ("d omega equals …"), never raw LaTeX.
- **Resumable, cached synthesis**: each segment is hashed from its text, voice, speed and provider; changing one paragraph regenerates only that segment. `.audio-cache/` stores intermediate WAVs; `public/audio/<book>/<lecture>.{mp3,json}` are the committed outputs.
- **Providers**: Piper (default, local, free), optional Kokoro, optional OpenAI-compatible TTS, and browser SpeechSynthesis as a zero-asset fallback. See [`TTS_PROVIDER_GUIDE.md`](TTS_PROVIDER_GUIDE.md).
- **Quality gates**: `scripts/validate_audiobooks.py` decodes every MP3, verifies timestamps against the narration segments and the audio duration, checks gaps and loudness, and writes `AUDIOBOOK_MANIFEST.json`, `AUDIOBOOK_PROGRESS.json` and `AUDIO_QUALITY_REPORT.md`.
- **Current inventory**: 120 lectures · 1,765 segments · 289,451 words. **14 lectures have generated audio**: 185.05 min (3.08 h) · 63.54 MB at 48 kbps mono · −18.2 to −18.5 LUFS mean · 0 errors, 0 warnings. **106 lectures are narration-ready** (browser voice; ~1,930 min estimated). Per-lecture stats are in `AUDIO_QUALITY_REPORT.md`.

Read more in [`AUDIOBOOK_ARCHITECTURE.md`](AUDIOBOOK_ARCHITECTURE.md) and [`NARRATION_GUIDELINES.md`](NARRATION_GUIDELINES.md); human-readable script exports live in [`docs/narration-scripts/`](docs/narration-scripts/).

## Optional AI tutor

The core never calls a paid API. To enable the optional Socratic tutor panel:

```bash
DEEPSEEK_API_KEY=sk-... npm run tutor            # http://127.0.0.1:8787
# or
OPENAI_API_KEY=sk-... TUTOR_API_BASE=https://api.openai.com/v1 TUTOR_MODEL=gpt-4o-mini npm run tutor
```

Then run `npm run dev` — Vite proxies `/api` to the local tutor server. The browser only talks to `/api/tutor/status` and `/api/tutor`; keys stay on the server. The proxy binds to `127.0.0.1` by default and is not hardened for public exposure (add auth and rate limiting first). Without a key, the panel explains how to enable it.

## Adding a book or chapter

The reusable contract is: **content is data + MDX; the engine is shared.** A new chapter requires no app-code changes unless the mathematics needs a new widget.

1. Add extraction rules to `scripts/ingest_pdfs.py` (if new) and run `npm run ingest` → `manifest.json` under `src/content/books/<bookId>/`.
2. Create `chapters/<moduleId>.meta.json` with `coverage: { chapters, sections }` matching the book's TOC numbering, objectives, definitions, key equations and widget list.
3. Write `chapters/<moduleId>.mdx` using the MDX component registry (see [`COMPONENT_REGISTRY.md`](COMPONENT_REGISTRY.md) and [`CONTENT_GUIDELINES.md`](CONTENT_GUIDELINES.md)).
4. Write `narration/<lectureId>.json` and validate with `npm run narration:validate`.
5. Run `npm run sync`, `npm test`, `npm run build`, `npm run test:e2e`.
6. Generate and validate audio: `npm run audio:generate -- --lecture <bookId>/<lectureId>` and `npm run audio:validate`.
7. Only then advance status in the `.meta.json` (full workflow in [`AGENTS.md`](AGENTS.md)).

## Architecture at a glance

```
src/
  content/books/<bookId>/   manifest.json · chapters/*.mdx + *.meta.json · narration/*.json
  content/concepts.json     57-concept prerequisite graph
  content/generated/        library.json · search-index.json (generated)
  engine/mathematics/       pure-TS linear algebra, calculus, probability, complex, quantum
  engine/assessment/        answer validators (numeric, choice, matrix)
  engine/audio/ modes.ts    listening-mode segmentation + queue building
  components/               education blocks · visualizations · exercises · navigation · audiobook
  pages/                    Home · Book · Reader · Audiobook · Lecture · Graph · Lab · Bookmarks
  stores/                   Zustand persisted stores (library progress, audio player, UI)
  styles/                   hand-written design tokens + CSS (no UI framework)
scripts/                    ingest_pdfs · curated_tocs · sync_progress · tts_providers · generate_audio · generate_narration · validate_audiobooks · capture_screenshots
server/tutor-server.mjs     optional OpenAI-compatible proxy
tests/engine/               Vitest: 45 tests
tests/e2e/                  Playwright: 29 tests in real Chrome
public/audio/               generated MP3s + timestamp JSON
```

Stack: Vite 8, React 19, TypeScript 5.9, MDX 3 + KaTeX, Zustand 5, raw Three.js (Bloch sphere), d3-force (concept graph), mathjs (matrix workbench), Vitest, Playwright. Design decisions and rationale: [`ARCHITECTURE.md`](ARCHITECTURE.md).

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server on `127.0.0.1:5173` |
| `npm run build` | Sync generated data → `tsc --noEmit` → production bundle in `dist/` |
| `npm run preview` | Serve `dist/` on `127.0.0.1:4173` |
| `npm test` | 45 Vitest engine, contrast and content integrity tests |
| `npm run test:e2e` | 29 Playwright browser tests (uses system Chrome if found, otherwise bundled Chromium) |
| `npm run ingest` | Re-extract TOC manifests from the source PDFs |
| `npm run sync` | Rebuild `library.json`, `search-index.json`, `CONTENT_PROGRESS.json` |
| `npm run narration:validate` | Validate all narration scripts (`-- --export` also writes `docs/narration-scripts/`) |
| `npm run audio:generate -- --all` | Generate cached MP3s + timestamps with Piper (resumable) |
| `npm run audio:validate -- --require-all-audio` | Verify audio, write manifests + quality report |
| `npm run screenshots` | Capture `docs/screenshots/` from a running preview server |
| `npm run tutor` | Start optional AI tutor proxy (needs `.env` or exported key) |

### Continuous integration & deployment

- `.github/workflows/ci.yml` runs narration validation, unit/content tests, production build and Playwright tests on every push and pull request.
- `.github/workflows/pages.yml` builds with `BASE_PATH=/<repo>/` and deploys `dist/` to GitHub Pages on pushes to `main`. It is enabled on this repository, so the live site at <https://alirezaei-code.github.io/interactive-academic-library/> updates automatically. Hash routing means no SPA rewrite rules are needed.

## Testing & validation

- **45 Vitest tests** cover every mathematical function (exact values, edge cases, invalid inputs), content integrity (all 75 manifests, 120 modules mapped to real TOC nodes, three fully covered complete books, required chapter blocks, 466 unique exercises, narration schema, connected concept graph), and WCAG AA contrast for every text, visualization and on-accent token in both light and dark themes.
- **33 Playwright tests** in real Chrome drive every embedded widget and lab with assertions against independently known values — including the `MultivariableExplorer` vectors/curve/gradient/double-integral lab, the `AerodynamicsExplorer` isentropic/shock/airfoil/boundary/atmosphere lab, the `NormalShockLab` jump/moving-shock/pitot/entropy labs, concept-graph zoom controls, and closing/reopening the audiobook player — all 120 chapters for zero KaTeX/console/page errors, reading modes, exercises, notes/bookmarks persistence, command palette, concept graph, mobile layout, and the complete audiobook lifecycle (playback, seeking, speed, volume, queue, sleep timer, bookmarks, transcript sync, listening modes, contextual controls, visual pinning, recall pause, MP3 download).
- Full details, per-module math review and explicit caveats: [`MATHEMATICAL_VALIDATION.md`](MATHEMATICAL_VALIDATION.md).
- Audio: [`AUDIO_QUALITY_REPORT.md`](AUDIO_QUALITY_REPORT.md).

## Limitations

- **Not a finished 75-book textbook.** 120 modules, **913/7,342 TOC nodes (12.4%)**. Stewart Calculus (179/179 nodes), Anderson's *Fundamentals of Aerodynamics* (20 chapters + Appendices A–E, all chapter/Appendix rows linked) and the English FPV Drone Tactics Handbook (5 modules, 24/24 nodes) are fully interactive; three works are fully covered and `complete`. The 106 newer modules are `implemented` (structurally checked, rendered in Chrome, but not individually mathematically reviewed end to end and without generated MP3 audio). **6,429 nodes — including 4,920 in Computation/Math/Physics — are still catalogued and show explicit "catalogued, not yet written" panels; expanding those chapter-by-chapter is the active roadmap.**
- **Audio is synthetic and machine-validated**, not human-reviewed end to end. Piper `en_US-ryan-medium` is clear but noticeably TTS; spoken equation phrasing is worth spot-checking.
- **Numerical engine, not a proof assistant.** Widgets evaluate numerically at the given inputs and state their idealisations; unsupported inputs raise explanatory errors.
- **Python lab needs network on first use** (lazy Pyodide CDN). JavaScript notebooks run fully offline.
- **Accessibility** was verified by automated browser checks (roles, labels, keyboard, mobile overflow, both themes) rather than a formal WCAG audit.
- **Tutor proxy is for local/optional use** and has no built-in authentication.

## Documentation map

| Document | Contents |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Operating rules, commands, repo map, section-by-section authoring workflow, MDX pitfalls |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | System design, data flow, routing, state, engine boundaries, build pipeline |
| [`CONTENT_GUIDELINES.md`](CONTENT_GUIDELINES.md) | Originality rules, chapter structure, mode layers, exercise and source-alignment standards |
| [`COMPONENT_REGISTRY.md`](COMPONENT_REGISTRY.md) | Every MDX component, prop contract and recommended use |
| [`MATHEMATICAL_VALIDATION.md`](MATHEMATICAL_VALIDATION.md) | What is checked, exact verified values per module, caveats, review log |
| [`IMPLEMENTATION_STATUS.md`](IMPLEMENTATION_STATUS.md) | Honest feature/module status, evidence, roadmap |
| [`AUDIOBOOK_ARCHITECTURE.md`](AUDIOBOOK_ARCHITECTURE.md) · [`NARRATION_GUIDELINES.md`](NARRATION_GUIDELINES.md) · [`TTS_PROVIDER_GUIDE.md`](TTS_PROVIDER_GUIDE.md) | Lecture scripting, playback architecture, provider setup |
| [`CURRICULUM_MANIFEST.json`](CURRICULUM_MANIFEST.json) · [`CONTENT_PROGRESS.json`](CONTENT_PROGRESS.json) · [`AUDIOBOOK_MANIFEST.json`](AUDIOBOOK_MANIFEST.json) · [`AUDIO_QUALITY_REPORT.md`](AUDIO_QUALITY_REPORT.md) | Machine-readable manifests and reports |
| [`docs/narration-scripts/`](docs/narration-scripts/) · [`docs/screenshots/`](docs/screenshots/) | Readable lecture scripts and real browser screenshots |

## License and source material

No license has been chosen yet. Source PDFs were used only to extract structure (titles, section numbering, page counts) for alignment; they and any text within them remain the property of their respective rights holders. All Theoria explanations, widget code, exercise sets and narration scripts are original work.
