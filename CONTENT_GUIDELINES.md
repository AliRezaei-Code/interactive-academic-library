# Content Guidelines

## Purpose

Theoria teaches textbooks from first principles. It must not be a summary site. Every implemented chapter is a complete guided lesson aligned to the source book's structure and page numbers, written in original prose with live mathematics and a dedicated spoken lecture.

## Source handling & copyright

1. Source PDFs are inspected only for: table of contents, chapter/section hierarchy, page numbers, notation conventions, and topic sequence.
2. **Never paste or paraphrase long passages from the textbook.** All explanations, examples, exercises, derivations and narration scripts are written fresh.
3. When the textbook's notation is standard (e.g. Landau's $L=T-V$, Griffiths' separation vector, Nielsen–Chuang's circuit order), use the same conventions so learners can move between the site and the book, and cite section/page with `<SourceRef>`.
4. If a user supplies their own notes or explanations, preserve them verbatim unless explicitly asked to revise. In this library, the existing companion sites (`interactive-strang-lin-alg`, `stat-book`) are separate and are not modified.
5. Do not claim a book is "complete" unless every TOC unit has been implemented and verified. Current status lives in `CONTENT_PROGRESS.json`.

## Chapter anatomy (required order)

1. **Opening** (2–4 paragraphs, no H1 in MDX — the reader page already prints the title): what the chapter teaches, the motivating problem, why it matters, how it connects to previous chapters.
2. **Prerequisite refresher** (`<PrereqNote>`): what the learner must already know; links to refresher chapters where possible.
3. **Conceptual sections**: each major concept covers plain-language intuition, formal definition (`<Definition>`), geometry/interpretation, numerical example or worked example, and limitations.
4. **Mode layers**: `<Intuition>` (plain language, analogies, pictures), `<Rigor>` (formal definitions, proofs, assumptions, exact conditions), `<Research>` (modern applications, computational implementations, literature concepts). Base prose must be understandable in all modes; mode blocks add depth. Do not put first definitions only inside a mode block.
5. **Interactive exploration** (`<...Explorer />` widget) beside the concept, with a one-line framing and follow-up "what to notice" prose.
6. **Progressive derivation** (`<Derivation>`) for every non-trivial equation: previous equation, operation, resulting equation, why valid, identity used, geometric reading. No skipped algebra; banned phrases: "it is trivial", "clearly", "obviously" used to skip steps.
7. **Worked example** (`<WorkedExample>` with `<Step>` children): one easy numerical/formal example with individually revealed steps and a check/sanity discussion.
8. **Misconceptions and counterexamples**: one `<Misconception belief="...">` giving the wrong belief and the correction; one `<Counterexample>` with a concrete edge case or limiting case.
9. **Deep why** (`<Why question="...">` with 3–4 `<WhyLevel>`s): intuition → mathematical reasoning → formal derivation/structure → research/advanced connections.
10. **Research connection** (`<Research>` or `<ResearchConnection>`): genuine AI/engineering/mathematics links; never force an AI link into an unrelated topic.
11. **Exercises** (`<Exercise>` ×3 in every implemented chapter): at least one numeric and one multiple-choice; include hints (2–3), full solution, common mistakes, wrong-answer diagnostics for numeric, per-choice explanations for MC. Proof/written exercises use a model answer + self-assessment.
12. **Code lab** (`<CodePlayground>`) where computation illuminates the idea (JS preferred for immediate offline execution; Python via lazy Pyodide used at least in Quantum Circuits).
13. **Synthesis** (`<Synthesis>`): relationships between concepts, key equations, next steps and concept-graph links — not a list of definitions only.

## Writing style

- Audience: mathematically ambitious university student, engineer or AI researcher. Respect the reader; no hype, no filler.
- Short declarative paragraphs; use headings that state questions or ideas. Use tables sparingly (for comparisons, truth tables, results).
- Introduce every symbol verbally and in the definition card. Explain indices, units/dimensions, domain and assumptions.
- Explicitly separate exact results from numerical approximations. State when units are natural ($\hbar=1$, $c=1$, $G=9.81\ \mathrm{m/s^2}$ as relevant).
- Numbers in prose must be checked (use a calculator/engine). Where a widget computes something, its displayed numbers must agree with the prose.
- Address common errors directly in `<Misconception>` and `commonMistakes`; wrong-answer diagnostics should diagnose *why* the value is wrong, not merely say "incorrect".

## Math & MDX conventions

