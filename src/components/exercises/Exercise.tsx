import { useState, type ReactNode } from 'react';
import { useParams } from 'react-router-dom';
import { Check, CircleHelp, Eye, EyeOff, Lightbulb, RotateCcw, X } from 'lucide-react';
import { checkMatrix, checkNumeric, parseNumber } from '../../engine/assessment/validate';
import { RichText } from '../mathematics/RichText';
import { useLibraryStore } from '../../stores/useLibraryStore';

export type ExerciseKind = 'numeric' | 'multiple-choice' | 'matrix' | 'proof' | 'text';

export interface WrongAnswer {
  value: number | string;
  explanation: string;
}

interface ExerciseProps {
  id: string;
  kind?: ExerciseKind;
  difficulty?: 1 | 2 | 3;
  points?: number;
  children: ReactNode;
  answer?: number;
  tolerance?: number;
  relative?: boolean;
  unit?: string;
  choices?: string[];
  correct?: number;
  wrongExplanations?: Record<number, string>;
  matrixAnswer?: number[][];
  hints?: string[];
  solution?: string;
  commonMistakes?: { mistake: string; why: string }[];
  wrongAnswers?: WrongAnswer[];
  modelAnswerLabel?: string;
}

interface Feedback {
  ok: boolean;
  title: string;
  detail?: string;
}

const KIND_LABEL: Record<ExerciseKind, string> = {
  numeric: 'Numerical',
  'multiple-choice': 'Multiple choice',
  matrix: 'Matrix',
  proof: 'Proof',
  text: 'Written',
};

