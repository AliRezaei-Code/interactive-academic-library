# Component Registry

MDX chapters use components without imports (provided through `MDXProvider`; see `src/components/education/mdxComponents.tsx`). All interactive widgets are backed by real computations. This file documents every component's purpose and props.

## 1. Educational blocks (`src/components/education/Blocks.tsx`)

| Component | Props | Behaviour |
|---|---|---|
| `<Definition>` | `term: string`, `symbol?: string` (rendered mono chip), `label?: string = 'Definition'`, `id?` | Styled definition card with left ink rule. Children render rich markdown/math. |
| `<Theorem>` | `name?: string`, `label?: string = 'Theorem'` | Boxed formal statement. |
| `<Proof>` | `title?: string = 'Show proof'` | Collapsible proof with QED mark; starts closed. |
| `<Why>` | `question: string` | Tabbed progressive explanation. Direct children must be `<WhyLevel>`; tabs show Depth 1..n. |
| `<WhyLevel>` | `title?: string`, `depth?: number` | One depth panel inside `<Why>`. Content is markdown/MDX. |
| `<Derivation>` | `title: string`, `intro?: string`, `steps: DerivationStep[]` | Progressive derivation player. Each step: `{ op, from, to, why, identity?, geometry? }` (LaTeX strings). Prev/Next/dots/Replay; displays Before → operation → After/Result, why valid, identity, geometric reading. |
| `<WorkedExample>` | `title: string`, `difficulty?: string` | Example shell with labelled header; children include the problem and `<Step>`s. |
| `<Step>` | `n: number`, `title: string` | Individually revealed solution step ("Show step"/"Hide step"). |
| `<Counterexample>` | `title: string` | Amber callout for concrete edge cases. |
| `<Misconception>` | `belief: string` | Red callout showing the wrong belief (✕) and correction (✓) as children. |
| `<ResearchConnection>` | `title?: string` | Purple research callout. |
| `<Synthesis>` | `title?: string = 'Chapter synthesis'` | Closing summary card. |
| `<SourceRef>` | children | Inline chip referencing source chapter/section/pages. |
| `<PrereqNote>` | children | Prerequisite refresher strip near chapter start. |
| `<KeyEquation>` | `label: string`, `latex: string`, `note?: string` | Standalone key-equation panel (right rail is generated from meta `keyEquations`). |

### Reading-mode wrappers (`src/components/education/ModeBlocks.tsx`)

| Component | Visible in | Renders |
|---|---|---|
| `<Intuition>` | `intuition` + `complete` | Amber-tagged mode block (analogies, visual explanations). |
| `<Rigor>` | `rigor` + `complete` | Blue-tagged block (formal definitions, assumptions, proofs). |
| `<Research>` | `research` + `complete` | Purple-tagged block (applications, limitations, literature). |
| `<CompleteOnly>` | `complete` only | Cross-mode notes. |

Mode is stored in `useLibraryStore.readingMode`; switching modes preserves scroll position. Base prose between wrappers is always shown.

### Interactive equation (`InteractiveEquation.tsx`)

```tsx
<InteractiveEquation
  title="Optional heading"
  formula="\\gamma = (1-\\beta^2)^{-1/2}"       // KaTeX; or formula={String.raw`...`}
  symbols={[{ symbol: '\\beta', label: 'β', meaning: 'v/c' }]}  // array or record
  controls={[{ key: 'beta', label: 'Speed β', min: 0, max: 0.99, step: 0.01, defaultValue: 0.6, unit?: '', format?: fn, hint?: '' }]}
  readout={(v) => [{ label: 'γ', value: (1/Math.sqrt(1-v.beta**2)).toFixed(3), tone?: 'accent'|'green'|'red' }]}
  note="Optional footnote"
  context="Optional line under formula"
/>
```
Clickable symbol chips reveal definitions; sliders/inputs recompute readouts live; exceptions in `readout` render as an error line.

### Exercise (`src/components/exercises/Exercise.tsx`)

```tsx
<Exercise
  id="book-1-numeric"                 // global unique, used as persistence key + anchor
  kind="numeric|multiple-choice|matrix|proof|text"
  difficulty={1|2|3}                  // rendered as 3 dots
  points?, unit?, tolerance=1e-3, relative?
  answer={number}                     // numeric
  wrongAnswers={[{ value, explanation }]}
  choices={['...', '...']} correct={0} wrongExplanations={{ 1: '...' }}
  matrixAnswer={[[...],[...]]}
  hints={['...', '...']} solution="markdown + $math$"
  commonMistakes={[{ mistake, why }]}
  modelAnswerLabel?
>
  Problem statement (markdown/MDX children)
</Exercise>
```
Features: immediate feedback, attempts solved state persisted via `useLibraryStore.recordExercise`, progressive hints, solution toggle, common pitfalls shown after a wrong attempt, numeric wrong-answer detection (absolute tolerance), matrices accepted as `1 2; 3 4` / newlines / JSON, proof/text self-assessment with model answer.

