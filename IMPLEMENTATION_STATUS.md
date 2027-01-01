# Implementation Status

Last verified: **2027-01-01** · Build: passing · Tests: **45/45 Vitest + 33/33 Playwright** · Modules: **120 modules across 75/75 works** (14 `complete` with generated audio, 106 `implemented` narration-ready; Stewart Calculus 179/179 nodes, Anderson's *Fundamentals of Aerodynamics* 20 chapters + Appendices A–E, and the English FPV Drone Tactics Handbook 24/24 nodes fully linked) · Audio: **14 generated MP3s, 185.05 min, 0 errors, 0 warnings**

This file states plainly what is finished, what is partial, and what is not started. A status is only advanced when its evidence exists (see `AGENTS.md`). Generated numbers live in `CONTENT_PROGRESS.json`, `AUDIOBOOK_MANIFEST.json`, `AUDIOBOOK_PROGRESS.json` and `AUDIO_QUALITY_REPORT.md`; do not hand-edit those files.

## Status pipeline

`not-started → drafted → implemented → mathematically-reviewed → browser-tested → complete`

The generator (`scripts/sync_progress.mjs`) uses the module `.meta.json` status as the authored claim and attaches evidence counts (covered TOC nodes, narration segments/words, generated audio, exercises). `complete` requires: reviewed formulas, passing browser exercise of every widget, and validated generated audio for the lecture.

## Library coverage (honest totals)

| Metric | Value |
|---|---|
| Works catalogued | **75** (65 local works + 10 Landau & Lifshitz volumes via GitHub link; duplicate local copies folded into their canonical edition) |
| Extracted TOC nodes | **7,342** across **41,928** pages |
| Implemented modules (deep chapters) | **120** — every work has at least one; Stewart Calculus has all 18 TOC units / 179 nodes; Anderson Aerodynamics has 25 modules (20 chapters + Appendices A–E, 326/330 nodes — the four Part headings are non-linkable group rows); FPV Drone Tactics Handbook has 5 modules covering all 24 nodes |
| TOC nodes covered by implemented modules | **913 / 7,342 (12.4%)** |
| Works with no written module yet | **0** |
| Books fully covered | **3** complete (`avicenna-infinity` 10/10, `calkin-solutions` 20/20, `griffiths-qm-solutions` 12/12); `calculus-early-transcendentals` (179/179), `fundamentals-aerodynamics` (326/330, all chapters/Appendices), `fpv-drone-tactics-handbook` (24/24, all 19 patterns plus introduction/basics/countermeasures/conclusion), `jeffrey-girard-review` (1/1) and `vernadsky-biosphere-noosphere` (2/2) are fully covered in chapters but `in-progress` because their modules are `implemented` without generated audio |
| Books in progress | **72** (`in-progress`; 6,429 TOC nodes remain unlinked, including 4,920 in Computation/Math/Physics) |
| Books not started | **0** (`not-started`) |
| Module statuses | **14 `complete`** (with generated MP3s), **106 `implemented`** (chapter, exercises, live widgets, validated narration script, browser-voice audio only) |
| Concept graph | **57** concepts with prerequisite edges and chapter links |
| Exercises across modules | **466** (3–6 per chapter: numeric, multiple-choice, proof and additional numeric) |
| Other authored blocks | 161 `<Derivation>` players, 121 `<Why>` ladders (484 depth levels), 153 `<WorkedExample>` (616 revealed steps), 555 `<Definition>`, 149 `<Intuition>`, 145 `<Rigor>`, 121 `<Research>`, 138 `<Misconception>`, 132 `<Counterexample>`, 120 `<Synthesis>`, 229 `<InteractiveEquation>`, 11 `<CodePlayground>` |

**This is a working reference library, not a finished 75-book textbook.** Every work has at least one implemented chapter, Stewart Calculus, Anderson's *Fundamentals of Aerodynamics* and the English FPV Drone Tactics Handbook are fully interactive, and 913 of 7,342 TOC nodes (12.4%) are covered. The remaining 6,429 nodes stay navigable and open an explicit "catalogued, not yet written" panel until their chapters are written.

### Shelves and implemented-module coverage

| Shelf | Works | Implemented modules | Notes |
|---|---:|---:|---|
| Physics | 19 | 19 | Original 14 reference modules + one new module each for Landau QM, Statistical Physics 1–2, Fluid Mechanics, Elasticity, Electrodynamics of Continua, Physical Kinetics and QED (all `implemented`) |
| Computation | 15 | 15 | Feynman Computation, Nielsen & Chuang, Computer Architecture, Inside the Machine, CLRS, How to Think about Algorithms, TCP/IP Illustrated, PRML, Understanding Machine Learning, GPML, Introduction to Deep Learning, Deep RL in Action, Art of Memory Forensics, Social Engineering, Secure Coding (Chapter 2 excerpt) |
| Philosophy | 16 | 16 | Hegel, four Heidegger works/collection, Deleuze & Guattari, CCRU, Lévi, Girard, Jeffrey, Avicenna on Theology, Afnan, Caminada, Physics of the Healing, Canon of Medicine, Introduction to Memeticism |
| Mathematics & Philosophy | 4 | 21 | Avicenna on Mathematical Infinity (complete); **Stewart Calculus fully linked: 18 modules / 18 TOC units / 179 nodes** (Preview, Ch. 1–16, Appendixes) with `MultivariableExplorer` (vectors, space curves, gradients, double integrals), `GradientDescentLab`, `VectorFieldExplorer`, `CalculatorWorkbench`; Tourlakis Mathematical Logic; Jackson Social and Economic Networks |
| Engineering | 6 | 30 | **Anderson *Fundamentals of Aerodynamics*: 25 modules / 20 chapters + Appendices A–E / 326 of 330 nodes** (the four Part headings are grouping rows) with `AerodynamicsExplorer` (isentropic, normal shock, thin airfoil, boundary layer, atmosphere), `NormalShockLab` (shock jump, moving shock tube, pitot probe, entropy admissibility), `VectorFieldExplorer`; plus RF Stealth, Fourier Transform (Salih), Python for Signal Processing, Series I milling machines manual, AFRL Generic Hypersonic Vehicles |
| History | 6 | 6 | Cambridge History of Iran Vols 1, 2, 3(1), 4, 6 and 7 |
| Professional Reading | 7 | 11 | CanadaCOIN, LandOps, Canadian Arctic Operations, MCWP 3-40.5, FM 3-36, **FPV Drone Tactics Handbook: 5 modules / 24 of 24 nodes** (English edition, all 19 patterns), MrBeast production handbook |
| Life Sciences | 2 | 2 | Vernadsky *The Biosphere* and *The Biosphere and the Noösphere* |

The 106 newer modules (60 for the other works, 17 Calculus chapters, 25 Aerodynamics chapters/appendices and 4 FPV handbook modules) are intentionally marked `implemented`, not `complete`: they have been structurally checked and rendered in Chrome with zero console/KaTeX errors, but their formulas have not been individually reviewed end to end and no MP3 has been generated for them. Their narration is fully scripted and can be played with the browser voice; `validate_audiobooks.py` reports 106 narration-ready lectures and 0 errors/0 warnings.

## Reference modules (14 complete)

| # | Work | Module | Covered TOC nodes | Featured interactive widgets | Narration | Audio | Status |
|---|---|---|---|---:|---|---|---|---|
| 1 | Landau & Lifshitz, *Mechanics* | `landau-mechanics/least-action` — The Principle of Least Action | 6 | ActionExplorer, InteractiveEquation, Derivation | 15 seg · 2,337 w | 16.8 min | `complete` |
| 2 | Landau & Lifshitz, *Classical Theory of Fields* | `landau-fields/spacetime-interval` — Spacetime Interval | 5 | LorentzExplorer, InteractiveEquation | 14 seg · 1,743 w | 12.2 min | `complete` |
| 3 | Feynman Lectures Vol. I | `feynman-lectures-vol1/conservation-of-energy` — Conservation of Energy | 5 | EnergyLab, InteractiveEquation | 12 seg · 1,178 w | 8.5 min | `complete` |
| 4 | Feynman Lectures Vol. II | `feynman-lectures-vol2/vector-fields` — Differential Calculus of Vector Fields | 9 | VectorFieldExplorer, InteractiveEquation, CodePlayground | 13 seg · 1,569 w | 11.0 min | `complete` |
| 5 | Feynman Lectures Vol. III | `feynman-lectures-vol3/quantum-behavior` — Quantum Behavior | 9 | DoubleSlitExplorer, InteractiveEquation | 13 seg · 1,516 w | 11.2 min | `complete` |
| 6 | Feynman Lectures on Computation | `feynman-computation/reversible-computation` — Reversible Computation | 6 | LandauerExplorer, ReversibleGateLab | 13 seg · 1,462 w | 10.9 min | `complete` |
| 7 | Feynman Lectures on Gravitation | `feynman-gravitation/equivalence-principle` — The Principle of Equivalence | 8 | EquivalencePrincipleLab, InteractiveEquation | 12 seg · 1,430 w | 10.3 min | `complete` |
| 8 | Griffiths, *Introduction to Electrodynamics* | `griffiths-electrodynamics/vector-analysis` — Vector Analysis | 4 | VectorFieldExplorer, CalculatorWorkbench | 12 seg · 1,475 w | 10.5 min | `complete` |
| 9 | Griffiths, *Introduction to Quantum Mechanics* | `griffiths-qm/wave-function` — The Wave Function | 7 | WavefunctionExplorer, InteractiveEquation | 13 seg · 1,610 w | 11.8 min | `complete` |
| 10 | Nielsen & Chuang, *Quantum Computation and Quantum Information* | `nielsen-chuang/quantum-circuits` — Quantum Circuits | 6 | BlochSphere3D (Three.js), QuantumCircuitLab | 15 seg · 1,853 w | 14.3 min | `complete` |
| 11 | Avicenna, *On Mathematical Infinity* | `avicenna-infinity/mapping-argument` — The Mapping Argument | 10 | CorrespondenceExplorer, InteractiveEquation | 13 seg · 1,679 w | 12.4 min | `complete` |
| 12 | Hamill, *Lagrangians and Hamiltonians* | `hamill-lagrangians/calculus-of-variations` — The Calculus of Variations | 10 | VariationalExplorer, InteractiveEquation | 13 seg · 1,559 w | 11.3 min | `complete` |
| 13 | Calkin, *Lagrangian and Hamiltonian Mechanics* solutions | `calkin-solutions/lagrangian-hamiltonian-solutions` — Lagrangian and Hamiltonian Mechanics: A Solutions Companion | 20 | ActionExplorer, InteractiveEquation | 16 seg · 2,730 w | 20.1 min | `complete` |
| 14 | Griffiths, *Quantum Mechanics* solutions manual | `griffiths-qm-solutions/qm-solutions-companion` — Introduction to Quantum Mechanics: A Solutions Companion | 12 | WavefunctionExplorer, InteractiveEquation | 20 seg · 3,109 w | 23.9 min | `complete` |

Each chapter contains several thousand words of original explanation (no copyrighted prose), with article-style sections written for each mode layer, a source reference aligned to the book's structure and page numbers, 5–6 key equations, 5–6 defined terms, at least 3 exercises with hints/solutions/diagnostics, and a `<Synthesis>` close.

### Why the chapters can say `complete` while the books say `in-progress`

"Complete" applies to the **module** (the specific TOC sections it claims to cover): formulas reviewed against engine tests and canonical values, widgets exercised in Chrome, narration validated and audio generated and checked. A **book** is `complete` only when every TOC node is covered and every module is `complete`; that is true for Avicenna's 10-node article, Calkin's 20-node exercise manual, and Griffiths' 12-chapter solutions manual. The other 72 books are `in-progress`. Stewart Calculus (179/179 nodes), Anderson Aerodynamics (326/330 nodes, all chapters and Appendices), Jeffrey's review essay and Vernadsky's short 1945 essay are fully covered in chapters, but their modules remain `implemented` because audio is not generated, so the books are not marked complete.

## Platform features

| Area | Status | Evidence / notes |
|---|---|---|
| Three-pane research shell (topbar, left library sidebar, right outline/definitions rail) with collapsible drawers | ✅ Done | `navigation.spec.ts`; screenshots 01–03 |
| Three reading modes (Complete / Intuition first / Rigor first) + mode layers (`<Intuition>`, `<Rigor>`, `<Research>`) | ✅ Done | `reading.spec.ts` › reading modes reveal/collapse layers while preserving scroll position |
| Reader: objectives, key equations, outline tracking, notes, bookmarks, completion, reading progress, resume scroll, lesson navigation | ✅ Done | `reading.spec.ts` › notes, bookmarks, completion and reading progress persist across reloads; markdown structure spec |
| High-contrast light and dark themes | ✅ Done | All text, visualization, on-accent, border and focus tokens meet WCAG AA (4.5:1 text, 3:1 boundaries/focus) in both themes; `tests/engine/contrast.test.ts` + rendered-page contrast audit |
| MDX content pipeline with KaTeX, heading anchors, GFM tables, source alignment, footnotes | ✅ Done | All 120 chapters render with 0 KaTeX errors and 0 console errors in the reading spec; existing chapters tested at 390 px for overflow |
| Interactive equation + symbol glossary | ✅ Done | 221 instances; all new modules recompute live equations; tested |
| Persistent audiobook player can be dismissed | ✅ Done | Close button stops audio/browser voice, saves position, clears active lecture, removes player spacing; reopen from audiobook card or lecture; `audiobook.spec.ts` |
| Concept graph zoom and pan | ✅ Done | +/−/reset controls, wheel zoom, background drag pan, 70–400%; `navigation.spec.ts` |
| Widget registry: 22 visualizations + interactive equations + why ladders + derivation players + exercise engine + code playground | ✅ Done | `widgets.spec.ts` drives every built-in widget with real assertions, including `MultivariableExplorer` (vectors, space curve, gradient, double integral), `AerodynamicsExplorer` (isentropic, shock, airfoil, boundary layer, atmosphere), and `NormalShockLab` (jump, moving shock, pitot, second law) |
| Exercise engine: numeric (tolerance/units), multiple-choice, matrix validator (engine-tested), proof self-assessment with model answers, hints, diagnostics, local mastery persistence | ✅ Done | 466 exercises; `reading.spec.ts`; matrix validator covered by engine tests (no chapter currently uses a matrix-kind exercise) |
| Command palette full-text search across TOC and prose | ✅ Done | `navigation.spec.ts` |
| Concept graph (d3-force, 57 concepts, domain filter, prerequisites, chapter deep links) | ✅ Done | `navigation.spec.ts`; screenshot 10 |
| Widget Lab (Vector, Matrix, Workbench, Distributions, Bayes, Optimization) | ✅ Done | `navigation.spec.ts`; `widgets.spec.ts` Lab test |
| Three.js Bloch sphere with graceful no-WebGL fallback | ✅ Done | `widgets.spec.ts`; readouts verified independently of WebGL |
| Python code lab (lazy Pyodide) | ✅ Implemented, lazy | Python cells are only executed on demand and load Pyodide from CDN on first run; JavaScript cells run fully offline. Offline Python execution is not claimed. |
| Offline/static core | ✅ Done | HashRouter build works from any static host / GitHub Pages; no paid APIs; all audio/MP3 and timestamps are static files |
| Optional AI tutor proxy (server-side, DeepSeek/OpenAI-compatible, no client keys) | ✅ Done (optional) | `server/tutor-server.mjs`; panel explains setup when unconfigured (`navigation.spec.ts`); requires the user's own key |
| Theme (light/dark, system-aware), typography (Inter, Source Serif 4, JetBrains Mono), responsive mobile drawers | ✅ Done | Screenshots 01–13; mobile spec asserts no horizontal overflow at 390 px |
| Accessibility: keyboard shortcuts (space/k/j/m, etc. for player), aria labels, focus-visible, reduced transitions | ✅ Implemented | Automated checks cover labels/roles used by tests; no formal WCAG audit performed |

## Audiobook / lecture mode

| Requirement | Status | Evidence |
|---|---|---|
| Dedicated narration scripts (spoken language, no raw LaTeX) | ✅ Done | 120 scripts, 1,765 segments, 289,451 words (~1,930 min estimated at 150 wpm); `generate_narration.py --validate` 0 errors |
| 14 generated MP3 lectures | ✅ Done | 185.05 min (3.08 h), 63.54 MB, 48 kbps mono, Piper `en_US-ryan-medium`, loudness-normalised to −18 LUFS (±0.5), peaks ≤ −1.4 dBFS; 14/120 lectures have MP3s |
| 106 narration-ready lectures (browser voice) | ✅ Script complete; audio not generated | Chapters, exercises and scripts exist and are validated; `AUDIOBOOK_PROGRESS.json` lists them as `narration-ready`; generate MP3s with `npm run audio:generate` when ready |
| Segment timestamps (`.json`) consistent with files | ✅ Done | `validate_audiobooks.py` checks count/IDs, monotonicity, range, gaps, decode (`ffmpeg -f null`): 0 errors, 0 warnings |
| Persistent global player (play/pause, skip 15 s, seek, speed 0.5–3.0×, volume/mute, repeat off/lecture/segment, queue, sleep timer with fade, timestamp bookmarks, Media Session metadata) | ✅ Done | `audiobook.spec.ts` › transport/queue/sleep/bookmarks |
| Lecture page: synchronized transcript, click-to-seek, search, contextual controls/visuals, synchronized visual pane with auto-follow + manual pin, audio-only view, MP3 download | ✅ Done | `audiobook.spec.ts` › lecture page spec |
| Listening modes (Complete lecture, Intuition first, Mathematical rigour, AI & research applications, Revision, Active recall) with dimmed segments and queue filtering | ✅ Done | `audiobook.spec.ts` |
| Active recall pauses after question segments with countdown and skip | ✅ Done | `audiobook.spec.ts` › active recall pause |
| TTS provider abstraction (Piper default, optional Kokoro/OpenAI-compatible, browser fallback) | ✅ Done | `scripts/tts_providers.py`, `src/engine/audio/modes.ts`, `TTS_PROVIDER_GUIDE.md`; browser speech synthesis fallback used only when no MP3 exists |
| Cached/resumable generation | ✅ Done | `.audio-cache/` hashes each text+voice+speed segment so editing one paragraph regenerates only the affected segment(s) |
| Narration script exports | ✅ Done | `docs/narration-scripts/*.md` (120 files) via `generate_narration.py --export` |
| Audio quality report + manifests | ✅ Done | `AUDIO_QUALITY_REPORT.md`, `AUDIOBOOK_MANIFEST.json`, `AUDIOBOOK_PROGRESS.json` |
| Human listening QA of every lecture | ⚠️ Not done | Loudness, duration, decode, timestamps and text are machine-validated for the 14 generated MP3s; no human has listened end-to-end to them, and the 106 browser-voice scripts have not been voiced with Piper at all. Spoken math symbols are the most likely place for awkward phrasing. |
| Individual mathematical review of the 106 newer modules | ⚠️ Not done | Each newer module passed the structural checker, the reading E2E render (0 KaTeX/console errors) and its authored arithmetic checks; a line-by-line review at the level of the 14 reference modules has not been performed, so they stay `implemented` rather than `mathematically-reviewed`/`complete`. |

## Repository & process

| Item | Status |
|---|---|
| Curriculum ingestion from PDFs (`ingest_pdfs.py` with curated TOC rules per book) | ✅ 75 manifests, 7,342 nodes |
| Sync pipeline (`sync_progress.mjs`) → `library.json`, `search-index.json`, `CONTENT_PROGRESS.json` | ✅ |
| Docs: `AGENTS.md`, `ARCHITECTURE.md`, `CONTENT_GUIDELINES.md`, `COMPONENT_REGISTRY.md`, `AUDIOBOOK_ARCHITECTURE.md`, `NARRATION_GUIDELINES.md`, `TTS_PROVIDER_GUIDE.md`, `MATHEMATICAL_VALIDATION.md`, `IMPLEMENTATION_STATUS.md`, this file, `README.md` | ✅ |
| Screenshots (13, real browser captures in `docs/screenshots/`) | ✅ |
| GitHub Actions CI (unit tests, narration validation, build, Playwright) and GitHub Pages deploy workflow | ✅ Added |
| GitHub repository, CI and Pages deployment | ✅ Live at <https://github.com/AliRezaei-Code/interactive-academic-library> · CI workflow passed (2m49s) · Pages workflow deployed (57s) · site verified at <https://alirezaei-code.github.io/interactive-academic-library/> with audio streaming under the `/interactive-academic-library/` base path |
| Official DeepSeek/OpenAI/GitHub API access from the browser at runtime | ❌ Not applicable / not used — the tutor runs only if the user starts the optional proxy with their own key |

## Remaining work (roadmap)

Prioritised, in the order a contributor should pick it up. Each follows the workflow in `AGENTS.md`.

1. **More chapters.** 6,429 of 7,342 TOC nodes remain uncovered, including **4,920 nodes across 38 Computation / Mathematics & Philosophy / Physics works** (442 chapter-level units). Stewart Calculus, Anderson Aerodynamics and the English FPV Handbook are fully linked; continue book by book with real smart-UI chapters (not auto-generated placeholders), starting with the works closest to full coverage.
2. **Review and complete the 106 newer modules.** Give each a line-by-line mathematical/scholarly review, advance status to `mathematically-reviewed`/`browser-tested`, then generate and validate MP3 audio (`npm run audio:generate`) to reach `complete`.
3. **Expand shared widgets where a topic needs it** (e.g. tensor/field visualisations for Landau Vol. 2, partition-function explorer for Statistical Physics, a circuit/network simulation for the engineering works).
4. **Human audio review** and optional regeneration of awkward segments; consider offering a high-quality voice build (`en_US-ryan-high`) as an opt-in download.
4. **Formal accessibility pass** (axe-core audit and screen-reader walkthrough); automated WCAG AA colour-contrast checks for both themes are now in the Vitest suite.
5. **Choose a license** (none has been selected yet) before inviting external contributions.
6. **Tutor hardening for public use**: authentication, per-user rate limiting and cost caps before exposing the optional proxy beyond localhost.
7. **Local-only option for the Python lab** (bundling Pyodide assets) if fully offline Python execution is required.

## Honesty checklist

- No copyrighted textbook prose is reproduced; chapters are original explanations aligned to extracted structure and page references.
- No chapter, module, book or audio item is marked complete without evidence; coverage percentage is stated plainly (12.4% of TOC nodes). Every one of the 75 works has an `implemented` chapter, Stewart Calculus has every one of its 179 TOC nodes linked, Anderson Aerodynamics has all 20 chapters + Appendices A–E linked, the English FPV Handbook has all 24 TOC nodes linked, and the 106 newer modules stay `implemented` without claiming `complete` or generated audio.
- The 14 generated MP3s are Piper speech; the 106 newer lectures are validated scripts played through the browser voice until audio is generated.
- Every widget number is computed at runtime by the tested engine.
- Audio is real generated speech (Piper), not a text-to-speech placeholder; the quality report records automated, not subjective, checks.
- The optional AI tutor never receives API keys from the browser and is not required for any feature.