- Display math outside JSX: `$$` on its own line, equation lines, closing `$$` on its own line.
- Display math inside JSX children (`<Definition>`, `<WhyLevel>`, `<Counterexample>`, etc.): put the whole `$$ ... $$` on one line (multi-line math breaks MDX parsing inside JSX flow). Inline `$...$` is always safe.
- In markdown prose use single backslashes (`$\nabla\phi$`). In JavaScript string props (`hints`, `solution`, `wrongAnswers.explanation`, export arrays) use doubled backslashes (`"$\\nabla\\phi$"`) or `String.raw` template literals.
- Never put raw `<` in prose; write `&lt;` or use math `\lt`.
- Never use `\\` as an escaped macro inside markdown. LaTeX row separators inside matrices are `\\` followed by an entry; be careful with automated search/replace.
- KaTeX macros available globally in `<Tex>`: `\R \N \C \Z \Q`, `\ket{}`, `\bra{}`, `\braket{}{}`, `\Tr`, `\dd`. Inline math rendered by remark-math does **not** know these custom macros — use standard LaTeX in chapter markdown (`\mathbb{R}`, `\langle...\rangle`), and reserve custom macros for `<Tex>` usage in JSX widgets/props. (Current chapters use standard LaTeX in markdown.)
- Avoid raw `href="#..."` anchors inside prose; use app `<Link to="/...">` or let headings/right-rail handle scrolling.
- Assets: no external images required; all visuals are generated mathematically. Keep dependencies local.

## Exercises authoring

- Use stable globally-unique ids: `<bookshort>-<index>-<kind>` (e.g. `landau-1-numeric`).
- Numeric: give tolerance explicitly when not 1e-3; use `relative` for very small/large values (e.g. Landauer energy, redshift). Include unit in prompt and `unit` prop.
- Provide 2–3 hints that escalate without giving the answer; solution should show intermediate algebra with units; `wrongAnswers` values should be plausible mistakes.
- Multiple-choice: exactly one correct (`correct` index); `wrongExplanations` should address each wrong index; include the direct conceptual misconception in the prompt/choices.
- Proof/written: model answer in `solution`; self-assessment marks solved only when the learner clicks "I understand this"; store marks it `selfReported`.

## Status & completion workflow

Never advance status without evidence. `scripts/sync_progress.mjs` reads each module's `status` and computes coverage/audio; `CONTENT_PROGRESS.json` is regenerated on every build.

| Stage | Evidence required |
|---|---|
| `not-started` | Only catalogued in manifest/TOC; no module files. |
| `drafted` | Full prose draft exists; widgets/tests may still be missing. |
| `implemented` | MDX, metadata, widgets, exercises, narration script exist; build passes. |
| `mathematically-reviewed` | Every formula/number checked; engine unit tests pass; no KaTeX errors. |
| `browser-tested` | Playwright smoke + interactions/flows pass with zero console/page errors; responsive and mode checks inspected. |
| `complete` | Previous stages plus generated audio validated and final coverage verification (`npm run audio:validate -- --require-all-audio`). |

A book is `complete` only when all its TOC leaf nodes are covered by modules marked `complete`. Currently no book is complete in that strict sense; twelve modules are deep reference chapters and all other works are catalogued honestly.

## Incrementing the curriculum

- Process one textbook/chapter/section at a time; persist after each section. Do not attempt a whole book in one context window.
- Reference the TOC node numbers exactly. The metadata coverage fields for implemented modules:
  - `landau-mechanics`: chapters `["I"]`, sections `["1","2","3","4","5"]`
  - `landau-fields` (Vol. 2): chapter `["1"]`, sections `["1","2","3","4"]` (Vol. 2 numbers sections independently)
  - `nielsen-chuang`: chapter `["4"]`, sections `["4.1","4.2","4.3","4.5","4.6"]`
  - `hamill-lagrangians`: chapter `["2"]`, sections `["2.1","2.2","2.2.1","2.2.2","2.3","2.4","2.4.1","2.4.2","2.5"]`
  - etc. in each `meta.json`.
- Implemented chapter ids: `least-action`, `spacetime-interval`, `conservation-of-energy`, `vector-fields`, `quantum-behavior`, `reversible-computation`, `equivalence-principle`, `vector-analysis`, `wave-function`, `quantum-circuits`, `mapping-argument`, `calculus-of-variations`.
- For unimplemented TOC entries, no placeholder MDX exists. Clicking them shows a "catalogued, not yet written" status panel on the book page. This is intentional honesty.