### CodePlayground (`src/components/content/CodePlayground.tsx`)

`title?`, `language: 'javascript'|'python'`, `initialCode: string`, `description?`.
JavaScript runs in-browser with a captured console via `new Function`; Python lazily loads Pyodide (`v0.26.4` from jsDelivr) on first run and caches in the browser. Editable, Run, Reset, Copy, status, error display. Core content never depends on Python execution.

## 2. Reusable lab widgets

All widgets accept optional `title`, `subtitle`, and expose Reset. They live in `src/components/visualizations/` and are also available in `/lab` (`VectorExplorer`, `MatrixTransformer`, `CalculatorWorkbench`, `DistributionExplorer`, `BayesExplorer`, `GradientDescentLab`) or in chapter MDX.

| Widget | Key props | What it computes |
|---|---|---|
| `VectorExplorer` | `initialU=[2,1]`, `initialV=[1,2]`, `initialA=1.5`, `initialB=1` | Draggable 2D vectors, linear combination, parallelogram, det, rank, span classification. |
| `MatrixTransformer` | `initialMatrix=[[1,0.5],[0,1]]` | Editable 2×2 matrix: transformed grid & unit square, det, rank, orientation, eigenvalues (complex supported), singular values, real eigen-direction lines, presets. |
| `CalculatorWorkbench` (alias `LinearAlgebraCalculator`) | `initialOp='determinant'` | Tabs: dot product, matrix product, determinant (worked cofactor expansion, inverse), rank & RREF (steps, pivot table, nullspace), eigenvalues (2×2 or symmetric 3×3), singular values (condition number, numerical rank). Size 2×2/3×3. Errors explained. |
| `DistributionExplorer` | `initial='normal'` | Normal/binomial/Poisson/exponential with parameter/boundary sliders; real PDF/PMF, shaded cumulative probability, mean/variance, validation errors. |
| `BayesExplorer` | — | Prevalence/sensitivity/false-positive sliders; exact posterior, evidence, per-1000 counts and 500-square icon array; handles zero-evidence error. |
| `GradientDescentLab` | — | Bowl, saddle, Rosenbrock valley, rippled bowl; real gradient descent from clickable start; canvas heatmap, trajectory, convergence/divergence diagnostics. |
| `ActionExplorer` | `mass?`, `epsilon?` | Free-particle least action: true vs trial path, exact action parabola, numeric vs analytic values. |
| `VariationalExplorer` | — | Shortest path (bowed trial curves) and brachistochrone (trial polynomial family vs exact cycloid via Simpson integration and cycloid solver). |
| `MultivariableExplorer` | `mode='vectors'|'curve'|'gradient'|'integral'`, `title?`, `subtitle?` | Smart multivariable-calculus lab with switchable tabs: 3-D vector dot/cross/projection with axonometric SVG; circular-helix speed/curvature/torsion with tangent arrow; heat-map of f(x,y)=(x²−y²)/2 with gradient and directional-derivative arrows; midpoint Riemann partition vs exact double integral with live error. |
| `AerodynamicsExplorer` | `mode='isentropic'|'shock'|'airfoil'|'boundary'|'atmosphere'`, `title?`, `subtitle?` | Smart aerodynamics lab: isentropic p/T/ρ vs Mach curves, normal-shock ratios vs M₁, thin-airfoil lift vs α, laminar vs turbulent boundary-layer comparison, and ISA standard atmosphere 0–20 km — each with sliders, SVG plots and live stat readouts. |
| `NormalShockLab` | `mode='jump'|'moving'|'pitot'|'second-law'`, `title?`, `subtitle?` | Dedicated normal-shock smart lab: stationary-shock cross-section with property bars and exact ratios; shock-tube schematic with shock speed, contact surface and induced velocity; supersonic vs subsonic pitot probe reading with Mach-inference error; entropy-admissibility plot comparing the physical compression branch with the forbidden expansion branch. |
| `LorentzExplorer` | — | Minkowski diagram with lab/boosted axes & grid, light cone, event B, projections; invariant interval check, classification, time dilation note. |
| `EnergyLab` | `angle?`, `length?`, `mass?`, `damping?` | RK4 pendulum animation, live energy bars/plot, damping dissipation; pause/play/reset. |
| `VectorFieldExplorer` | `initialField='vortex'|'radial'|'shear'|'saddle'|'dipole'` | Arrow field, draggable probe, test box; exact vs numerical divergence/curl, flux/area and circulation/area. |
| `DoubleSlitExplorer` | — | Bullets / waves / electrons modes; wavelength, slit separation, screen distance, which-path distinguishability D; visibility V=1−D; discrete sampling, seeded randomness, formula update. |
| `LandauerExplorer` | — | Temperature/bit-count sliders (log N), erase animation, Q=k_B T ln 2 per and total bits, entropy, gate reversibility table. |
| `ReversibleGateLab` | — | NOT/CNOT/Toffoli/Fredkin truth tables, input toggles, bijection/self-inverse diagnostics. |
| `EquivalencePrincipleLab` | — | Rocket vs planet scenes, height/g sliders, presets (Pound–Rebka, Burj Khalifa, Moon, Jupiter), weak-field redshift, drift/day, validity warning. |
| `WavefunctionExplorer` | — | Gaussian packet (μ, σ, boundary in σ) and infinite square well (n, L, fraction); ψ & |ψ|² plots, shaded probability, ⟨x⟩, ⟨p⟩, Δx, Δp, product, E_n, nodes. |
| `BlochSphere3D` | — | Three.js sphere with orbit controls, HTML fallback; θ/φ sliders, H/X/Y/Z/S/T gates, probabilities, Bloch vector, ket amplitudes. Global phase invisible on sphere. |
| `QuantumCircuitLab` | — | 2–3 qubit composer with H X Y Z S T and arbitrary CNOT; presets Bell/GHZ; exact statevector table, probabilities, entanglement diagnostic via reduced purities. |
| `CorrespondenceExplorer` | — | Bijection diagrams (n↦2n, 2n−1, n+1, n², interval doubling) with matched/unmatched indicators and Avicenna commentary. |
| `ConceptGraph` | `initialSelected?` | d3-force concept graph with domain filtering, dragging, selection, prerequisite/dependent lists, links to chapters/labs. Used on `/graph`. |

