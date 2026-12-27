import { useMemo, useState } from 'react';
import { WidgetFrame } from '../ui/Controls';
import { Tex } from '../mathematics/Tex';
import {
  det, dot, eigen2x2, eigenvaluesOf, inverse, matMul, matVec, nullspaceBasis, rank, rref, singularValues, transpose, type Mat,
} from '../../engine/mathematics/linalg';

type Op = 'dot' | 'multiply' | 'determinant' | 'rank' | 'eigen' | 'singular';

const OPS: { id: Op; label: string }[] = [
  { id: 'dot', label: 'Dot product' },
  { id: 'multiply', label: 'Matrix product' },
  { id: 'determinant', label: 'Determinant' },
  { id: 'rank', label: 'Rank & RREF' },
  { id: 'eigen', label: 'Eigenvalues' },
  { id: 'singular', label: 'Singular values' },
];

const fmt = (x: number, digits = 4): string => {
  if (!Number.isFinite(x)) return '—';
  if (Math.abs(x) < 1e-10) return '0';
  const r = Number(x.toFixed(digits));
  return String(r);
};

const matLatex = (M: Mat): string =>
  `\\begin{bmatrix}${M.map((row) => row.map((x) => fmt(x, 3)).join(' & ')).join(' \\\\ ')}\\end{bmatrix}`;

const vecLatex = (v: number[]): string => `\\begin{bmatrix}${v.map((x) => fmt(x, 3)).join(' \\\\ ')}\\end{bmatrix}`;

function slice(A: number[][], n: number): Mat {
  return A.slice(0, n).map((row) => row.slice(0, n));
}

function MatrixEditor({ name, A, n, onChange, rows = n, cols = n }: { name: string; A: number[][]; n: number; onChange: (r: number, c: number, v: number) => void; rows?: number; cols?: number }) {
  void n;
  return (
    <div className="calc-matrix">
      <div className="name"><span>{name}</span><span>{rows}×{cols}</span></div>
      <div className="cells" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {Array.from({ length: rows }).map((_, r) => Array.from({ length: cols }).map((__, c) => (
          <input
            key={`${r}-${c}`}
            className="mono-input"
            type="number"
            step={0.5}
            value={A[r][c]}
            aria-label={`${name} row ${r + 1} column ${c + 1}`}
            onChange={(e) => onChange(r, c, Number(e.target.value))}
          />
        )))}
      </div>
    </div>
  );
}

function makeZero(): number[][] {
  return Array.from({ length: 3 }, () => [0, 0, 0]);
}

const DEFAULT_A: Mat = [[4, 1, 0], [1, 3, 0], [0, 0, 2]];
const DEFAULT_B: Mat = [[1, 2, 0], [0, 1, 3], [2, 0, 1]];
const DEFAULT_X = [2, -1, 3];
const DEFAULT_Y = [1, 4, -2];

