# Narration Guidelines

## Principle

The lecture is an **independent pedagogical representation**, not a performance of the written chapter. A listener driving, walking or exercising should understand every idea without seeing a single symbol. When they later sit at the screen, the transcript and synchronised visual should feel like the same lecture, not a different text.

## Voice & style

- Calm, intelligent, conversational professor. Direct address ("Let us derive…", "Here is a subtle point…"). Short sentences for the ear; no walls of clauses.
- Build intuition before formalism. Anticipate questions: *But why does this work? Why define it this way? What if we changed the assumption? What happens at the boundary?*
- Use concrete images: hills, elevators, hotel rooms, clerks, arrows. Then translate the image into mathematics.
- No hype, no filler, no artificial enthusiasm, no repeated generic intros ("In this exciting lecture we will explore…"). No dramatic pauses written as ellipses for effect.
- Never pad for duration. Depth comes from anticipating confusion, numerical examples and alternative explanations.

## Spoken mathematics

Narration `text` is **already spoken language**. Do not put LaTeX, `$`, `\frac`, `^{}`, `_` or raw symbols in `text`. Put visual equations in the separate `equation` field.

| Avoid in spoken text | Say instead |
|---|---|
| `E = mc²` | "energy equals mass times the speed of light squared" |
| `Δx Δp ≥ ħ/2` | "the uncertainty in position times the uncertainty in momentum is at least h-bar over two" |
| `∂L/∂q̇` | "the partial derivative of the Lagrangian with respect to the velocity" |
| `|0⟩` / `|+⟩` | "ket zero" / "the plus state, equal superposition of zero and one" |
| `∑_{i=1}^n` | "sum over i from one to n" |
| `f: ℕ → 2ℕ` | "the map that sends each natural number n to twice n" |
| `det A = 0` | "the determinant of A is zero" |

Rules:
1. When introducing an equation, say what problem it solves, then read it in words, then explain what each piece does.
2. For derivations: state the starting expression, the goal, the operation and why it is valid, and the result. Repeat the key expression slowly enough that a listener could write it down.
3. For numbers: round sensibly and say the units ("about two point eight seven times ten to the minus twenty-one joules at room temperature"). Use "roughly", "about" honestly.
4. Explain symbols the first time (and again at active recall if important). `symbols` in interactive equations complements this for the eye.
5. Do not read URLs, code, or long tables aloud. Describe what code does if necessary.

## Required lecture arc (10–15 segments per chapter, ~1,200–2,300 words)

| Order | Track | Purpose | Typical segments |
|---|---|---|---|
| 1 | `opening` | The problem, why it matters, what the listener will be able to explain | 1 |
| 2 | `intuition` | Mental model, analogy, geometry, why existing approaches fail | 1–3 |
| 3 | `rigor` | Definitions, derivations, proofs, assumptions, edge cases | 2–3 |
| 4 | `example` | Slow worked numeric/formal example | 1 |
| 5 | `misconception` | Common error, counterexample, resolution | 1–2 |
| 6 | `research` | Genuine modern mathematics/AI/engineering connections | 1 |
| 7 | `recall` | 2 cycles: question (with `recall: {question, answer}`) then answer segment | 2–4 |
| 8 | `synthesis` | How concepts fit together and what comes next | 1 |
| 9 | `revision` (optional) | 60–90 second ultra-compact recap; used by Revision mode | 0–1 |

Active recall: the **question segment** has `track: "recall"` and a `recall` object; the **answer segment** follows as track `recall` without a `recall` object and begins by answering clearly. The player pauses for a configurable thinking pause at the end of each question segment.

Mode coverage: include at least one `example` segment; at least two `rigor` + one `misconception` somewhere; `intuition-first` mode uses opening, intuition, example, synthesis, so every lecture must have those tracks. Research mode uses opening, research, synthesis. Revision mode uses revision+synthesis (synthesis always exists, so Revision still plays even if no dedicated revision segment, but add one when possible).

## Controls metadata (optional but encouraged)

Each segment can carry `controls` with any of: `why`, `proof`, `example`, `notation`, `ai`, `prerequisites`. These power contextual buttons in the lecture page without live AI. Keep them concise (1–4 sentences, markdown/math allowed because they are visual panels). If omitted, the UI falls back to the chapter's definitions, key equations, prerequisites and research connections where appropriate.

## Synchronisation fields

- `equation`: LaTeX shown in the segment card and visual pane; must match what is being said at that point.
- `widget`: exact registry name (`ActionExplorer`, `LorentzExplorer`, `QuantumCircuitLab`, `BlochSphere3D`, `WavefunctionExplorer`, `DoubleSlitExplorer`, `VectorFieldExplorer`, `EquivalencePrincipleLab`, `LandauerExplorer`, `ReversibleGateLab`, `CorrespondenceExplorer`, `EnergyLab`, `VariationalExplorer`, `CalculatorWorkbench`, etc.). Use on 2–4 segments per lecture where a simulation genuinely illuminates the point; not every segment needs one.
- `concepts`: concept ids from `src/content/concepts.json` where relevant.

## Duration & pacing

Targets from the design brief are 10–20 min for a standard concept and 20–60 min for a major section. Current single-chapter lectures are 7–17 minutes (~1,100–2,400 words), i.e. complete single-concept lectures; they are honest full lectures rather than five-minute summaries. For longer chapters, split narration by major section into separate lecture files sharing the chapter id prefix and update the manifest; do not pad.

## Validation checklist (`npm run narration:validate`)

- top-level fields present; segments non-empty; unique ids; valid tracks; recall questions have question+answer;
- no raw `$`, LaTeX commands, or `^{}`/`_{}` in `text`;
- ≥5 segments, ≥400 words, at least one recall segment;
- after audio generation, `npm run audio:validate` checks timestamps, decoding and loudness.

## Example transformation

**Written prose:** "For $L=\\tfrac12 m\\dot q^2 - V(q)$, the Euler–Lagrange equation reads $\\frac{d}{dt}(m\\dot q) = -\\partial V/\\partial q$, i.e. $m\\ddot q=-V'(q)$."

**Bad narration:** "For L equals one half m q-dot squared minus V of q, the Euler–Lagrange equation reads d dt of m q-dot equals minus partial V partial q."

**Good narration:** "Take a particle with kinetic energy one half m times velocity squared and potential energy V of position. The Euler–Lagrange equation tells us that the time derivative of its momentum, m times velocity, equals the generalized force, which here is minus the slope of the potential energy. In symbols, mass times acceleration equals minus the derivative of potential energy. That is Newton's second law, recovered from the action principle."

Write every segment at the level of the second example.