## 3. Navigation & shell components

| Component | Responsibilities |
|---|---|
| `Topbar` | Sidebar toggle, brand, breadcrumbs, search trigger (⌘K), AI tutor pill, audiobook link, theme toggle. |
| `LeftSidebar` | Global shelves/continue card on non-book routes; on book/reader routes: book picker with filterable 74-work popover, implemented module links, expandable TOC tree with covered/uncovered markers and page numbers. |
| `RightRail` | Reader-only: DOM outline with scroll spy, definitions, key equations, prerequisite links, related-concept chips, saved notes textarea, bookmark button. |
| `SearchPalette` | ⌘K/Ctrl K modal; token-scored search across TOC + prose; arrow/Enter/Esc navigation; highlighted matches. |
| `GlobalAudioPlayer` | Persistent bottom player: play/pause, previous/next lecture, ±15 s, seek, recall-pause chip, speed, volume/mute, repeat cycle, bookmark timestamp, sleep timer panel, queue panel, audio/browser badge, error retry, transcript link. |
| `TutorPanel` | Optional AI tutor dialog; sends chapter context + recent chat to `/api/tutor`; clearly labelled AI-generated; shows server setup instructions when unconfigured. |
| `AudioPlayerProvider` | Headless playback engine described in `AUDIOBOOK_ARCHITECTURE.md`. |

## 4. MDX base overrides

`mdxComponents.tsx` overrides `a` (external links → `target=_blank`; internal `/` → React Router `Link`; `#` anchors → JS scroll button because of HashRouter), `h2`/`h3` (copy-friendly heading anchor buttons), `pre` (copy button). Registers `Link`, `Tex`, all educational blocks, Exercise, CodePlayground, every widget wrapped in `.widget-embed`, and `ConceptGraph`.

## 5. Adding a new widget

1. Implement in `src/components/visualizations/NewWidget.tsx` using pure computation (prefer `src/engine/mathematics`); include accessible labels, error states, and reset.
2. Register in `src/components/education/mdxComponents.tsx` (using `embed(Component, 'NewWidget')`) and in `src/components/visualizations/widgetRegistry.ts` if it should be selectable for synchronized lecture visuals.
3. Add unit tests for the underlying engine functions in `tests/engine/`.
4. Document props in this file and add a `Widget Lab` entry if it is a general-purpose tool.
5. Verify in a real browser (no console errors, behaviour at mobile width, light/dark).