export function CalculatorWorkbench({
  initialOp = 'determinant',
  title = 'Linear algebra workbench',
  subtitle,
}: { initialOp?: Op; title?: string; subtitle?: string }) {
  const [op, setOp] = useState<Op>(initialOp);
  const [n, setN] = useState<2 | 3>(2);
  const [A, setA] = useState<Mat>(DEFAULT_A.map((r) => r.map((x) => x)));
  const [B, setB] = useState<Mat>(DEFAULT_B.map((r) => r.map((x) => x)));
  const [X, setX] = useState<number[]>([...DEFAULT_X]);
  const [Y, setY] = useState<number[]>([...DEFAULT_Y]);

  const reset = () => {
    setN(2);
    setA(DEFAULT_A.map((r) => r.map((x) => x)));
    setB(DEFAULT_B.map((r) => r.map((x) => x)));
    setX([...DEFAULT_X]);
    setY([...DEFAULT_Y]);
  };

  const updateMat = (setter: React.Dispatch<React.SetStateAction<Mat>>) => (r: number, c: number, v: number) => {
    setter((prev) => {
      const next = prev.map((row) => [...row]);
      next[r][c] = Number.isFinite(v) ? v : 0;
      return next;
    });
  };

  const result = useMemo(() => {
    try {
      const a = slice(A, n);
      const b = slice(B, n);
      const x = X.slice(0, n);
      const y = Y.slice(0, n);
      if (op === 'dot') {
        const terms = x.map((xi, i) => `(${fmt(xi)})\\cdot(${fmt(y[i])})`);
        return {
          error: null as string | null,
          content: (
            <>
              <div className="result-eq"><Tex display>{`\\mathbf x \\cdot \\mathbf y = ${terms.join(' + ')} = ${fmt(dot(x, y))}`}</Tex></div>
              <div className="calc-steps note-line">
                {x.map((xi, i) => <span key={i} style={{ marginRight: 14 }}>x{i + 1}·y{i + 1} = {fmt(xi)}·{fmt(y[i])} = {fmt(xi * y[i])}</span>)}
              </div>
              <div className="note-line">The dot product is a single number: it measures how much of <strong>x</strong> points along <strong>y</strong>. It is zero exactly when the vectors are orthogonal.</div>
            </>
          ),
        };
      }
      if (op === 'multiply') {
        const C = matMul(a, b);
        const bt = transpose(b);
        return {
          error: null as string | null,
          content: (
            <>
              <div className="result-eq"><Tex display>{`AB = ${matLatex(a)}\\,${matLatex(b)} = ${matLatex(C)}`}</Tex></div>
              <div className="calc-steps note-line" style={{ display: 'grid', gap: 4 }}>
                {C.map((row, i) => row.map((val, j) => (
                  <div key={`${i}-${j}`}>
                    <span className="mono">(AB){(i + 1)}{(j + 1)}</span> = row {i + 1} of A · col {j + 1} of B = {a[i].map((x, k) => `(${fmt(x)})(${fmt(bt[j][k])})`).join(' + ')} = <strong>{fmt(val)}</strong>
                  </div>
                )))}
              </div>
              <div className="note-line">Entry (i, j) of the product is the dot product of row i of A with column j of B. Order matters: BA need not equal AB.</div>
            </>
          ),
        };
      }
      if (op === 'determinant') {
        const d = det(a);
        let expansion: React.ReactNode = null;
        if (n === 2) {
          expansion = (
            <div className="note-line" style={{ display: 'grid', gap: 4 }}>
              <div><span className="mono">det(A)</span> = a₁₁a₂₂ − a₁₂a₂₁</div>
              <div>= ({fmt(a[0][0])})({fmt(a[1][1])}) − ({fmt(a[0][1])})({fmt(a[1][0])}) = {fmt(a[0][0] * a[1][1])} − {fmt(a[0][1] * a[1][0])} = <strong>{fmt(d)}</strong></div>
            </div>
          );
        } else {
          const minor = (r: number, c: number) => {
            const rows = [0, 1, 2].filter((i) => i !== r);
            const cols = [0, 1, 2].filter((j) => j !== c);
            return a[rows[0]][cols[0]] * a[rows[1]][cols[1]] - a[rows[0]][cols[1]] * a[rows[1]][cols[0]];
          };
          const m0 = minor(0, 0); const m1 = minor(0, 1); const m2 = minor(0, 2);
          expansion = (
            <div className="note-line" style={{ display: 'grid', gap: 4 }}>
              <div><span className="mono">Cofactor expansion along row 1</span></div>
              <div>det(A) = a₁₁M₁₁ − a₁₂M₁₂ + a₁₃M₁₃</div>
              <div>= ({fmt(a[0][0])})({fmt(m0)}) − ({fmt(a[0][1])})({fmt(m1)}) + ({fmt(a[0][2])})({fmt(m2)})</div>
              <div>= {fmt(a[0][0] * m0)} − {fmt(a[0][1] * m1)} + {fmt(a[0][2] * m2)} = <strong>{fmt(d)}</strong></div>
            </div>
          );
        }
        return {
          error: null as string | null,
          content: (
            <>
              <div className="result-eq"><Tex display>{`\\det(A) = \\det ${matLatex(a)} = ${fmt(d)}`}</Tex></div>
              {expansion}
              <div className="note-line">
                {Math.abs(d) < 1e-9
                  ? 'The determinant is zero, so A is singular: its columns are linearly dependent and the map collapses volume.'
                  : `A is invertible. It scales area (n = 2) or volume (n = 3) by |det A| = ${fmt(Math.abs(d))} and ${d > 0 ? 'preserves' : 'reverses'} orientation.`}
              </div>
              {Math.abs(d) >= 1e-9 && n <= 3 ? (
                <details className="note-line" style={{ marginTop: 4 }}>
                  <summary style={{ cursor: 'pointer' }}>Show inverse A⁻¹</summary>
                  <div style={{ overflowX: 'auto', marginTop: 6 }}><Tex display>{`A^{-1} = ${matLatex(inverse(a).map((r) => r.map((v) => Math.round(v * 1000) / 1000)))}`}</Tex></div>
                </details>
              ) : null}
            </>
          ),
        };
      }
      if (op === 'rank') {
        const { rref: R, pivots } = rref(a);
        const r = rank(a);
        const nullBasis = nullspaceBasis(a);
        return {
          error: null as string | null,
          content: (
            <>
              <div className="result-eq"><Tex display>{`\\operatorname{rref}(A) = ${matLatex(R)}`}</Tex></div>
              <div style={{ overflowX: 'auto' }}>
                <table className="rref-table">
                  <tbody>
                    {R.map((row, i) => (
                      <tr key={i}>{row.map((val, j) => <td key={j} className={pivots.includes(j) && R[i][j] === 1 && R.findIndex((rr) => rr[j] !== 0) === i ? 'pivot' : ''}>{fmt(val, 3)}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="note-line">Pivot columns: {pivots.length ? pivots.map((p) => p + 1).join(', ') : 'none'}. <strong>rank = {r}</strong>; nullity = {n} − {r} = {n - r}.</div>
              {nullBasis.length > 0 ? (
                <div className="note-line">
                  Null space basis: {nullBasis.map((v, i) => <span key={i} style={{ marginRight: 10 }}><Tex>{vecLatex(v)}</Tex></span>)} — these vectors satisfy A v = 0 and are exactly the directions that get crushed to zero.
                </div>
              ) : <div className="note-line">The null space contains only the zero vector: A has trivial kernel and is invertible.</div>}
            </>
          ),
        };
      }
      if (op === 'eigen') {
        const vals = eigenvaluesOf(a);
        const e2 = n === 2 ? eigen2x2(a) : null;
        const isComplex = vals.some((v) => Math.abs(v.im) > 1e-9);
        return {
          error: null as string | null,
          content: (
            <>
              <div className="result-eq">
                <Tex display>{`\\lambda \\in \\{${vals.map((v) => (Math.abs(v.im) < 1e-8 ? fmt(v.re, 4) : `${fmt(v.re, 3)} ${v.im >= 0 ? '+' : '−'} ${fmt(Math.abs(v.im), 3)}i`)).join(',\\; ')}\\}`}</Tex>
              </div>
              {e2?.isReal && e2.eigenvectors && n === 2 ? (
                <div className="note-line">
                  Eigenvectors (columns): {e2.eigenvalues.map((ev, i) => <span key={i} style={{ marginRight: 12 }}>λ = {fmt(ev.re, 3)}: <Tex>{vecLatex([e2.eigenvectors![0][i], e2.eigenvectors![1][i]])}</Tex></span>)}
                </div>
              ) : null}
              {isComplex ? <div className="warn-line">Complex eigenvalues mean no real nonzero vector is merely scaled: the transformation includes a rotation. Over ℂ, eigenvectors still exist.</div> : null}
              {n === 3 && vals.every((v) => Math.abs(v.im) < 1e-9) ? <div className="note-line">For symmetric matrices the eigenvalues are real and eigenvectors can be chosen orthonormal.</div> : null}
              <div className="note-line">An eigenvector v satisfies Av = λv: the matrix stretches it by λ without rotating its direction. Eigenvalues are roots of det(A − λI) = 0.</div>
            </>
          ),
        };
      }
      // singular values
      const sv = singularValues(a);
      const tol = 1e-9;
      const numericRank = sv.filter((s) => s > tol).length;
      const cond = sv[sv.length - 1] > tol ? sv[0] / sv[sv.length - 1] : Infinity;
      return {
        error: null as string | null,
        content: (
          <>
            <div className="result-eq"><Tex display>{`\\sigma(A) = (${sv.map((s) => fmt(s, 4)).join(',\\; ')})`}</Tex></div>
            <div className="note-line">Singular values are the square roots of the eigenvalues of AᵀA, always real and non-negative. They measure how much A stretches along its principal directions.</div>
            <div className="note-line">Numerical rank ≈ {numericRank}; condition number κ₂ = σ₁/σₙ = {Number.isFinite(cond) ? fmt(cond, 2) : '∞ (rank deficient)'}.</div>
          </>
        ),
      };
    } catch (e) {
      return { error: e instanceof Error ? e.message : 'Could not compute this result.', content: null };
    }
  }, [op, n, A, B, X, Y]);

  const showA = ['multiply', 'determinant', 'rank', 'eigen', 'singular'].includes(op);
  const showB = op === 'multiply';

  return (
    <WidgetFrame kicker="Interactive lab · numerical workbench" title={title} subtitle={subtitle ?? 'Edit the inputs and read the calculation process — not just the final answer.'} onReset={reset}>
      <div className="calc-tabs" role="tablist" aria-label="Calculation type">
        {OPS.map((o) => (
          <button key={o.id} type="button" role="tab" aria-selected={op === o.id} className={`seg-btn${op === o.id ? ' active' : ''}`} onClick={() => setOp(o.id)}>{o.label}</button>
        ))}
      </div>
      <div className="calc-body">
        <div className="seg-row">
          <span className="eyebrow">Size</span>
          <div className="seg-control">
            <button type="button" className={`seg-btn${n === 2 ? ' active' : ''}`} onClick={() => setN(2)}>2 × 2</button>
            <button type="button" className={`seg-btn${n === 3 ? ' active' : ''}`} onClick={() => setN(3)}>3 × 3</button>
          </div>
          <span className="note-line">Dot product and matrix product use A as the first operand (and B as the second for products).</span>
        </div>
        {op === 'dot' ? (
          <div className="calc-matrices">
            <div className="calc-matrix">
              <div className="name"><span>x</span><span>vector · {n}</span></div>
              <div className="cells" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
                {[0, 1, 2].slice(0, n).map((i) => (
                  <input key={i} className="mono-input" type="number" step={0.5} value={X[i]} aria-label={`x component ${i + 1}`} onChange={(e) => setX((prev) => { const next = [...prev]; next[i] = Number(e.target.value) || 0; return next; })} />
                ))}
              </div>
            </div>
            <div className="calc-matrix">
              <div className="name"><span>y</span><span>vector · {n}</span></div>
              <div className="cells" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
                {[0, 1, 2].slice(0, n).map((i) => (
                  <input key={i} className="mono-input" type="number" step={0.5} value={Y[i]} aria-label={`y component ${i + 1}`} onChange={(e) => setY((prev) => { const next = [...prev]; next[i] = Number(e.target.value) || 0; return next; })} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="calc-matrices">
            {showA ? <MatrixEditor name={op === 'determinant' || op === 'rank' || op === 'eigen' || op === 'singular' ? 'A' : 'A (left factor)'} A={A} n={n} onChange={updateMat(setA)} rows={n} cols={n} /> : null}
            {showB ? <MatrixEditor name="B (right factor)" A={B} n={n} onChange={updateMat(setB)} rows={n} cols={n} /> : null}
          </div>
        )}
        <div className="calc-output" aria-live="polite">
          {result.error ? <div className="error-line">{result.error}</div> : result.content}
        </div>
      </div>
    </WidgetFrame>
  );
}

// keep unused imports intentional for future ops
void matVec;