export function Exercise(props: ExerciseProps) {
  const { id, kind = 'numeric', difficulty = 1, points, children, tolerance = 1e-3, relative, unit, choices = [], correct, wrongExplanations = {}, matrixAnswer, hints = [], solution, commonMistakes = [], wrongAnswers = [], answer, modelAnswerLabel } = props;
  const params = useParams();
  const bookId = params.bookId ?? 'unknown';
  const chapterId = params.chapterId ?? 'unknown';
  const record = useLibraryStore((s) => s.exercises[id]);
  const recordExercise = useLibraryStore((s) => s.recordExercise);

  const [input, setInput] = useState('');
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [hintsShown, setHintsShown] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [showMistakes, setShowMistakes] = useState(false);
  const [selfChecked, setSelfChecked] = useState(Boolean(record?.selfReported && record?.solved));
  const solved = Boolean(record?.solved);

  const attempts = record?.attempts ?? 0;

  const submit = () => {
    let fb: Feedback;
    let isSolved = false;
    if (kind === 'numeric') {
      const res = checkNumeric(input, answer ?? NaN, { tolerance, relative });
      if (res.ok) {
        fb = { ok: true, title: 'Correct.', detail: `You entered ${res.parsed}${unit ? ` ${unit}` : ''}. ${solved ? 'You had already solved this exercise; this attempt is recorded too.' : 'The local mastery tracker has marked it solved.'}` };
        isSolved = true;
      } else {
        const wrong = wrongAnswers.find((w) => typeof w.value === 'number' && res.parsed !== undefined && Math.abs(w.value - res.parsed) < Math.max(tolerance, 1e-6));
        const hint = wrong?.explanation ?? res.error ?? 'Not quite. Recheck the setup and try again.';
        fb = { ok: false, title: 'Not yet.', detail: hint };
      }
    } else if (kind === 'multiple-choice') {
      if (selected === null) {
        fb = { ok: false, title: 'Choose an answer first.', detail: 'Select one of the options before checking.' };
      } else if (selected === correct) {
        fb = { ok: true, title: 'Correct.', detail: 'That is the right choice.' };
        isSolved = true;
      } else {
        fb = { ok: false, title: 'Not quite.', detail: wrongExplanations[selected] ?? 'That option misses a key condition. Re-read the definitions and try again.' };
      }
    } else if (kind === 'matrix') {
      const res = checkMatrix(input, matrixAnswer ?? [], tolerance);
      if (res.ok) {
        fb = { ok: true, title: 'Correct matrix.', detail: 'Every entry matches within tolerance.' };
        isSolved = true;
      } else {
        fb = { ok: false, title: 'Not yet.', detail: res.error ?? 'Matrix entries do not match.' };
      }
    } else {
      // Proof / written responses are self-assessed against a model answer.
      setShowSolution(true);
      fb = { ok: false, title: 'Compare with the model answer.', detail: 'Proof and written exercises are self-assessed: read the model answer, then mark the exercise as understood if your argument is complete.' };
    }
    setFeedback(fb);
    if (kind !== 'proof' && kind !== 'text') {
      recordExercise(id, { bookId, chapterId, attempts: attempts + 1, solved: isSolved || solved, lastAnswer: kind === 'multiple-choice' ? String(selected) : input, hintsUsed: hintsShown });
    }
    if (!fb.ok) setShowMistakes(true);
  };

  const revealHint = () => {
    if (hintsShown < hints.length) {
      const next = hintsShown + 1;
      setHintsShown(next);
      recordExercise(id, { bookId, chapterId, attempts, solved, hintsUsed: next });
    }
  };

  const reset = () => {
    setInput('');
    setSelected(null);
    setFeedback(null);
    setHintsShown(0);
    setShowSolution(false);
    setShowMistakes(false);
    setSelfChecked(false);
  };

  const selfAssess = () => {
    setSelfChecked(true);
    recordExercise(id, { bookId, chapterId, attempts: attempts + 1, solved: true, selfReported: true, hintsUsed: hintsShown });
    setFeedback({ ok: true, title: 'Recorded as understood.', detail: 'Self-assessed proof/written exercise marked solved in your local mastery tracker.' });
  };

  const label = KIND_LABEL[kind];

  return (
    <section className="exercise-card" id={id} aria-label={`Exercise ${id}`}>
      <div className="exercise-head">
        <span className="ex-id">Exercise {id}</span>
        <span className="ex-kind">{label}{points ? ` · ${points} pt` : ''}</span>
        <div className="right">
          {solved ? <span className="chip green"><Check size={11} /> Solved</span> : null}
          {attempts > 0 ? <span className="chip">{attempts} {attempts === 1 ? 'attempt' : 'attempts'}</span> : null}
          <span className="difficulty" aria-label={`Difficulty ${difficulty} of 3`}>
            {[1, 2, 3].map((n) => <i key={n} className={n <= difficulty ? 'on' : ''} />)}
          </span>
        </div>
      </div>
      <div className="exercise-body">
        <div className="exercise-prompt">{children}</div>

        <div className="exercise-interaction">
          {kind === 'numeric' ? (
            <div className="answer-row">
              <label className="sr-only" htmlFor={`${id}-input`}>Your numerical answer</label>
              <input
                id={`${id}-input`}
                className="answer-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') submit(); }}
                placeholder={`e.g. 3.5${unit ? ` ${unit}` : ''}`}
                inputMode="decimal"
                autoComplete="off"
                spellCheck={false}
              />
              {unit ? <span className="note-line">in {unit}</span> : null}
            </div>
          ) : null}

          {kind === 'matrix' ? (
            <textarea
              className="answer-textarea"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={'Enter rows, e.g.\n1 2\n3 4'}
              aria-label="Matrix answer"
              spellCheck={false}
            />
          ) : null}

          {kind === 'multiple-choice' ? (
            <div className="choice-list" role="radiogroup" aria-label="Answer choices">
              {choices.map((choice, i) => {
                let cls = 'choice-item';
                if (selected === i) cls += ' selected';
                if (feedback && selected === i) cls += feedback.ok ? ' correct' : ' wrong';
                if (feedback && !feedback.ok && i === correct) cls += ' correct';
                return (
                  <button key={i} type="button" role="radio" aria-checked={selected === i} className={cls} onClick={() => { setSelected(i); setFeedback(null); }}>
                    <span className="letter">{String.fromCharCode(65 + i)}</span>
                    <span className="choice-text"><RichText text={choice} /></span>
                  </button>
                );
              })}
            </div>
          ) : null}

          {kind === 'proof' || kind === 'text' ? (
            <div>
              <textarea
                className="answer-textarea"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={kind === 'proof' ? 'Write your proof outline here. It stays on this device.' : 'Write your explanation here. It stays on this device.'}
                aria-label="Written response"
              />
            </div>
          ) : null}

          {feedback ? (
            <div className={`exercise-feedback ${feedback.ok ? 'ok' : 'err'}`} role="status" aria-live="polite">
              {feedback.ok ? <Check size={14} /> : <X size={14} />}
              <div><strong>{feedback.title}</strong>{feedback.detail ? <div className="fb-detail">{feedback.detail}</div> : null}</div>
            </div>
          ) : null}
        </div>

        <div className="exercise-actions">
          {kind === 'proof' || kind === 'text' ? (
            <>
              <button type="button" className="btn sm primary" onClick={submit}><Eye size={13} /> {modelAnswerLabel ?? 'Reveal model answer'}</button>
              <button type="button" className="btn sm" onClick={selfAssess} disabled={selfChecked && solved}><Check size={13} /> {solved ? 'Marked understood' : 'I understand this'}</button>
            </>
          ) : (
            <button type="button" className="btn sm primary" onClick={submit}><Check size={13} /> Check answer</button>
          )}
          {hints.length > 0 ? (
            <button type="button" className="btn sm" onClick={revealHint} disabled={hintsShown >= hints.length}>
              <Lightbulb size={13} /> {hintsShown === 0 ? 'Show a hint' : hintsShown >= hints.length ? 'All hints shown' : `Next hint (${hintsShown}/${hints.length})`}
            </button>
          ) : null}
          {solution ? (
            <button type="button" className="btn sm ghost" onClick={() => { setShowSolution((v) => !v); if (!showSolution) setShowMistakes(true); }}>
              {showSolution ? <EyeOff size={13} /> : <Eye size={13} />} {showSolution ? 'Hide solution' : 'Show solution'}
            </button>
          ) : null}
          <button type="button" className="btn sm ghost" onClick={reset} title="Clear your answer and feedback (attempt history is kept)"><RotateCcw size={12} /> Clear</button>
        </div>

        {hintsShown > 0 ? (
          <div className="exercise-hints">
            {hints.slice(0, hintsShown).map((h, i) => (
              <div className="exercise-hint" key={i}>
                <span className="hn">Hint {i + 1}</span>
                <RichText text={h} />
              </div>
            ))}
          </div>
        ) : null}

        {showSolution && solution ? (
          <div className="exercise-solution">
            <span className="sol-label">Solution</span>
            <RichText text={solution} />
          </div>
        ) : null}

        {showMistakes && commonMistakes.length > 0 ? (
          <div className="exercise-mistakes">
            <span className="mk-label">Common pitfalls</span>
            {commonMistakes.map((m, i) => (
              <div className="exercise-mistake" key={i}>
                <span className="mm-mark"><CircleHelp size={12} /></span>
                <div><strong>{m.mistake}</strong> — {m.why}</div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export { parseNumber };
